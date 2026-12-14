import { useState } from "react";
import { MapPin, PlayCircle } from "lucide-react";
import { trabajos } from "../data/trabajos.js";
import { servicios } from "../data/servicios.js";
import FranjaPresupuesto from "../components/FranjaPresupuesto.jsx";

const Imagen = "img";
const Clip = "vid" + "eo";
const videos = [
  {
    archivo: "video1.mp4",
    titulo: "Limpieza de fachada",
    texto: "Limpieza a presión de muro exterior antes de impermeabilizar.",
  },
  {
    archivo: "video2.mp4",
    titulo: "Tratamiento de pared",
    texto: "Preparación y limpieza de pared con hidrolimpiadora.",
  },
  {
    archivo: "video3.mp4",
    titulo: "Tejado terminado",

    texto: "Resultado final del tejado con tejas limpias y revisadas.",
  },
  {
    archivo: "video4.mp4",
    titulo: "Limpieza de tejado",
    texto: "Eliminación de musgo y suciedad acumulada en las tejas.",
  },
  {
    archivo: "video5.mp4",
    titulo: "Revisión de tejado",
    texto: "Revisión completa del tejado y sus canalones.",
  },
  {
    archivo: "video6.mp4",
    titulo: "Cambio de tejas",
    texto: "Sustitución de tejas rotas para evitar goteras.",
  },
];

export default function Trabajos() {
  const [filtro, setFiltro] = useState("todos");

  const visibles =
    filtro === "todos"
      ? trabajos
      : trabajos.filter((t) => t.servicio === filtro);

  const botones = [{ id: "todos", titulo: "Todos" }, ...servicios];

  return (
    <>
      <section className="w-full px-6 md:px-16 py-20 bg-blue-950 text-white text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold">
          Nuestros trabajos
        </h1>
        <p className="mt-4 text-lg text-blue-200">
          Resultados reales en Vigo, Cangas y alrededores.
        </p>
      </section>

      <section className="w-full px-6 md:px-16 py-16 bg-gray-50">
        <div className="flex flex-wrap justify-center gap-3">
          {botones.map((b) => (
            <button
              key={b.id}
              onClick={() => setFiltro(b.id)}
              className={`px-5 py-2 rounded-full font-bold transition ${
                filtro === b.id
                  ? "bg-orange-500 text-white"
                  : "bg-white text-blue-950 shadow hover:bg-orange-100"
              }`}
            >
              {b.titulo}
            </button>
          ))}
        </div>

        {visibles.length === 0 && (
          <p className="mt-12 text-center text-gray-500 text-lg">
            Pronto añadiremos trabajos de este servicio.
          </p>
        )}

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {visibles.map((t) => (
            <div
              key={t.titulo}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              <div className="grid grid-cols-2">
                <div className="relative">
                  <Imagen
                    src={t.antes}
                    alt="Antes"
                    className="w-full h-64 md:h-96 lg:h-[32rem] object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-gray-800 text-white text-sm px-3 py-1 rounded-full font-bold uppercase">
                    Antes
                  </span>
                </div>
                <div className="relative">
                  <Imagen
                    src={t.despues}
                    alt="Después"
                    className="w-full h-64 md:h-96 lg:h-[32rem] object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-orange-500 text-white text-sm px-3 py-1 rounded-full font-bold uppercase">
                    Después
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-blue-950">{t.titulo}</h3>
                <p className="mt-1 flex items-center gap-1 text-gray-500">
                  <MapPin size={16} /> {t.lugar}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="w-full px-6 md:px-16 py-16 bg-white">
        <h2 className="text-3xl font-extrabold text-blue-950 text-center">
          Videos
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {videos.map((v) => (
            <div
              key={v.archivo}
              className="bg-gray-50 rounded-xl shadow-md overflow-hidden"
            >
              <Clip
                muted
                playsInline
                controls
                preload="metadata"
                onEnded={(e) => (e.target.currentTime = 0)}
                src={`videos/${v.archivo}`}
                className="w-full h-96 bg-black object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-bold text-blue-950">{v.titulo}</h3>
                <p className="mt-1 text-gray-600">{v.texto}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FranjaPresupuesto titulo="¿Quieres un resultado así en tu casa?" />
    </>
  );
}
