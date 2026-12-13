import { NavLink } from "react-router-dom";

export default function FranjaPresupuesto({
  titulo = "Solicita tu presupuesto sin compromiso",
}) {
  return (
    <section className="w-full px-6 md:px-16 py-16 bg-orange-500 text-white">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center md:text-left">
          {titulo}
        </h2>
        <NavLink
          to="/contacto"
          className="bg-blue-950 hover:bg-blue-900 text-lg font-extrabold uppercase tracking-wide px-8 py-4 rounded-lg shadow-lg hover:scale-105 transition whitespace-nowrap"
        >
          Solicita tu presupuesto
        </NavLink>
      </div>
    </section>
  );
}
