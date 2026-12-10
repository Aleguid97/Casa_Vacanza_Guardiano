import { useState } from "react";
import Sezione from "../components/Sezione";
import { RECAPITI, linkGmail } from "../data/sito";
import { useLingua } from "../i18n/useLingua";

const statoIniziale = {
  nome: "",
  email: "",
  telefono: "",
  arrivo: "",
  partenza: "",
  ospiti: "2",
  messaggio: "",
};

// Data locale in formato YYYY-MM-DD (toISOString userebbe UTC)
const oggi = () => new Date().toLocaleDateString("sv-SE");

// Messaggi di errore: la validazione salva solo la chiave, il testo si sceglie in base alla lingua.
const MESSAGGI = {
  nome: { it: "Inserisci il tuo nome.", en: "Please enter your name." },
  email: { it: "Inserisci un'email valida.", en: "Please enter a valid email address." },
  arrivo: { it: "Scegli la data di arrivo.", en: "Please choose your arrival date." },
  arrivoPassato: { it: "La data di arrivo non può essere nel passato.", en: "The arrival date cannot be in the past." },
  partenza: { it: "Scegli la data di partenza.", en: "Please choose your departure date." },
  partenzaPrima: { it: "La partenza deve essere successiva all'arrivo.", en: "Departure must be after arrival." },
  ospiti: { it: "Indica almeno un ospite.", en: "Please enter at least one guest." },
};

function valida(dati) {
  const errori = {};
  if (!dati.nome.trim()) errori.nome = "nome";
  if (!/^\S+@\S+\.\S+$/.test(dati.email)) errori.email = "email";
  if (!dati.arrivo) errori.arrivo = "arrivo";
  else if (dati.arrivo < oggi()) errori.arrivo = "arrivoPassato";
  if (!dati.partenza) errori.partenza = "partenza";
  else if (dati.arrivo && dati.partenza <= dati.arrivo) errori.partenza = "partenzaPrima";
  const ospiti = Number(dati.ospiti);
  if (!Number.isInteger(ospiti) || ospiti < 1) errori.ospiti = "ospiti";
  return errori;
}

// L'email arriva al proprietario: dalla versione inglese le etichette sono in tutte e due le lingue,
// così la capisce lui e la capisce l'ospite che la invia.
function costruisciGmail(dati, lingua) {
  const en = lingua === "en";
  const e = (it, inglese) => (en ? `${it} / ${inglese}` : it);
  const oggetto = en
    ? `Richiesta disponibilità / Availability request: ${dati.arrivo} - ${dati.partenza}`
    : `Richiesta disponibilità dal ${dati.arrivo} al ${dati.partenza}`;
  const corpo = [
    en && "(Richiesta dalla versione inglese del sito)",
    en && "",
    `${e("Nome", "Name")}: ${dati.nome}`,
    `Email: ${dati.email}`,
    dati.telefono && `${e("Telefono", "Phone")}: ${dati.telefono}`,
    `${e("Arrivo", "Arrival")}: ${dati.arrivo}`,
    `${e("Partenza", "Departure")}: ${dati.partenza}`,
    `${e("Ospiti", "Guests")}: ${dati.ospiti}`,
    "",
    dati.messaggio,
  ]
    .filter((riga) => riga !== false && riga !== undefined)
    .join("\n");
  return linkGmail(RECAPITI.email, oggetto, corpo);
}

function Campo({ id, label, errore, children }) {
  return (
    <div className="flex flex-col gap-1 text-left">
      <label htmlFor={id} className="text-sm font-medium text-white">
        {label}
      </label>
      {children}
      {errore && (
        <p id={`${id}-errore`} className="text-sm text-red-100">
          {errore}
        </p>
      )}
    </div>
  );
}

const classeInput = (errore) =>
  `block w-full min-w-0 max-w-full min-h-11 appearance-none rounded-md border bg-white px-3 py-2 text-left text-slate-900 [color-scheme:light] [&::-webkit-date-and-time-value]:text-left focus:outline-none focus:ring-2 focus:ring-accento ${
    errore ? "border-red-400" : "border-transparent"
  }`;

