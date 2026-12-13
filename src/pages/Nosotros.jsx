import { MapPin } from "lucide-react";
import { useState } from "react";
import PorQueElegirnos from "../components/PorQueElegirnos.jsx";
import FranjaPresupuesto from "../components/FranjaPresupuesto.jsx";
import MapaConsentimiento from "../components/MapaConsentimiento.jsx";
const zonas = ["Vigo", "Cangas", "Moaña", "Redondela", "Nigrán", "Baiona"];
//const Mapa = "ifr" + "ame";

export default function Nosotros() {
  const [lugar, setLugar] = useState("Vigo");
  return (
    <>
      <section
        className="relative w-full min-h-[calc(100vh-7rem)] px-6 md:px-16 py-16 flex items-center bg-cover bg-center text-white"
        style={{ backgroundImage: "url('img/terraza-despues.jpeg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-950/60 to-blue-950/30"></div>

        <div className="relative w-full grid gap-10 md:grid-cols-2 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-extrabold">
              Sobre TJ Multiservicio
            </h1>
            <p className="mt-4 text-xl text-blue-100">
              Transformamos, renovamos y mejoramos viviendas y espacios.
            </p>
          </div>

          <div className="bg-blue-950/50 backdrop-blur-md border border-white/20 rounded-2xl p-8 shadow-2xl">
            <h2 className="text-4xl font-extrabold">Quiénes somos</h2>
            <p className="mt-4 text-xl text-blue-50">
              En TJ Multiservicio ofrecemos soluciones integrales en reformas,
              pintura, reparación y limpieza de tejados, así como vaciados de
              pisos, casas y locales.
            </p>
            <p className="mt-4 text-xl text-blue-50">
              Nos caracteriza el compromiso, la seriedad y la atención
              personalizada. Nos adaptamos a cada cliente para ofrecer
              resultados que marcan la diferencia.
            </p>
          </div>
        </div>
      </section>

      <PorQueElegirnos />

      <section className="w-full px-6 md:px-16 py-20 bg-blue-950 text-white text-center">
        <h2 className="text-3xl font-extrabold">Nuestro compromiso</h2>
        <p className="mt-6 text-xl text-blue-100 max-w-3xl mx-auto">
          Cada espacio tiene una historia y un nuevo potencial. Desde una
          pequeña renovación hasta un vaciado completo, estamos preparados para
          ayudarte.
        </p>
      </section>

      <section className="w-full px-6 md:px-16 py-20 bg-gray-50 text-center">
        <h2 className="text-3xl font-extrabold text-blue-950">
          Dónde trabajamos
        </h2>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {zonas.map((z) => (
            <button
              key={z}
              onClick={() => setLugar(z)}
              className={`flex items-center gap-2 shadow px-5 py-3 rounded-full text-lg font-semibold cursor-pointer ${
                lugar === z
                  ? "bg-orange-500 text-white"
                  : "bg-white text-blue-950"
              }`}
            >
              <MapPin
                className={lugar === z ? "text-white" : "text-orange-500"}
                size={20}
              />{" "}
              {z}
            </button>
          ))}
        </div>
        <MapaConsentimiento
          title={`Mapa de ${lugar}`}
          src={`https://maps.google.com/maps?q=${encodeURIComponent(lugar + ", Pontevedra")}&z=13&output=embed`}
          className="mt-8 w-full h-[700px] rounded-2xl shadow"
        />

        <p className="mt-6 text-gray-600">
          Y alrededores. Si no ves tu zona, pregúntanos.
        </p>
      </section>

      <FranjaPresupuesto titulo="Hablemos de tu proyecto" />
    </>
  );
}
