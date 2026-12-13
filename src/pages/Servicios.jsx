import { NavLink } from "react-router-dom";
import { ArrowRight, ClipboardCheck } from "lucide-react";
import { servicios } from "../data/servicios.js";
import FranjaPresupuesto from "../components/FranjaPresupuesto.jsx";

export default function Servicios() {
  return (
    <>
      <section className="w-full px-6 md:px-16 py-20 bg-blue-950 text-white text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold">
          Nuestros servicios
        </h1>
        <p className="mt-4 text-lg text-blue-200">
          Soluciones completas para tu hogar en Vigo, Cangas y alrededores.
        </p>
      </section>

      <section className="w-full px-6 md:px-16 py-20 bg-gray-50">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {servicios.map((s) => (
            <NavLink
              key={s.id}
              to={`/servicios/${s.id}`}
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <div
                className="h-64 md:h-80 lg:h-[32rem] bg-gray-300 bg-cover bg-center group-hover:scale-105 transition duration-500"
                style={{
                  backgroundImage: `url('${s.foto}')`,
                  backgroundPosition: s.posicion || "center",
                }}
              ></div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-orange-500">
                  <s.icono size={28} />
                  <h2 className="text-2xl font-bold text-blue-950">
                    {s.titulo}
                  </h2>
                </div>
                <p className="mt-3 text-gray-600">{s.texto}</p>
                <span className="mt-4 inline-flex items-center gap-2 font-bold text-orange-500 uppercase">
                  Ver más <ArrowRight size={18} />
                </span>
              </div>
            </NavLink>
          ))}

          <NavLink
            to="/contacto"
            className="group flex flex-col justify-center items-center text-center gap-4 p-10 rounded-xl shadow-md bg-orange-500 text-white hover:bg-orange-600 hover:shadow-xl transition min-h-64"
          >
            <ClipboardCheck size={56} />
            <h2 className="text-3xl font-extrabold">
              ¿Necesitas otro trabajo?
            </h2>
            <p className="text-lg text-white/90 max-w-sm">
              Cuéntanos lo que necesitas y te damos un presupuesto sin
              compromiso.
            </p>
            <span className="mt-2 inline-flex items-center gap-2 bg-white text-orange-600 font-extrabold uppercase px-6 py-3 rounded-lg group-hover:gap-4 transition-all">
              Pide presupuesto <ArrowRight size={18} />
            </span>
          </NavLink>
        </div>
      </section>

      <FranjaPresupuesto titulo="¿Necesitas alguno de estos servicios?" />
    </>
  );
}
