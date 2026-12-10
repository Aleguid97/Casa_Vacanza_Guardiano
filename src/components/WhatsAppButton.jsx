import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { RECAPITI } from "../data/sito";
import { useLingua } from "../i18n/useLingua";

// Pulsanti fissi in basso a destra: Instagram sopra, WhatsApp sotto.
// Stanno a bottom-20 per non finire sotto il badge "Powered by Netlify".
function WhatsAppButton() {
  const { t } = useLingua();

  return (
    <div className="fixed right-5 bottom-20 z-30 flex flex-col items-center gap-3">
      <a
        href={RECAPITI.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t({ it: "Seguici su Instagram", en: "Follow us on Instagram" })}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-linear-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] shadow-lg transition-transform hover:scale-105"
      >
        <FaInstagram size={30} color="#ffffff" aria-hidden="true" />
      </a>
      <a
        href={`https://wa.me/${RECAPITI.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t({ it: "Contattaci su WhatsApp", en: "Message us on WhatsApp" })}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] shadow-lg transition-transform hover:scale-105"
      >
        <FaWhatsapp size={32} color="#ffffff" aria-hidden="true" />
      </a>
    </div>
  );
}

export default WhatsAppButton;
