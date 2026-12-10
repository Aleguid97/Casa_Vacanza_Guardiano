// Contenuti della pagina "Il territorio".
// I testi che cambiano con la lingua sono scritti così: { it: "...", en: "..." }.
// Fonti consultate: Wikipedia (Marina di Ragusa), Balarm.it, documenti del Comune di Ragusa,
// Quotidiano di Ragusa, scheda Booking della casa. Le distanze di Punta Secca e del Castello di
// Donnafugata sono quelle dichiarate da Booking dalla casa; le altre sono dal centro del borgo.

export const storia = [
  {
    quando: { it: "Preistoria", en: "Prehistory" },
    titolo: { it: "I primi abitanti", en: "The first inhabitants" },
    testo: {
      it: "A Fontana Nuova, poco lontano dall'abitato, un riparo sotto roccia conserva le tracce di gruppi umani vissuti circa venticinquemila anni fa.",
      en: "At Fontana Nuova, not far from the village, a rock shelter preserves traces of human groups who lived here about twenty-five thousand years ago.",
    },
  },
  {
    quando: { it: "V secolo a.C.", en: "5th century BC" },
    titolo: { it: "Un approdo greco", en: "A Greek landing place" },
    testo: {
      it: "Sulle rive del vicino fiume Irminio sorge un insediamento legato a Kamarina, che usa il corso d'acqua come canale e porto.",
      en: "On the banks of the nearby Irminio river stands a settlement linked to Kamarina, which uses the river as a canal and harbour.",
    },
  },
  {
    quando: { it: "Età bizantina", en: "Byzantine era" },
    titolo: { it: "Un molo per le merci", en: "A pier for goods" },
    testo: {
      it: "Il luogo è già conosciuto come punto di imbarco: un molo di carico serve a spedire i prodotti della zona.",
      en: "The place is already known as a shipping point: a loading pier is used to send out the produce of the area.",
    },
  },
  {
    quando: { it: "Età araba", en: "Arab era" },
    titolo: { it: "Il piccolo porto", en: "The little harbour" },
    testo: {
      it: "Il geografo al-Idrisi lo ricorda con un nome che vuol dire piccolo porto. Da quel significato deriva Mazzarelli, il nome con cui il borgo sarà chiamato per secoli.",
      en: "The geographer al-Idrisi mentions it with a name meaning little harbour. From that meaning comes Mazzarelli, the name the village would bear for centuries.",
    },
  },
  {
    // Fonti discordanti: Wikipedia indica 1584 e 1596, Balarm parla di XVII secolo.
    // Verificare con il Comune prima di pubblicare una data precisa.
    quando: { it: "Fine del Cinquecento", en: "Late 16th century" },
    titolo: { it: "La Torre Cabrera", en: "The Cabrera Tower" },
    testo: {
      it: "Per difendere la costa dalle navi dei corsari il conte Cabrera fa costruire una torre di guardia accanto al porto. Intorno alla torre comincia a crescere il borgo.",
      en: "To defend the coast from pirate ships, Count Cabrera has a watchtower built next to the harbour. The village begins to grow around the tower.",
    },
  },
  {
    quando: { it: "Dal 1870", en: "From 1870" },
    titolo: { it: "Il porto dell'asfalto", en: "The asphalt port" },
    testo: {
      it: "Fino ad allora era un tranquillo villaggio di pescatori e contadini. Poi dal porto partono per le capitali europee grandi carichi di asfalto, estratto nelle cave di Ragusa.",
      en: "Until then it was a quiet village of fishermen and farmers. Then large cargoes of asphalt, mined in the quarries of Ragusa, leave the port for the capitals of Europe.",
    },
  },
  {
    quando: { it: "Tra Ottocento e Novecento", en: "Late 19th and early 20th century" },
    titolo: { it: "Le prime case di villeggiatura", en: "The first holiday homes" },
    testo: {
      it: "Arrivano le famiglie aristocratiche di Ragusa e compaiono le prime case costruite per le vacanze al mare.",
      en: "Aristocratic families from Ragusa arrive, and the first houses built for seaside holidays appear.",
    },
  },
  {
    quando: "1928",
    titolo: { it: "Nasce Marina di Ragusa", en: "Marina di Ragusa is born" },
    testo: { it: "Il consiglio comunale sostituisce il vecchio nome Mazzarelli con quello che il borgo porta ancora oggi.", en: "The town council replaces the old name Mazzarelli with the one the village still bears today." },
  },
  {
    quando: { it: "Anni Sessanta", en: "The 1960s" },
    titolo: { it: "Il turismo", en: "Tourism" },
    testo: { it: "Il borgo diventa una località di villeggiatura, e da allora non ha più smesso di esserlo.", en: "The village becomes a holiday resort, and it has been one ever since." },
  },
  {
    quando: "2009",
    titolo: { it: "Il porto turistico", en: "The marina" },
    testo: {
      it: "Dopo anni di lavori fermi e poi ripresi, viene inaugurato il nuovo porto, tra i più grandi approdi per la nautica da diporto della Sicilia.",
      en: "After years of works stopping and starting, the new marina opens, one of the largest for leisure boats in Sicily.",
    },
  },
];

