// Dati della casa, ricavati dalla scheda della struttura su Booking.com (novembre 2026).
// Ogni testo è scritto in italiano e in inglese: { it: "...", en: "..." }.

export const numeri = [
  {
    valore: { it: "Fronte spiaggia", en: "Beachfront" },
    etichetta: { it: "sul mare di Marina di Ragusa", en: "on the sea at Marina di Ragusa" },
  },
  {
    valore: { it: "4 ospiti", en: "4 guests" },
    etichetta: { it: "un letto matrimoniale e un divano letto", en: "one double bed and one sofa bed" },
  },
  { valore: "2 + 2", etichetta: { it: "camere da letto e bagni", en: "bedrooms and bathrooms" } },
  { valore: "75 m²", etichetta: { it: "con terrazza e giardino", en: "with terrace and garden" } },
];

// Le schede del carosello "Gli ambienti". La foto seconda-camera.webp è la stessa camera
// matrimoniale con un altro copriletto, quindi è solo in galleria.
export const ambienti = [
  {
    id: "terrazza",
    nome: { it: "La terrazza", en: "The terrace" },
    descrizione: {
      it: "Poltrone e tavolo in vimini sotto il pergolato, con il mare davanti: il posto giusto a ogni ora del giorno.",
      en: "Wicker armchairs and a table under the pergola, with the sea right in front: the perfect spot at any time of day.",
    },
    immagine: "/img/terrazza-sedie.webp",
    dotazioni: [
      { it: "Terrazza solarium", en: "Sun terrace" },
      { it: "Zona pranzo all'aperto", en: "Outdoor dining area" },
      { it: "Ombrelloni e lettini", en: "Beach umbrellas and sun loungers" },
    ],
  },
  {
    id: "veranda",
    nome: { it: "La veranda", en: "The veranda" },
    descrizione: {
      it: "Ampia e attrezzata, affacciata sul mare: colazione, lettura o cena a lume di candela con il rumore delle onde.",
      en: "Spacious and well equipped, overlooking the sea: breakfast, a good book or a candlelit dinner to the sound of the waves.",
    },
    immagine: "/img/veranda-mare.webp",
    dotazioni: [
      { it: "Vista mare", en: "Sea view" },
      { it: "Arredamento da esterni", en: "Outdoor furniture" },
      { it: "Fronte spiaggia", en: "Beachfront" },
    ],
  },
  {
    id: "giardino",
    nome: { it: "Il giardino", en: "The garden" },
    descrizione: {
      it: "Il giardino davanti alla casa, tra la veranda e il lungomare.",
      en: "The garden in front of the house, between the veranda and the seafront promenade.",
    },
    immagine: "/img/giardino.webp",
    dotazioni: [
      { it: "Giardino", en: "Garden" },
      { it: "Patio", en: "Patio" },
      { it: "Ingresso privato al piano terra", en: "Private ground-floor entrance" },
    ],
  },
  {
    id: "salotto",
    nome: { it: "Il salotto", en: "The living room" },
    descrizione: {
      it: "Divani, TV a schermo piatto e zona pranzo, con la porta finestra aperta sulla veranda e sul mare.",
      en: "Sofas, a flat-screen TV and a dining area, with French doors opening onto the veranda and the sea.",
    },
    immagine: "/img/soggiorno.webp",
    dotazioni: [
      { it: "TV a schermo piatto", en: "Flat-screen TV" },
      { it: "Tavolo da pranzo", en: "Dining table" },
      { it: "Aria condizionata", en: "Air conditioning" },
    ],
  },
  {
    id: "cucina",
    nome: { it: "La cucina", en: "The kitchen" },
    descrizione: {
      it: "Una cucina attrezzata per cucinare con calma, con forno, piano cottura e tutto il necessario.",
      en: "A well-equipped kitchen for cooking at your own pace, with an oven, a hob and everything you need.",
    },
    immagine: "/img/cucina.webp",
    dotazioni: [
      { it: "Forno e piano cottura", en: "Oven and hob" },
      { it: "Frigorifero", en: "Fridge" },
      { it: "Macchina del caffè", en: "Coffee machine" },
      { it: "Lavatrice", en: "Washing machine" },
    ],
  },
  {
    id: "cucina-soggiorno",
    nome: { it: "Dalla cucina alle camere", en: "From the kitchen to the bedrooms" },
    descrizione: {
      it: "La cucina si affaccia sul soggiorno, e dal corridoio si arriva alle camere e ai bagni.",
      en: "The kitchen looks onto the living room, and the hallway leads to the bedrooms and bathrooms.",
    },
    immagine: "/img/cucina-corridoio.webp",
    dotazioni: [
      { it: "Seggiolone", en: "High chair" },
      { it: "Tostapane", en: "Toaster" },
      { it: "Bollitore elettrico", en: "Electric kettle" },
    ],
  },
  {
    id: "camera-matrimoniale",
    nome: { it: "Camera matrimoniale", en: "Double bedroom" },
    letto: { it: "Letto matrimoniale", en: "Double bed" },
    descrizione: {
      it: "Una camera tranquilla e insonorizzata per riposare, con armadio e zanzariere.",
      en: "A quiet, soundproofed room to rest in, with a wardrobe and mosquito nets.",
    },
    immagine: "/img/camera-matrimoniale.webp",
    dotazioni: [
      { it: "Armadio", en: "Wardrobe" },
      { it: "Zanzariere", en: "Mosquito nets" },
      { it: "Aria condizionata", en: "Air conditioning" },
    ],
  },
  {
    id: "bagno",
    nome: { it: "I bagni", en: "The bathrooms" },
    descrizione: {
      it: "Due bagni, con doccia o vasca, bidet e asciugacapelli.",
      en: "Two bathrooms, with a shower or bath, a bidet and a hairdryer.",
    },
    immagine: "/img/bagno.webp",
    dotazioni: [
      { it: "Asciugacapelli", en: "Hairdryer" },
      { it: "Prodotti da bagno in omaggio", en: "Free toiletries" },
      { it: "Asciugamani", en: "Towels" },
    ],
  },
  {
    id: "tramonto",
    nome: { it: "Il mare al tramonto", en: "The sea at sunset" },
    descrizione: {
      it: "La costa di Marina di Ragusa quando si accendono le luci del borgo, a pochi passi dalla casa.",
      en: "The coast of Marina di Ragusa as the lights of the village come on, a few steps from the house.",
    },
    immagine: "/img/tramonto.webp",
    dotazioni: [
      { it: "Fronte spiaggia", en: "Beachfront" },
      { it: "Passeggiata sul lungomare", en: "Seafront promenade" },
    ],
  },
];

