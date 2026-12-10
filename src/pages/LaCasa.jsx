import Sezione from "../components/Sezione";
import Ambienti from "../components/Ambienti";
import GruppiServizi from "../components/GruppiServizi";
import BandaCta from "../components/BandaCta";
import { numeri, ambienti, servizi, informazioni } from "../data/casa";
import { useLingua } from "../i18n/useLingua";

function LaCasa() {
  const { t } = useLingua();

  return (
    <>
      <Sezione
        titolo={t({ it: "La casa", en: "The house" })}
        sottotitolo={t({
          it: "Un alloggio indipendente al piano terra, fronte spiaggia, con una grande terrazza sul mare e un giardino.",
          en: "An independent ground-floor apartment right on the beach, with a large terrace overlooking the sea and a garden.",
        })}
      >
        <ul className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t(numeri).map((voce) => (
            <li key={voce.etichetta} className="rounded-2xl bg-superficie p-5 text-center shadow-sm">
              <p className="font-titolo text-2xl font-semibold text-accento-testo">{voce.valore}</p>
              <p className="mt-1 text-sm text-inchiostro/75">{voce.etichetta}</p>
            </li>
          ))}
        </ul>
      </Sezione>

      <Sezione titolo={t({ it: "Gli ambienti", en: "The rooms" })} sfondo="bg-superficie">
        <Ambienti ambienti={t(ambienti)} />
      </Sezione>

      <Sezione
        titolo={t({ it: "Cosa trovi in casa", en: "What you'll find in the house" })}
        sottotitolo={t({ it: "Tutto il necessario per vivere la casa in autonomia.", en: "Everything you need to feel at home." })}
      >
        <GruppiServizi gruppi={t(servizi)} />
      </Sezione>

      <Sezione titolo={t({ it: "Informazioni utili", en: "Useful information" })} sfondo="bg-superficie">
        <dl className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
          {t(informazioni).map((voce) => (
            <div key={voce.etichetta} className="rounded-2xl bg-sabbia p-5">
              <dt className="text-sm font-medium text-inchiostro/70">{voce.etichetta}</dt>
              <dd className="mt-1 font-medium">{voce.valore}</dd>
            </div>
          ))}
        </dl>
      </Sezione>

      <BandaCta
        titolo={t({ it: "Vuoi sapere se è libera?", en: "Want to know if it's available?" })}
        testo={t({
          it: "Indicaci le date e il numero di ospiti, ti confermiamo la disponibilità.",
          en: "Tell us your dates and the number of guests, and we'll confirm availability.",
        })}
      />
    </>
  );
}

export default LaCasa;