export const inMarina = [
  {
    nome: { it: "Torre Cabrera e Piazza Duca degli Abruzzi", en: "Cabrera Tower and Piazza Duca degli Abruzzi" },
    descrizione: {
      it: "La torre di guardia affaccia sulla piazza centrale, nel cuore del porto vecchio: da qui è cominciata la storia del borgo.",
      en: "The watchtower overlooks the main square, in the heart of the old harbour: this is where the village's story began.",
    },
  },
  {
    nome: { it: "Lungomare Andrea Doria e spiaggia", en: "Lungomare Andrea Doria and the beach" },
    descrizione: {
      it: "Circa due chilometri di sabbia, dal lungomare al porto nuovo, con tratti attrezzati e spiaggia libera. Il mare è stato più volte premiato con la Bandiera Blu.",
      en: "About two kilometres of sand, from the promenade to the new marina, with beach clubs and free stretches. The sea has been awarded the Blue Flag several times.",
    },
  },
  {
    nome: { it: "Riserva Naturale Foce del Fiume Irminio", en: "Irminio River Mouth Nature Reserve" },
    descrizione: {
      it: "A est del lungomare comincia la spiaggia della riserva, un'area protetta circondata dalla macchia mediterranea.",
      en: "East of the promenade begins the reserve's beach, a protected area surrounded by Mediterranean scrub.",
    },
  },
  {
    nome: { it: "Il porto turistico", en: "The marina" },
    descrizione: {
      it: "Un grande approdo per le barche da diporto, con negozi e locali. Ottimo per una passeggiata al tramonto.",
      en: "A large marina for leisure boats, with shops, bars and restaurants. Perfect for a stroll at sunset.",
    },
  },
  {
    nome: { it: "Festa di Santa Maria di Portosalvo", en: "Feast of Santa Maria di Portosalvo" },
    descrizione: {
      it: "Il 15 agosto la statua della patrona percorre il mare su un peschereccio, seguita da centinaia di barche, con i giochi dei pescatori e i fuochi d'artificio.",
      en: "On 15 August the statue of the patron saint is carried across the sea on a fishing boat, followed by hundreds of boats, with fishermen's games and fireworks.",
    },
  },
  {
    nome: { it: "Fontana Nuova e grotta di Taddarita", en: "Fontana Nuova and the Taddarita cave" },
    descrizione: {
      it: "Alla periferia del borgo, un riparo preistorico sotto roccia e una grotta che custodisce una piccola catacomba.",
      en: "On the edge of the village, a prehistoric rock shelter and a cave that holds a small catacomb.",
    },
  },
];

export const dintorni = [
  {
    nome: "Santa Croce Camerina",
    distanza: "6 km",
    descrizione: { it: "Il comune vicino, punto di riferimento per servizi e commissioni.", en: "The neighbouring town, handy for services and errands." },
  },
  {
    nome: "Punta Secca",
    distanza: { it: "4,1 km", en: "4.1 km" },
    descrizione: {
      it: "Piccolo borgo marinaro con il faro, diventato famoso come uno dei luoghi della serie televisiva Il commissario Montalbano.",
      en: "A small fishing village with a lighthouse, made famous as one of the locations of the TV series Inspector Montalbano.",
    },
  },
  {
    nome: { it: "Parco archeologico di Caucana", en: "Caucana Archaeological Park" },
    distanza: { it: "vicino a Punta Secca", en: "near Punta Secca" },
    descrizione: { it: "I resti dell'antico insediamento di Caucana, a due passi dal mare.", en: "The remains of the ancient settlement of Caucana, a stone's throw from the sea." },
  },
  {
    nome: "Donnalucata",
    distanza: "11 km",
    descrizione: { it: "Un altro borgo di pescatori sulla costa, con il suo lungomare e il porticciolo.", en: "Another fishing village on the coast, with its promenade and small harbour." },
  },
  {
    nome: { it: "Castello di Donnafugata", en: "Donnafugata Castle" },
    distanza: "14 km",
    descrizione: {
      it: "Residenza nobiliare in stile neogotico con un parco di otto ettari, scelta come set per film e serie televisive.",
      en: "A neo-Gothic noble residence with an eight-hectare park, used as a set for films and TV series.",
    },
  },
  {
    nome: { it: "Fornace Penna a Sampieri", en: "Fornace Penna at Sampieri" },
    distanza: { it: "verso Scicli", en: "towards Scicli" },
    descrizione: {
      it: "Un'antica fabbrica di laterizi affacciata sul mare, monumento di archeologia industriale e set di diverse scene televisive e cinematografiche.",
      en: "An old brick factory overlooking the sea, a monument of industrial archaeology and the set of several TV and film scenes.",
    },
  },
];

