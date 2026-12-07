import { NavLink } from "react-router-dom";
import { MapPin } from "lucide-react";
import ServiciosResumen from "../components/ServiciosResumen.jsx";
import AntesDespues from "../components/AntesDespues.jsx";
import PorQueElegirnos from "../components/PorQueElegirnos.jsx";
import FranjaPresupuesto from "../components/FranjaPresupuesto.jsx";
import { contacto } from "../data/contacto.js";
export default function Inicio() {
  return (
    <>
      <section
        className="relative min-h-[calc(94vh-7rem)] flex items-center bg-cover bg-[center_25%]"
        style={{ backgroundImage: "url('/img/portada.jpeg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-950/50 to-transparent"></div>

        <div className="relative w-full px-6 md:px-16 text-white -mt-110">
          <div className="max-w-2xl bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 md:p-10 shadow-2xl">
            <h1 className="text-4xl md:text-6xl font-extrabold">
              Damos nueva vida a tus espacios
            </h1>
            <p className="mt-4 flex items-center gap-2 text-lg">
              <MapPin size={20} /> Vigo, Cangas y alrededores
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <NavLink
                to="/contacto"
                className="bg-orange-500 hover:bg-orange-600 text-lg font-extrabold uppercase px-6 py-3 rounded-lg transition"
              >
                Pide presupuesto
              </NavLink>
              <a
                href={contacto.whatsapp}
                className="bg-green-600 hover:bg-green-700 text-lg font-extrabold uppercase px-6 py-3 rounded-lg transition"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
      <ServiciosResumen />
      <AntesDespues />
      <PorQueElegirnos />
      <FranjaPresupuesto />
    </>
  );
}