export const servizi = [
  {
    titolo: { it: "Cucina", en: "Kitchen" },
    voci: [
      { it: "Angolo cottura, piano cottura e forno", en: "Kitchenette with hob and oven" },
      { it: "Frigorifero", en: "Fridge" },
      { it: "Macchina del caffè e bollitore elettrico", en: "Coffee machine and electric kettle" },
      { it: "Tostapane", en: "Toaster" },
      { it: "Utensili da cucina", en: "Kitchenware" },
      { it: "Tavolo da pranzo e seggiolone", en: "Dining table and high chair" },
      { it: "Lavatrice", en: "Washing machine" },
      { it: "Prodotti per la pulizia", en: "Cleaning products" },
    ],
  },
  {
    titolo: { it: "Due bagni", en: "Two bathrooms" },
    voci: [
      { it: "Un bagno privato e uno aggiuntivo", en: "One private bathroom and one additional bathroom" },
      { it: "Doccia o vasca", en: "Shower or bath" },
      { it: "Bidet", en: "Bidet" },
      { it: "Asciugacapelli", en: "Hairdryer" },
      { it: "Prodotti da bagno in omaggio", en: "Free toiletries" },
      { it: "Asciugamani", en: "Towels" },
    ],
  },
  {
    titolo: { it: "Camere e comfort", en: "Bedrooms and comfort" },
    voci: [
      { it: "Biancheria da letto", en: "Bed linen" },
      { it: "Armadio e spogliatoio", en: "Wardrobe and dressing area" },
      { it: "Aria condizionata e riscaldamento", en: "Air conditioning and heating" },
      { it: "Zanzariere e insonorizzazione", en: "Mosquito nets and soundproofing" },
      { it: "TV a schermo piatto", en: "Flat-screen TV" },
      { it: "Ferro e set da stiro, stendibiancheria", en: "Iron and ironing board, clothes drying rack" },
    ],
  },
  {
    titolo: { it: "All'aperto", en: "Outdoors" },
    voci: [
      { it: "Fronte spiaggia", en: "Beachfront" },
      { it: "Terrazza solarium, patio, balcone e giardino", en: "Sun terrace, patio, balcony and garden" },
      { it: "Arredamento da esterni e zona pranzo all'aperto", en: "Outdoor furniture and outdoor dining area" },
      { it: "Ombrelloni e lettini", en: "Beach umbrellas and sun loungers" },
      { it: "Parcheggio gratuito in strada, senza prenotazione", en: "Free street parking, no booking needed" },
    ],
  },
  {
    titolo: { it: "Per le famiglie", en: "For families" },
    voci: [
      { it: "Bambini di tutte le età benvenuti", en: "Children of all ages welcome" },
      { it: "Seggiolone", en: "High chair" },
      { it: "Cancelletti di sicurezza", en: "Safety gates" },
      { it: "Libri e DVD per bambini", en: "Children's books and DVDs" },
      { it: "Culla su richiesta, 15 € a notte", en: "Cot on request, €15 per night" },
    ],
  },
  {
    titolo: { it: "Servizi", en: "Services" },
    voci: [
      { it: "Wifi gratuito in tutta la casa", en: "Free WiFi throughout the house" },
      { it: "Navetta da e per l'aeroporto, a pagamento", en: "Airport shuttle, at extra cost" },
      { it: "Fattura su richiesta", en: "Invoice on request" },
      { it: "Ingresso privato, tutto al piano terra", en: "Private entrance, all on the ground floor" },
      { it: "Telecamere di sicurezza all'esterno della struttura", en: "Security cameras outside the property" },
      { it: "Si parla italiano, inglese e spagnolo", en: "Italian, English and Spanish spoken" },
    ],
  },
];

