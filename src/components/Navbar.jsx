import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toggleMenu, chiudiMenu } from "../features/ui/uiSlice";
import LogoCorallo from "./LogoCorallo";
import SelettoreLingua from "./SelettoreLingua";
import { SITO, STILE_LOGO_NAVBAR, LINK_RICHIESTA } from "../data/sito";
import { useLingua } from "../i18n/useLingua";

const links = [
  { to: "/", label: "Home" },
  { to: "/la-casa", label: { it: "La casa", en: "The house" } },
  { to: "/galleria", label: { it: "Galleria", en: "Gallery" } },
  { to: "/territorio", label: { it: "Territorio", en: "The area" } },
  { to: "/come-prenotare", label: { it: "Come prenotare", en: "How to book" } },
  { to: "/faq", label: "FAQ" },
];

function Navbar() {
  const menuAperto = useSelector((state) => state.ui.menuAperto);
  const dispatch = useDispatch();
  const { t, p } = useLingua();
  const soloLogo = STILE_LOGO_NAVBAR === "solo-logo";
  const [inCima, setInCima] = useState(true);

  // In cima alla pagina il logo è grande e sporge dalla barra; scorrendo si rimpicciolisce
  // e rientra, lasciando più spazio al contenuto.
  useEffect(() => {
    const aggiorna = () => setInCima(window.scrollY < 24);
    aggiorna();
    window.addEventListener("scroll", aggiorna, { passive: true });
    return () => window.removeEventListener("scroll", aggiorna);
  }, []);

  const grande = inCima && !menuAperto;
  const chiudi = () => dispatch(chiudiMenu());
  const testoRichiesta = t({ it: "Richiedi disponibilità", en: "Request availability" });

  const classiLink = ({ isActive }) =>
    `block rounded-full px-3 py-2 text-sm font-medium transition-colors xl:px-4 ${
      isActive ? "bg-mare text-white hover:bg-accento" : "text-inchiostro hover:bg-accento hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-sabbia-scuro bg-superficie/85 backdrop-blur">
      <nav aria-label={t({ it: "Principale", en: "Main" })}>
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 md:h-[4.5rem]">
          {soloLogo ? (
            <Link
              to={p("/")}
              aria-label={t({ it: `${SITO.nome}, vai alla home`, en: `${SITO.nome}, go to the home page` })}
              onClick={chiudi}
              className="group relative block h-full w-24 shrink-0 md:w-36"
            >
              <span
                className={`absolute left-0 block motion-safe:transition-all motion-safe:duration-300 ${
                  grande ? "top-1 size-24 md:top-1.5 md:size-36" : "top-2.5 size-11 md:size-[3.25rem]"
                }`}
              >
                <LogoCorallo
                  animato
                  variante={grande ? "completo" : "simbolo"}
                  className="h-full w-full shadow-xl ring-4 ring-superficie"
                />
              </span>
            </Link>
          ) : (
            <Link to={p("/")} onClick={chiudi} className="flex items-center gap-3">
              <LogoCorallo dimensione={44} variante="simbolo" />
              <span className="font-titolo text-base font-semibold text-titoli sm:text-xl">{SITO.nome}</span>
            </Link>
          )}

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={p(link.to)} end className={classiLink}>
                  {t(link.label)}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <SelettoreLingua onScelta={chiudi} />
            <Link
              to={p(LINK_RICHIESTA)}
              className="hidden rounded-full bg-accento px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-accento-scuro xl:inline-block"
            >
              {testoRichiesta}
            </Link>
            <button
              type="button"
              className="rounded-full border border-mare-testo/30 px-4 py-2 text-sm font-medium text-mare-testo transition-colors hover:border-accento hover:bg-accento hover:text-white lg:hidden"
              onClick={() => dispatch(toggleMenu())}
              aria-expanded={menuAperto}
              aria-controls="menu-mobile"
            >
              {menuAperto ? t({ it: "Chiudi", en: "Close" }) : "Menu"}
            </button>
          </div>
        </div>

        {menuAperto && (
          <ul id="menu-mobile" className="space-y-1 border-t border-sabbia-scuro px-4 py-3 lg:hidden">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={p(link.to)} end className={classiLink} onClick={chiudi}>
                  {t(link.label)}
                </NavLink>
              </li>
            ))}
            <li className="pt-2">
              <Link
                to={p(LINK_RICHIESTA)}
                onClick={chiudi}
                className="block rounded-full bg-accento px-5 py-3 text-center text-sm font-semibold text-white"
              >
                {testoRichiesta}
              </Link>
            </li>
          </ul>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
