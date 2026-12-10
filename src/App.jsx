import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import GestoreTema from "./components/GestoreTema";
import MetaPagina from "./components/MetaPagina";
import SelettoreTema from "./components/SelettoreTema";
import { MOSTRA_SELETTORE_TEMA } from "./data/sito";
import { percorsoIn } from "./i18n/lingua";
import Home from "./pages/Home";
import LaCasa from "./pages/LaCasa";
import GalleriaPagina from "./pages/Galleria";
import Territorio from "./pages/Territorio";
import ComePrenotare from "./pages/ComePrenotare";
import FaqPagina from "./pages/Faq";
import RichiediDisponibilita from "./pages/RichiediDisponibilita";
import NonTrovata from "./pages/NonTrovata";

function ScrollInCima() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Ogni pagina esiste in italiano (es. /territorio) e in inglese (es. /en/territorio)
const PAGINE = [
  { percorso: "/", Pagina: Home },
  { percorso: "/la-casa", Pagina: LaCasa },
  { percorso: "/galleria", Pagina: GalleriaPagina },
  { percorso: "/territorio", Pagina: Territorio },
  { percorso: "/come-prenotare", Pagina: ComePrenotare },
  { percorso: "/faq", Pagina: FaqPagina },
  { percorso: "/richiedi-disponibilita", Pagina: RichiediDisponibilita },
];

function App() {
  return (
    <>
      <GestoreTema />
      <ScrollInCima />
      <MetaPagina />
      <Navbar />
      <main>
        <Routes>
          {PAGINE.flatMap(({ percorso, Pagina }) =>
            ["it", "en"].map((lingua) => (
              <Route key={`${lingua}${percorso}`} path={percorsoIn(lingua, percorso)} element={<Pagina />} />
            )),
          )}
          <Route path="*" element={<NonTrovata />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
      {MOSTRA_SELETTORE_TEMA && <SelettoreTema />}
    </>
  );
}

export default App;
