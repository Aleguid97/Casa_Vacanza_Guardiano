// Pannello per provare il tema chiaro e scuro. Quando non serve più, metti false.
export const MOSTRA_SELETTORE_TEMA = true;

// Logo nel menu in alto: "solo-logo" mostra solo il logo, grande e sporgente dalla barra, che
// si rimpicciolisce scorrendo la pagina; "con-nome" mostra il logo piccolo accanto al nome.
export const STILE_LOGO_NAVBAR = "solo-logo";

export const SITO = {
  nome: "Terrazza a mare Corallo",
  slogan: "Casa vacanze fronte spiaggia a Marina di Ragusa",
};

export const RECAPITI = {
  email: "terrazzaamarecorallo@gmail.com",
  telefono: "+39 3490888945",
  indirizzo: "Via Firenze, 97010 Marina di Ragusa (RG)",
  // Numero WhatsApp in formato internazionale, senza + e senza spazi
  whatsapp: "393490888945",
};

// Chi ha realizzato il sito: compare nel piè di pagina.
export const SVILUPPATORE = {
  nome: "Ale",
  email: "aleguid97dev@gmail.com",
};

// Il pulsante "Richiedi disponibilità" apre il programma di posta con la mail già pronta,
// indirizzata alla casa. L'ospite deve solo compilare date e numero di ospiti.
const OGGETTO_RICHIESTA = "Richiesta di disponibilità";
const TESTO_RICHIESTA = [
  "Buongiorno,",
  "vorrei sapere se la casa è libera.",
  "",
  "Arrivo (data):",
  "Partenza (data):",
  "Numero di ospiti:",
  "",
  "Nome e cognome:",
  "Telefono:",
  "",
  "Grazie",
].join("\n");

export const LINK_RICHIESTA = `mailto:${RECAPITI.email}?subject=${encodeURIComponent(
  OGGETTO_RICHIESTA,
)}&body=${encodeURIComponent(TESTO_RICHIESTA)}`;

// Codici obbligatori da mostrare anche sul sito diretto (presi dalla scheda Booking
// della struttura): da far confermare al proprietario prima di pubblicare.
export const CODICI = {
  cir: "19088009C204596",
  cin: "IT088009C2YJ6UQB4C",
};

// TODO: dati reali per il bonifico della caparra
export const BONIFICO = {
  intestatario: "Nome e cognome dell'intestatario",
  iban: "IT00 X000 0000 0000 0000 0000 000",
  banca: "Nome della banca",
  caparra: "da concordare con il proprietario",
};

// Mappa: se vuoi la mappa esatta, su Google Maps scegli Condividi, Incorpora una mappa
// e incolla qui solo il valore di src="...". Se resta vuoto, la mappa si cerca per indirizzo.
export const MAPPA_SRC = "";

const QUERY = encodeURIComponent("Via Firenze, 97010 Marina di Ragusa, Italia");
export const MAPPA_PER_INDIRIZZO = `https://www.google.com/maps?q=${QUERY}&output=embed`;
export const LINK_MAPPA = `https://www.google.com/maps/search/?api=1&query=${QUERY}`;
export const LINK_INDICAZIONI = `https://www.google.com/maps/dir/?api=1&destination=${QUERY}`;