export const informazioni = [
  {
    etichetta: { it: "Arrivo", en: "Check-in" },
    valore: {
      it: "Dalle 14:00 alle 20:00, comunicando l'orario in anticipo",
      en: "From 14:00 to 20:00, letting us know your arrival time in advance",
    },
  },
  { etichetta: { it: "Partenza", en: "Check-out" }, valore: { it: "Dalle 8:00 alle 10:00", en: "From 8:00 to 10:00" } },
  {
    etichetta: { it: "Ospiti", en: "Guests" },
    valore: {
      it: "Fino a 4, con un letto matrimoniale e un divano letto",
      en: "Up to 4, with one double bed and one sofa bed",
    },
  },
  { etichetta: { it: "Ore di silenzio", en: "Quiet hours" }, valore: { it: "Dalle 14:00 alle 16:00", en: "From 14:00 to 16:00" } },
  { etichetta: { it: "Animali", en: "Pets" }, valore: { it: "Non ammessi", en: "Not allowed" } },
  { etichetta: { it: "Fumo", en: "Smoking" }, valore: { it: "Casa non fumatori", en: "Non-smoking house" } },
  {
    etichetta: { it: "Bambini", en: "Children" },
    valore: {
      it: "Benvenuti di ogni età. Dai 4 anni si paga come un adulto",
      en: "Welcome at any age. From age 4 they are charged as adults",
    },
  },
  {
    etichetta: { it: "Culla (0-3 anni)", en: "Cot (0-3 years)" },
    valore: { it: "Su richiesta, 15 € a notte, da pagare a parte", en: "On request, €15 per night, paid separately" },
  },
  {
    etichetta: { it: "Navetta aeroportuale", en: "Airport shuttle" },
    valore: {
      it: "Da e per l'aeroporto, a pagamento, organizzata dalla struttura",
      en: "To and from the airport, at extra cost, arranged by the property",
    },
  },
  {
    etichetta: { it: "Pagamento", en: "Payment" },
    valore: { it: "Bonifico anticipato prima dell'arrivo", en: "Bank transfer in advance, before arrival" },
  },
];
