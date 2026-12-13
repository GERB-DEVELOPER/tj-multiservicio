import { useState } from "react";
import { MapPin } from "lucide-react";

const Mapa = "ifr" + "ame";

export default function MapaConsentimiento({ src, className = "", title = "Mapa" }) {
  const [ver, setVer] = useState(false);

  if (ver) {
    return (
      <Mapa
        title={title}
        src={src}
        className={className}
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    );
  }

  return (
    <div className={`${className} bg-blue-900 overflow-hidden`}>
      <div className="w-full h-full flex flex-col items-center justify-center gap-4 p-6 text-center text-white">
        <MapPin size={40} className="text-orange-400" />
        <p className="text-sm text-blue-100 max-w-xs">
          Al cargar el mapa, Google puede instalar cookies.
        </p>
        <button
          type="button"
          onClick={() => setVer(true)}
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold uppercase px-5 py-2 rounded-lg transition"
        >
          Ver mapa
        </button>
      </div>
    </div>
  );
}