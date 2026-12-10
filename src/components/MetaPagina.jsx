import { useEffect } from "react";
import { URL_SITO, PAGINE_SEO, PAGINA_NON_TROVATA } from "../data/seo";
import { LINGUE, NOMI_LINGUA, percorsoIn, traduci } from "../i18n/lingua";
import { useLingua } from "../i18n/useLingua";

// Aggiorna lingua, titolo, descrizione, indirizzo canonico e versioni in altre lingue
// a ogni cambio di pagina. I tag partono da index.html (che vale per la Home italiana
// e per le anteprime dei link); qui si cambia solo il loro contenuto.
function impostaMeta(selettore, attributo, valore) {
  const tag = document.head.querySelector(selettore);
  if (tag) tag.setAttribute(attributo, valore);
}

const indirizzoCompleto = (percorso) => URL_SITO + percorso;

// Collegamenti alternate/hreflang: dicono a Google che la stessa pagina esiste in italiano e in inglese.
function impostaAlternative(base, esiste) {
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((tag) => tag.remove());
  if (!esiste) return;
  const versioni = [...LINGUE.map((codice) => [codice, percorsoIn(codice, base)]), ["x-default", base]];
  for (const [codice, percorso] of versioni) {
    const tag = document.createElement("link");
    tag.setAttribute("rel", "alternate");
    tag.setAttribute("hreflang", codice);
    tag.setAttribute("href", indirizzoCompleto(percorso));
    document.head.appendChild(tag);
  }
}

function MetaPagina() {
  const { lingua, base } = useLingua();

  useEffect(() => {
    const trovata = PAGINE_SEO[base];
    const dati = traduci(trovata || PAGINA_NON_TROVATA, lingua);
    const indirizzo = indirizzoCompleto(percorsoIn(lingua, base));

    document.documentElement.setAttribute("lang", lingua);
    document.title = dati.titolo;
    impostaMeta('meta[name="description"]', "content", dati.descrizione);
    impostaMeta('meta[property="og:title"]', "content", dati.titolo);
    impostaMeta('meta[property="og:description"]', "content", dati.descrizione);
    impostaMeta('meta[property="og:url"]', "content", indirizzo);
    impostaMeta('meta[property="og:locale"]', "content", NOMI_LINGUA[lingua].locale);
    impostaMeta('link[rel="canonical"]', "href", indirizzo);
    impostaAlternative(base, Boolean(trovata));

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
  }, [lingua, base]);

  return null;
}

export default MetaPagina;
