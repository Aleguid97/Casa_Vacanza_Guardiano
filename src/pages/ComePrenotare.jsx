import { Link } from "react-router-dom";
import Sezione from "../components/Sezione";
import { LINK_RICHIESTA } from "../data/sito";
import { useLingua } from "../i18n/useLingua";

// Icone semplici a linea, nello stesso stile: scrivere, confermare, versare, arrivare.
const icone = {
  messaggio: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4 7.5 8 6 8-6" />
    </>
  ),
  conferma: (
    <>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M8 3v4M16 3v4M4 10h16" />
      <path d="m9.5 15 2 2 3.5-3.5" />
    </>
  ),
  caparra: (
    <>
      <path d="M3 10 12 5l9 5" />
      <path d="M5.5 10v7M9.5 10v7M14.5 10v7M18.5 10v7" />
      <path d="M3 20h18" />
    </>
  ),
  chiavi: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="m11 12 9-9M17 6l3 3M14 9l2 2" />
    </>
  ),
};

const passi = [
  {
    icona: "messaggio",
    titolo: { it: "Richiedi la disponibilità", en: "Request availability" },
    testo: {
      it: "Compila il modulo con le date di arrivo e partenza e il numero di ospiti, oppure scrivici su WhatsApp.",
      en: "Fill in the form with your arrival and departure dates and the number of guests, or message us on WhatsApp.",
    },
  },
  {
    icona: "conferma",
    titolo: { it: "Ricevi la conferma", en: "Get confirmation" },
    testo: {
      it: "Il proprietario verifica il calendario e ti risponde con la conferma e il costo del soggiorno.",
      en: "The owner checks the calendar and replies with confirmation and the price of your stay.",
    },
  },
  {
    icona: "caparra",
    titolo: { it: "Versa la caparra", en: "Pay the deposit" },
    testo: {
      it: "Per bloccare le date si paga con bonifico anticipato: ti mandiamo noi i dati per il pagamento.",
      en: "To secure your dates you pay by bank transfer in advance: we'll send you the payment details.",
    },
  },
  {
    icona: "chiavi",
    titolo: { it: "Arriva e rilassati", en: "Arrive and relax" },
    testo: {
      it: "Ti inviamo le indicazioni per l'arrivo. Ricordati di comunicare l'orario previsto: si arriva dalle 14:00 alle 20:00.",
      en: "We'll send you directions for your arrival. Remember to tell us your expected time: check-in is from 14:00 to 20:00.",
    },
  },
];

// Linea ondulata tratteggiata che unisce le tappe: onda di 25 unità ripetuta per tutta la larghezza.
const ONDA = "M0 12 q12.5 -10 25 0" + " t25 0".repeat(15);

function ComePrenotare() {
  const { t, p } = useLingua();
  const passiTradotti = t(passi);

  return (
    <Sezione
      titolo={t({ it: "Come prenotare", en: "How to book" })}
      sottotitolo={t({ it: "Quattro passi, senza intermediari e senza commissioni.", en: "Four steps, with no intermediaries and no commission." })}
    >
      <div className="relative mx-auto max-w-5xl">
        {/* Rotta: solo da tablet in su, passa dietro le icone */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 24"
          preserveAspectRatio="none"
          className="absolute top-8 left-[12.5%] hidden h-6 w-3/4 -translate-y-1/2 text-accento/60 md:block"
        >
          <path
            d={ONDA}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="1 9"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <ol className="md:grid md:grid-cols-4">
          {passiTradotti.map((passo, indice) => (
            <li key={passo.titolo} className="relative flex gap-5 pb-10 last:pb-0 md:block md:px-4 md:pb-0 md:text-center">
              {indice < passi.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-16 bottom-0 left-8 -ml-px border-l-[3px] border-dotted border-accento/50 md:hidden"
                />
              )}
              <span className="relative z-10 flex size-16 shrink-0 items-center justify-center rounded-full bg-mare text-white shadow-md ring-8 ring-fondo md:mx-auto">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {icone[passo.icona]}
                </svg>
              </span>
              <div className="md:mt-5">
                <h3 className="text-lg font-semibold">{passo.titolo}</h3>
                <p className="mt-1 text-sm text-inchiostro/75">{passo.testo}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-14 text-center">
        <Link
          to={p(LINK_RICHIESTA)}
          className="inline-block rounded-full bg-accento px-8 py-3 font-semibold text-white transition-colors hover:bg-accento-scuro"
        >
          {t({ it: "Richiedi disponibilità", en: "Request availability" })}
        </Link>
      </p>
    </Sezione>
  );
}

export default ComePrenotare;
