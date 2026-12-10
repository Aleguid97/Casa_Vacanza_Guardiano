import { useCallback } from "react";
import { useLocation } from "react-router-dom";
import { linguaDaPercorso, percorsoBase, percorsoIn, traduci } from "./lingua";

// Da usare nei componenti:
//   const { lingua, t, p } = useLingua();
//   t({ it: "Ciao", en: "Hello" })  -> il testo nella lingua della pagina
//   t(datiConTraduzioni)            -> gli stessi dati, con i testi già nella lingua giusta
//   p("/territorio")                -> "/territorio" oppure "/en/territorio"
export function useLingua() {
  const { pathname } = useLocation();
  const lingua = linguaDaPercorso(pathname);
  const base = percorsoBase(pathname);

  const t = useCallback((valore) => traduci(valore, lingua), [lingua]);
  const p = useCallback((indirizzo) => percorsoIn(lingua, indirizzo), [lingua]);

  return { lingua, base, t, p };
}
