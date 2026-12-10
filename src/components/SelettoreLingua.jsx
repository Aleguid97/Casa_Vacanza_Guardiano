import { useId } from "react";
import { Link } from "react-router-dom";
import { useLingua } from "../i18n/useLingua";
import { LINGUE, NOMI_LINGUA, percorsoIn } from "../i18n/lingua";

// Bandiere disegnate in SVG: le emoji delle bandiere su Windows non si vedono.
function Bandiera({ lingua }) {
  const id = useId();
  const classe = "h-3.5 w-5 shrink-0 rounded-[3px] ring-1 ring-black/10";

  if (lingua === "it") {
    return (
      <svg aria-hidden="true" viewBox="0 0 3 2" preserveAspectRatio="xMidYMid slice" className={classe}>
        <rect width="1" height="2" fill="#009246" />
        <rect x="1" width="1" height="2" fill="#ffffff" />
        <rect x="2" width="1" height="2" fill="#ce2b37" />
      </svg>
    );
  }

  // Union Jack, ritagliata in proporzione 10:7 come quella italiana
  return (
    <svg aria-hidden="true" viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" className={classe}>
      <clipPath id={`${id}-t`}>
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#ffffff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#${id}-t)`} stroke="#c8102e" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#ffffff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#c8102e" strokeWidth="6" />
    </svg>
  );
}

// IT | EN con bandierina: porta alla stessa pagina nell'altra lingua.
function SelettoreLingua({ onScelta, className = "" }) {
  const { lingua, base, t } = useLingua();

  return (
    <div
      role="group"
      aria-label={t({ it: "Lingua del sito", en: "Site language" })}
      className={`inline-flex items-center rounded-full bg-sabbia p-0.5 ${className}`}
    >
      {LINGUE.map((codice) => {
        const attiva = codice === lingua;
        return (
          <Link
            key={codice}
            to={percorsoIn(codice, base)}
            hrefLang={codice}
            lang={codice}
            onClick={onScelta}
            aria-current={attiva ? "true" : undefined}
            aria-label={NOMI_LINGUA[codice].nome}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              attiva ? "bg-superficie text-titoli shadow-sm" : "text-inchiostro/70 hover:text-titoli"
            }`}
          >
            <Bandiera lingua={codice} />
            {NOMI_LINGUA[codice].sigla}
          </Link>
        );
      })}
    </div>
  );
}

export default SelettoreLingua;
