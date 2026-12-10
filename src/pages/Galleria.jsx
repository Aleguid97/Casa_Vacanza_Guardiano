import Sezione from "../components/Sezione";
import Galleria from "../components/Galleria";
import BandaCta from "../components/BandaCta";
import { foto } from "../data/galleria";
import { useLingua } from "../i18n/useLingua";

function GalleriaPagina() {
  const { t } = useLingua();

  return (
    <>
      <Sezione
        titolo={t({ it: "Galleria", en: "Gallery" })}
        sottotitolo={t({ it: "Clicca su una foto per ingrandirla.", en: "Click on a photo to enlarge it." })}
      >
        <Galleria foto={t(foto)} />
      </Sezione>

      <BandaCta
        titolo={t({ it: "Ti piace quello che vedi?", en: "Like what you see?" })}
        testo={t({
          it: "Controlla le date disponibili scrivendoci: ti rispondiamo il prima possibile.",
          en: "Write to us to check available dates: we'll reply as soon as possible.",
        })}
      />
    </>
  );
}

export default GalleriaPagina;
