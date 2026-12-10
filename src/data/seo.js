// Indirizzo ufficiale del sito e testi per Google e per le anteprime dei link, in italiano e in inglese.
// Se cambia il dominio, basta modificare URL_SITO qui, in index.html, in public/robots.txt
// e in public/sitemap.xml.
// Le chiavi sono i percorsi italiani: la versione inglese è lo stesso percorso con /en davanti.
export const URL_SITO = "https://terrazzaamarecorallo.it";

const FINE = " | Terrazza a mare Corallo";

export const PAGINE_SEO = {
  "/": {
    titolo: {
      it: "Terrazza a mare Corallo | Casa vacanze fronte spiaggia a Marina di Ragusa",
      en: "Terrazza a mare Corallo | Beachfront holiday home in Marina di Ragusa",
    },
    descrizione: {
      it: "Casa vacanze fronte spiaggia a Marina di Ragusa, con grande terrazza sul mare, giardino, 2 camere e 2 bagni. Richiedi la disponibilità direttamente al proprietario.",
      en: "Beachfront holiday home in Marina di Ragusa, Sicily, with a large sea-view terrace, garden, 2 bedrooms and 2 bathrooms. Ask the owner directly for availability.",
    },
  },
  "/la-casa": {
    titolo: {
      it: "La casa: terrazza sul mare, camere e servizi" + FINE,
      en: "The house: sea-view terrace, rooms and amenities" + FINE,
    },
    descrizione: {
      it: "Gli ambienti della casa fronte spiaggia a Marina di Ragusa: terrazza e veranda sul mare, giardino, salotto, cucina attrezzata, camere e bagni. Fino a 4 ospiti.",
      en: "Inside the beachfront house in Marina di Ragusa: terrace and veranda on the sea, garden, living room, equipped kitchen, bedrooms and bathrooms. Up to 4 guests.",
    },
  },
  "/galleria": {
    titolo: {
      it: "Foto della casa" + FINE,
      en: "Photos of the house" + FINE,
    },
    descrizione: {
      it: "Le foto di Terrazza a mare Corallo: la terrazza fronte mare, la veranda, il giardino, il salotto, la cucina, le camere e il mare di Marina di Ragusa al tramonto.",
      en: "Photos of Terrazza a mare Corallo: the beachfront terrace, the veranda, the garden, the living room, the kitchen, the bedrooms and the sea at Marina di Ragusa at sunset.",
    },
  },
  "/territorio": {
    titolo: {
      it: "Marina di Ragusa e dintorni: spiagge e barocco" + FINE,
      en: "Marina di Ragusa and surroundings: beaches and Baroque towns" + FINE,
    },
    descrizione: {
      it: "Cosa vedere vicino alla casa: le spiagge di Marina di Ragusa, la storia del borgo e il barocco UNESCO di Ragusa Ibla, Scicli e Modica.",
      en: "What to see near the house: the beaches of Marina di Ragusa, the history of the village and the UNESCO Baroque towns of Ragusa Ibla, Scicli and Modica.",
    },
  },
  "/come-prenotare": {
    titolo: {
      it: "Come prenotare" + FINE,
      en: "How to book" + FINE,
    },
    descrizione: {
      it: "Come prenotare la casa vacanze a Marina di Ragusa in quattro passi, direttamente con il proprietario e senza commissioni.",
      en: "How to book the holiday home in Marina di Ragusa in four steps, directly with the owner and with no commission.",
    },
  },
  "/faq": {
    titolo: {
      it: "Domande frequenti" + FINE,
      en: "Frequently asked questions" + FINE,
    },
    descrizione: {
      it: "Orari di arrivo e partenza, ospiti, animali, parcheggio, spiaggia, navetta dall'aeroporto e pagamento: le risposte alle domande più comuni.",
      en: "Check-in and check-out times, guests, pets, parking, beach, airport shuttle and payment: answers to the most common questions.",
    },
  },
  "/richiedi-disponibilita": {
    titolo: {
      it: "Richiedi disponibilità" + FINE,
      en: "Request availability" + FINE,
    },
    descrizione: {
      it: "Scrivi le date del soggiorno e il numero di ospiti: ti rispondiamo con la disponibilità e il costo della casa fronte spiaggia a Marina di Ragusa.",
      en: "Send us your dates and the number of guests: we'll reply with availability and the price of the beachfront house in Marina di Ragusa.",
    },
  },
};

export const PAGINA_NON_TROVATA = {
  titolo: { it: "Pagina non trovata" + FINE, en: "Page not found" + FINE },
  descrizione: PAGINE_SEO["/"].descrizione,
};
