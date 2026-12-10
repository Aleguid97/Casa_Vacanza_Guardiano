import { Link } from "react-router-dom";
import LogoCorallo from "./LogoCorallo";
import Decori from "./Decori";
import { SITO, RECAPITI, CODICI, SVILUPPATORE, linkGmail } from "../data/sito";
import { useLingua } from "../i18n/useLingua";

const ANNO = new Date().getFullYear();

const collegamenti = [
  { to: "/la-casa", label: { it: "La casa", en: "The house" } },
  { to: "/galleria", label: { it: "Galleria", en: "Gallery" } },
  { to: "/territorio", label: { it: "Territorio", en: "The area" } },
  { to: "/come-prenotare", label: { it: "Come prenotare", en: "How to book" } },
  { to: "/faq", label: "FAQ" },
];

function Footer() {
  const { t, p } = useLingua();

  return (
    <footer className="relative overflow-hidden bg-mare-scuro text-white/85">
      <Decori seme="footer" quanti={2} monocromo />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <LogoCorallo dimensione={64} variante="simbolo" />
            <p className="font-titolo text-xl font-semibold text-white">{SITO.nome}</p>
          </div>
          <p className="mt-2 text-sm">{t(SITO.slogan)}</p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-white">{t({ it: "Recapiti", en: "Contact" })}</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={`tel:${RECAPITI.telefono.replace(/\s/g, "")}`} className="hover:underline">
                {RECAPITI.telefono}
              </a>
            </li>
            <li>
              <a href={linkGmail(RECAPITI.email)} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {RECAPITI.email}
              </a>
            </li>
            <li>{RECAPITI.indirizzo}</li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-white">{t({ it: "Esplora", en: "Explore" })}</p>
          <ul className="mt-3 space-y-2 text-sm">
            {collegamenti.map((voce) => (
              <li key={voce.to}>
                <Link to={p(voce.to)} className="hover:underline">
                  {t(voce.label)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/15 py-5 text-center text-xs text-white/70">
        <p>
          CIR {CODICI.cir} · CIN {CODICI.cin}
        </p>
        <p className="mt-1">
          © {ANNO} {SITO.nome}. {t({ it: "Tutti i diritti riservati.", en: "All rights reserved." })}
        </p>
        <p className="mt-1">
          {t({ it: "Sviluppato da", en: "Developed by" })} {SVILUPPATORE.nome} ·{" "}
          <a href={linkGmail(SVILUPPATORE.email)} target="_blank" rel="noopener noreferrer" className="hover:underline">
            {SVILUPPATORE.email}
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
