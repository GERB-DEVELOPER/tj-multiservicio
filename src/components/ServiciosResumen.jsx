import { NavLink } from "react-router-dom";
import { servicios } from "../data/servicios.js";

export default function ServiciosResumen() {
  return (
    <section className="w-full px-6 md:px-16 py-20 bg-gray-50">
      <h2 className="text-4xl font-extrabold text-blue-950 text-center">
        Nuestros servicios
      </h2>
      <p className="mt-3 text-center text-gray-600 text-lg">
        Todo lo que tu hogar necesita, en una sola empresa.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {servicios.map((s) => (
          <NavLink
            key={s.id}
            to={`/servicios/${s.id}`}
            className="group bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl hover:-translate-y-1 transition"
          >
            <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-full bg-orange-100 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition">
              <s.icono size={32} />
            </div>
            <h3 className="mt-4 text-xl font-bold text-blue-950">{s.titulo}</h3>
            <p className="mt-2 text-gray-600">{s.texto}</p>
          </NavLink>
        ))}
      </div>
    </section>
  );
}
