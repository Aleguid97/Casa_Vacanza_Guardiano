// Indirizzo ufficiale del sito e testi per Google e per le anteprime dei link.
// Se cambia il dominio, basta modificare URL_SITO qui, in index.html, in public/robots.txt
// e in public/sitemap.xml.
export const URL_SITO = "https://terrazzaamarecorallo.it";

const FINE = " | Terrazza a mare Corallo";

export const PAGINE_SEO = {
  "/": {
    titolo: "Terrazza a mare Corallo | Casa vacanze fronte spiaggia a Marina di Ragusa",
    descrizione:
      "Casa vacanze fronte spiaggia a Marina di Ragusa, con grande terrazza sul mare, giardino, 2 camere e 2 bagni. Richiedi la disponibilità direttamente al proprietario.",
  },
  "/la-casa": {
    titolo: "La casa: terrazza sul mare, camere e servizi" + FINE,
    descrizione:
      "Gli ambienti della casa fronte spiaggia a Marina di Ragusa: terrazza e veranda sul mare, giardino, salotto, cucina attrezzata, camere e bagni. Fino a 4 ospiti.",
  },
  "/galleria": {
    titolo: "Foto della casa" + FINE,
    descrizione:
      "Le foto di Terrazza a mare Corallo: la terrazza fronte mare, la veranda, il giardino, il salotto, la cucina, le camere e il mare di Marina di Ragusa al tramonto.",
  },
  "/territorio": {
    titolo: "Marina di Ragusa e dintorni: spiagge e barocco" + FINE,
    descrizione:
      "Cosa vedere vicino alla casa: le spiagge di Marina di Ragusa, la storia del borgo e il barocco UNESCO di Ragusa Ibla, Scicli e Modica.",
  },
  "/come-prenotare": {
    titolo: "Come prenotare" + FINE,
    descrizione:
      "Come prenotare la casa vacanze a Marina di Ragusa in quattro passi, direttamente con il proprietario e senza commissioni.",
  },
  "/faq": {
    titolo: "Domande frequenti" + FINE,
    descrizione:
      "Orari di arrivo e partenza, ospiti, animali, parcheggio, spiaggia, navetta dall'aeroporto e pagamento: le risposte alle domande più comuni.",
  },
  "/richiedi-disponibilita": {
    titolo: "Richiedi disponibilità" + FINE,
    descrizione:
      "Scrivi le date del soggiorno e il numero di ospiti: ti rispondiamo con la disponibilità e il costo della casa fronte spiaggia a Marina di Ragusa.",
  },
};

export const PAGINA_NON_TROVATA = {
  titolo: "Pagina non trovata" + FINE,
  descrizione: PAGINE_SEO["/"].descrizione,
};
