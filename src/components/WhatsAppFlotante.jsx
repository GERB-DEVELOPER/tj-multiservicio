import { MessageCircle, Phone } from "lucide-react";
import { contacto } from "../data/contacto.js";
export default function WhatsAppFlotante() {
  return (
    <a
      href={`${contacto.whatsapp}?text=Hola,%20quiero%20pedir%20un%20presupuesto`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center shadow-2xl hover:scale-110 transition animate-bounce"
    >
      <span className="relative flex items-center justify-center">
        <MessageCircle size={38} />
        <Phone size={16} className="absolute fill-white" />
      </span>
    </a>
  );
}