function RichiediDisponibilita() {
  const { lingua, t } = useLingua();
  const [dati, setDati] = useState(statoIniziale);
  const [errori, setErrori] = useState({});
  const [inviato, setInviato] = useState(false);

  const aggiorna = (e) => {
    const { name, value } = e.target;
    setDati((prec) => ({ ...prec, [name]: value }));
    if (errori[name]) setErrori((prec) => ({ ...prec, [name]: undefined }));
  };

  const invia = (e) => {
    e.preventDefault();
    const nuoviErrori = valida(dati);
    setErrori(nuoviErrori);
    if (Object.keys(nuoviErrori).length > 0) return;
    window.open(costruisciGmail(dati, lingua), "_blank", "noopener,noreferrer");
    setInviato(true);
  };

  const msg = (campo) => (errori[campo] ? t(MESSAGGI[errori[campo]]) : undefined);

  const attributiCampo = (nome) => ({
    id: nome,
    name: nome,
    value: dati[nome],
    onChange: aggiorna,
    className: classeInput(errori[nome]),
    "aria-invalid": Boolean(errori[nome]),
    "aria-describedby": errori[nome] ? `${nome}-errore` : undefined,
  });

  return (
    <Sezione id="modulo-contatti">
      <div className="mx-auto max-w-2xl">
        <form onSubmit={invia} noValidate className="space-y-4 rounded-2xl bg-mare p-6 shadow-lg md:p-8">
          <h2 className="text-left text-2xl font-semibold text-white">
            {t({ it: "Richiedi disponibilità", en: "Request availability" })}
          </h2>

          {inviato && (
            <p role="status" className="rounded-md bg-green-50 px-3 py-2 text-left text-sm text-green-800">
              {t({
                it: "Abbiamo aperto Gmail con la richiesta già compilata: invia l'email per completare.",
                en: "We have opened Gmail with your request already filled in: send the email to complete it.",
              })}
            </p>
          )}

          <div className="grid gap-4 sm:grid-cols-2 [&>*]:min-w-0">
            <Campo id="nome" label={t({ it: "Nome e cognome *", en: "Full name *" })} errore={msg("nome")}>
              <input type="text" autoComplete="name" {...attributiCampo("nome")} />
            </Campo>
            <Campo id="email" label="Email *" errore={msg("email")}>
              <input type="email" autoComplete="email" {...attributiCampo("email")} />
            </Campo>
            <Campo id="telefono" label={t({ it: "Telefono", en: "Phone" })} errore={msg("telefono")}>
              <input type="tel" autoComplete="tel" {...attributiCampo("telefono")} />
            </Campo>
            <Campo id="ospiti" label={t({ it: "Ospiti *", en: "Guests *" })} errore={msg("ospiti")}>
              <input type="number" min="1" {...attributiCampo("ospiti")} />
            </Campo>
            <Campo id="arrivo" label={t({ it: "Arrivo *", en: "Arrival *" })} errore={msg("arrivo")}>
              <input type="date" min={oggi()} {...attributiCampo("arrivo")} />
            </Campo>
            <Campo id="partenza" label={t({ it: "Partenza *", en: "Departure *" })} errore={msg("partenza")}>
              <input type="date" min={dati.arrivo || oggi()} {...attributiCampo("partenza")} />
            </Campo>
          </div>

          <Campo id="messaggio" label={t({ it: "Messaggio", en: "Message" })} errore={msg("messaggio")}>
            <textarea rows="4" {...attributiCampo("messaggio")} />
          </Campo>

          <button
            type="submit"
            className="w-full rounded-full bg-accento px-4 py-1 font-semibold text-white transition-colors hover:bg-accento-scuro sm:w-auto"
          >
            {t({ it: "Invia richiesta", en: "Send request" })}
          </button>
        </form>
      </div>
    </Sezione>
  );
}

export default RichiediDisponibilita;
