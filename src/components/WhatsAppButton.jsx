import { FaWhatsapp } from "react-icons/fa";
import { RECAPITI } from "../data/sito";

function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${RECAPITI.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contattaci su WhatsApp"
      className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] shadow-lg transition-transform hover:scale-105"
    >
      <FaWhatsapp size={32} color="#ffffff" aria-hidden="true" />
    </a>
  );
}

export default WhatsAppButton;
