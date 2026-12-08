import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { URL_SITO, PAGINE_SEO, PAGINA_NON_TROVATA } from "../data/seo";

// Aggiorna titolo, descrizione e indirizzo canonico a ogni cambio di pagina.
// I tag partono da index.html (che vale per la Home e per le anteprime dei link);
// qui si cambia solo il loro contenuto.
function impostaMeta(selettore, attributo, valore) {
  const tag = document.head.querySelector(selettore);
  if (tag) tag.setAttribute(attributo, valore);
}

function MetaPagina() {
  const { pathname } = useLocation();

  useEffect(() => {
    const trovata = PAGINE_SEO[pathname];
    const dati = trovata || PAGINA_NON_TROVATA;
    const indirizzo = URL_SITO + (pathname === "/" ? "/" : pathname);

    document.title = dati.titolo;
    impostaMeta('meta[name="description"]', "content", dati.descrizione);
    impostaMeta('meta[property="og:title"]', "content", dati.titolo);
    impostaMeta('meta[property="og:description"]', "content", dati.descrizione);
    impostaMeta('meta[property="og:url"]', "content", indirizzo);
    impostaMeta('link[rel="canonical"]', "href", indirizzo);

    // Le pagine inesistenti non vanno indicizzate da Google.
    let robots = document.head.querySelector('meta[name="robots"]');
    if (!trovata) {
      if (!robots) {
        robots = document.createElement("meta");
        robots.setAttribute("name", "robots");
        document.head.appendChild(robots);
      }
      robots.setAttribute("content", "noindex");
    } else if (robots) {
      robots.remove();
    }
  }, [pathname]);

  return null;
}

export default MetaPagina;
