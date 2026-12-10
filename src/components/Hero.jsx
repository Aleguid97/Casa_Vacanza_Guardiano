import { Link } from "react-router-dom";
import { LINK_RICHIESTA } from "../data/sito";
import { useLingua } from "../i18n/useLingua";

function Hero({ etichetta, titolo, sottotitolo, immagine, testoPulsante, link = LINK_RICHIESTA, children }) {
  const { t, p } = useLingua();
  const testo = testoPulsante ?? t({ it: "Richiedi disponibilità", en: "Request availability" });

  return (
    <section className="relative isolate flex min-h-[78vh] items-center overflow-hidden rounded-tr-[100px] bg-mare-scuro text-white">
      <img src={immagine} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover object-[78%_center] md:object-center" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-mare-scuro/85 via-mare-scuro/55 to-transparent" />

      <div className="mx-auto w-full max-w-6xl px-4 py-24">
        <div className="max-w-2xl">
          {etichetta && (
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-white/80">{etichetta}</p>
          )}
          <h1 className="text-4xl font-semibold text-white md:text-6xl">{titolo}</h1>
          {sottotitolo && <p className="mt-5 text-lg text-white/90 md:text-xl">{sottotitolo}</p>}

          {/* Badge (es. "Fronte spiaggia") e pulsante sulla stessa riga, con la stessa altezza */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {children}
            <Link
              to={p(link)}
              className="inline-flex items-center rounded-full bg-accento px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/40 shadow-lg transition-colors hover:bg-accento-scuro"
            >
              {testo}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
