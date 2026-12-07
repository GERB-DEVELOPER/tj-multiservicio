import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const enlaces = [
  { ruta: "/", texto: "Inicio" },
  { ruta: "/servicios", texto: "Servicios" },
  { ruta: "/trabajos", texto: "Trabajos" },
  { ruta: "/nosotros", texto: "Nosotros" },
  { ruta: "/contacto", texto: "Contacto" },
];
const Imagen = "img";

export default function Header() {
  const [abierto, setAbierto] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="w-full px-6 md:px-16 py-3 flex items-center justify-between">
        <NavLink to="/" onClick={() => setAbierto(false)}>
          <Imagen
            src="/img/logo.png"
            alt="TJ Multiservicio"
            className="h-20 md:h-35 w-auto"
          />
        </NavLink>

        <nav className="hidden md:flex gap-16">
          {enlaces.map((e) => (
            <NavLink
              key={e.ruta}
              to={e.ruta}
              className={({ isActive }) =>
                isActive
                  ? "text-2xl text-orange-500 font-bold"
                  : "text-2xl text-blue-950 font-semibold hover:text-orange-500"
              }
            >
              {e.texto}
            </NavLink>
          ))}
        </nav>

        <NavLink
          to="/contacto"
          className="hidden md:block bg-orange-500 hover:bg-orange-600 text-white text-base font-extrabold uppercase tracking-wide px-6 py-3 rounded-lg shadow-lg hover:scale-105 transition"
        >
          PIDE PRESUPUESTO
        </NavLink>

        <button
          className="md:hidden text-blue-950"
          onClick={() => setAbierto(!abierto)}
        >
          {abierto ? <X size={34} /> : <Menu size={34} />}
        </button>
      </div>

      {abierto && (
        <nav className="md:hidden flex flex-col gap-4 px-6 pb-6">
          {enlaces.map((e) => (
            <NavLink
              key={e.ruta}
              to={e.ruta}
              onClick={() => setAbierto(false)}
              className={({ isActive }) =>
                isActive
                  ? "text-xl text-orange-500 font-bold"
                  : "text-xl text-blue-950 font-semibold"
              }
            >
              {e.texto}
            </NavLink>
          ))}
          <NavLink
            to="/contacto"
            onClick={() => setAbierto(false)}
            className="bg-orange-500 text-white text-center font-extrabold uppercase px-6 py-3 rounded-lg"
          >
            PIDE PRESUPUESTO
          </NavLink>
        </nav>
      )}
    </header>
  );
}
