// Valutazioni e recensioni copiate a mano dalla scheda della struttura su Booking.com,
// il 6 novembre 2026. Non si aggiornano da sole: da ricontrollare ogni tanto.
// Sono riportate solo le recensioni complete (senza tagli), con nome e paese come su Booking.
// Nei testi ho solo aggiunto lo spazio dopo la virgola dove mancava.
export const recensioni = {
  punteggio: { it: "9,8", en: "9.8" },
  giudizio: { it: "Eccezionale", en: "Exceptional" },
  numero: 63,
  fonte: "Booking.com",
  aggiornato: { it: "6 novembre 2026", en: "6 November 2026" },
  categorie: [
    { nome: "Staff", valore: 9.9 },
    { nome: "Comfort", valore: 9.9 },
    { nome: { it: "Pulizia", en: "Cleanliness" }, valore: 9.8 },
    { nome: { it: "Posizione", en: "Location" }, valore: 9.8 },
    { nome: { it: "Servizi", en: "Facilities" }, valore: 9.7 },
    { nome: { it: "Rapporto qualità-prezzo", en: "Value for money" }, valore: 9.7 },
    { nome: { it: "Wifi gratuito", en: "Free WiFi" }, valore: 8.8 },
  ],
  // Testi fedeli all'originale: non vanno corretti né accorciati. Gli "a capo" restano come su Booking.
  citazioni: [
    {
      nome: "Tiziana",
      paese: { it: "Spagna", en: "Spain" },
      testo: "La posizione, davanti al mare!\nCasa dotata di tutto il necessario\nSuper accogliente. Proprietari molto disponibili e cortesi",
    },
    {
      nome: "Alessia",
      paese: { it: "Italia", en: "Italy" },
      testo: "Tutto, casa impeccabile, pulita, ottima posizione, proprietari veramente eccezionali, simpatici, disponibili",
    },
    {
      nome: "Giuseppe",
      paese: { it: "Italia", en: "Italy" },
      testo: "Casa arredata con gusto, dotata di ogni comfort in posizione fantastica. Il centro è raggiungibile in auto o a piedi passeggiando un pò. Svegliarsi la mattina e avere una veranda sul mare non ha prezzo.",
    },
    {
      nome: "Fausta",
      paese: { it: "Germania", en: "Germany" },
      testo: "I signori corallo molto gentili e sempre pronti a dare consigli utili",
    },
    {
      nome: "Silvano",
      paese: { it: "Svizzera", en: "Switzerland" },
      testo: "La vista e la passeggiata lungomare\nAppartamento tranquillo è molto ben organizzato",
    },
  ],
};
