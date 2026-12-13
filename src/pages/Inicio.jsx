import { NavLink } from "react-router-dom";
import { MapPin, ClipboardCheck, ShieldCheck, Zap } from "lucide-react";
import ServiciosResumen from "../components/ServiciosResumen.jsx";
import AntesDespues from "../components/AntesDespues.jsx";
import PorQueElegirnos from "../components/PorQueElegirnos.jsx";
import FranjaPresupuesto from "../components/FranjaPresupuesto.jsx";
import { contacto } from "../data/contacto.js";
export default function Inicio() {
  return (
    <>
      <section
        className="relative min-h-[calc(94vh-7rem)] flex items-start md:items-center bg-cover bg-[center_25%]"
        style={{ backgroundImage: "url('img/portada.jpeg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-950/50 to-transparent"></div>

        <div className="relative w-full px-6 md:px-16 text-white pt-6 pb-10 md:py-0 md:-mt-70">
          <div className="max-w-2xl bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 md:p-10 shadow-2xl">
            <h1 className="text-2xl md:text-6xl font-extrabold">
              Damos nueva vida a tus espacios
            </h1>
            <p className="mt-4 text-base md:text-xl text-white/90">
              Reformas, pintura, tejados, impermeabilización y vaciados.
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-3 text-sm md:text-base font-semibold">
              <li className="flex items-center gap-2">
                <ClipboardCheck
                  size={20}
                  className="text-orange-400 shrink-0"
                />
                Presupuesto sin compromiso
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck size={20} className="text-orange-400 shrink-0" />
                Trabajos garantizados
              </li>
              <li className="flex items-center gap-2">
                <Zap size={20} className="text-orange-400 shrink-0" />
                Respuesta rápida por WhatsApp
              </li>
            </ul>

            <p className="mt-4 flex items-center gap-2 text-sm text-white/70">
              <MapPin size={16} /> Vigo, Cangas y alrededores
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <NavLink
                to="/contacto"
                className="text-center bg-orange-500 hover:bg-orange-600 text-lg font-extrabold uppercase px-6 py-3 rounded-lg transition"
              >
                Pide presupuesto
              </NavLink>
              <a
                href={contacto.whatsapp}
                className="text-center border bg-green-600 hover:bg-green-700 text-lg font-extrabold uppercase px-6 py-3 rounded-lg transition"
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