// Le città del barocco: in evidenza in una sezione a parte della pagina Territorio.
// Ragusa, Scicli e Modica sono tra le otto città tardo barocche del Val di Noto
// riconosciute patrimonio UNESCO nel 2002.
export const barocco = [
  {
    nome: "Ragusa Ibla",
    distanza: "24 km",
    descrizione: {
      it: "Il cuore antico di Ragusa, ricostruito dopo il terremoto del 1693: vicoli, scalinate e palazzi nobiliari intorno al Duomo di San Giorgio. Da vedere anche i Giardini Iblei e i ponti della città nuova.",
      en: "The old heart of Ragusa, rebuilt after the 1693 earthquake: alleys, stairways and noble palaces around the Cathedral of San Giorgio. Also worth seeing are the Giardini Iblei and the bridges of the new town.",
    },
  },
  {
    nome: "Scicli",
    distanza: "17 km",
    descrizione: {
      it: "Una piccola capitale del barocco tra tre colli: chiese, palazzi decorati e via Mormino Penna, una delle strade più belle della Sicilia. È anche tra i luoghi della serie del commissario Montalbano.",
      en: "A small Baroque capital set among three hills: churches, ornate palaces and Via Mormino Penna, one of the most beautiful streets in Sicily. It is also one of the locations of the Inspector Montalbano series.",
    },
  },
  {
    nome: "Modica",
    distanza: "27 km",
    descrizione: {
      it: "Città barocca costruita su più livelli, con il Duomo di San Giorgio in cima a una lunga scalinata. Famosa anche per il suo cioccolato.",
      en: "A Baroque town built on several levels, with the Cathedral of San Giorgio at the top of a long stairway. Also famous for its chocolate.",
    },
  },
];

// Distanze dichiarate nella scheda della struttura su Booking.com (novembre 2026).
// Sono stime del portale: le distanze reali possono variare.
export const dallaCasa = [
  { nome: { it: "Spiaggia di Caucana e Casuzze", en: "Caucana and Casuzze beach" }, distanza: { it: "1,2 km", en: "1.2 km" } },
  { nome: { it: "Spiaggia di Marina di Ragusa", en: "Marina di Ragusa beach" }, distanza: "900 m" },
  { nome: { it: "Spiaggia di Punta Secca", en: "Punta Secca beach" }, distanza: { it: "4,1 km", en: "4.1 km" } },
  { nome: { it: "Spiaggia Torre di Mezzo", en: "Torre di Mezzo beach" }, distanza: "7 km" },
  { nome: { it: "Castello di Donnafugata", en: "Donnafugata Castle" }, distanza: "14 km" },
  { nome: { it: "Aeroporto di Comiso", en: "Comiso Airport" }, distanza: "27 km" },
];

export const aPiedi = [
  { nome: "Holiday", distanza: "250 m", descrizione: { it: "Ristorante.", en: "Restaurant." } },
  { nome: "Pizzeria a Regola d'Arte", distanza: "400 m", descrizione: { it: "Pizzeria.", en: "Pizzeria." } },
  { nome: "Terrazzo Azzurro", distanza: "950 m", descrizione: { it: "Ristorante.", en: "Restaurant." } },
  { nome: { it: "Centro sportivo comunale", en: "Municipal sports centre" }, distanza: { it: "1,4 km", en: "1.4 km" }, descrizione: { it: "Impianti sportivi.", en: "Sports facilities." } },
];
