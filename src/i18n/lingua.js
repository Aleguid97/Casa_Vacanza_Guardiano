// Gestione delle lingue del sito.
//
// La lingua si legge dall'indirizzo: le pagine in inglese hanno /en davanti
// (/territorio in italiano, /en/territorio in inglese). Gli indirizzi sono gli stessi
// nelle due lingue, così la bandierina porta sempre alla stessa pagina nell'altra lingua.
//
// I testi tradotti si scrivono come oggetti { it: "...", en: "..." }. La funzione traduci
// sceglie la lingua giusta anche dentro liste e oggetti annidati; i testi uguali nelle due
// lingue (nomi propri, numeri) possono restare semplici stringhe.

export const LINGUE = ["it", "en"];
export const LINGUA_PREDEFINITA = "it";
const PREFISSO_EN = "/en";

export const NOMI_LINGUA = {
  it: { sigla: "IT", nome: "Italiano", locale: "it_IT", formato: "it-IT" },
  en: { sigla: "EN", nome: "English", locale: "en_GB", formato: "en-GB" },
};

// "en" se l'indirizzo comincia con /en, altrimenti "it"
export function linguaDaPercorso(percorso) {
  return percorso === PREFISSO_EN || percorso.startsWith(`${PREFISSO_EN}/`) ? "en" : "it";
}

// Toglie /en dall'indirizzo: /en/territorio -> /territorio, /en -> /
export function percorsoBase(percorso) {
  if (linguaDaPercorso(percorso) !== "en") return percorso || "/";
  const resto = percorso.slice(PREFISSO_EN.length);
  return resto === "" ? "/" : resto;
}

// Indirizzo di una pagina nella lingua scelta: ("en", "/territorio") -> /en/territorio
export function percorsoIn(lingua, base) {
  if (lingua !== "en") return base;
  return base === "/" ? PREFISSO_EN : `${PREFISSO_EN}${base}`;
}

const eTraduzione = (valore) =>
  valore !== null &&
  typeof valore === "object" &&
  !Array.isArray(valore) &&
  Object.keys(valore).length > 0 &&
  Object.keys(valore).every((chiave) => LINGUE.includes(chiave));

// Sceglie la lingua in un testo, una lista o un oggetto con testi tradotti dentro
export function traduci(valore, lingua) {
  if (eTraduzione(valore)) return valore[lingua] ?? valore[LINGUA_PREDEFINITA];
  if (Array.isArray(valore)) return valore.map((voce) => traduci(voce, lingua));
  if (valore !== null && typeof valore === "object") {
    return Object.fromEntries(Object.entries(valore).map(([chiave, voce]) => [chiave, traduci(voce, lingua)]));
  }
  return valore;
}
