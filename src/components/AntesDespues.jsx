import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Imagen = "img";

const trabajos = [
  {
    titulo: "Canalón impermeabilizado",
    texto:
      "Limpiamos el canalón y aplicamos una capa impermeable para acabar con las filtraciones.",
    antes: "img/canalon-antes.jpeg",
    despues: "img/canalon-despues.jpeg",
  },
  {
    titulo: "Terraza impermeabilizada",
    texto:
      "Sellamos la terraza con membrana impermeable para evitar humedades en la vivienda.",
    antes: "img/terraza-antes.jpeg",
    despues: "img/terraza-despues.jpeg",
  },
  {
    titulo: "Unión de tejado sellada",
    texto:
      "Reparamos y sellamos la unión entre el tejado y la pared para frenar las goteras.",
    antes: "img/tejado-antes.jpeg",
    despues: "img/tejado-despues.jpeg",
  },
];

export default function AntesDespues() {
  const [actual, setActual] = useState(0);
  const t = trabajos[actual];

  const anterior = () =>
    setActual(actual === 0 ? trabajos.length - 1 : actual - 1);
  const siguiente = () =>
    setActual(actual === trabajos.length - 1 ? 0 : actual + 1);

  return (
    <section className="w-full px-6 md:px-16 py-20 bg-blue-950 text-white">
      <h2 className="text-4xl font-extrabold text-center">Antes y después</h2>
      <h3 className="mt-4 text-center text-2xl md:text-3xl font-bold text-orange-400">
        {t.titulo}
      </h3>
      <p className="mt-2 text-center text-blue-100 text-lg max-w-2xl mx-auto">
        {t.texto}
      </p>

      <div className="mt-10 relative">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="relative">
            <Imagen
              src={t.antes}
              alt="Antes"
              className="w-full h-64 md:h-[30rem] object-cover rounded-xl"
            />
            <span className="absolute top-4 left-4 bg-gray-800 px-4 py-1 rounded-full font-bold uppercase">
              Antes
            </span>
          </div>
          <div className="relative">
            <Imagen
              src={t.despues}
              alt="Después"
              className="w-full h-64 md:h-[30rem] object-cover rounded-xl"
            />
            <span className="absolute top-4 left-4 bg-orange-500 px-4 py-1 rounded-full font-bold uppercase">
              Después
            </span>
          </div>
        </div>

        <button
          onClick={anterior}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white text-blue-950 rounded-full p-2 shadow-lg hover:bg-orange-500 hover:text-white"
        >
          <ChevronLeft size={28} />
        </button>
        <button
          onClick={siguiente}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white text-blue-950 rounded-full p-2 shadow-lg hover:bg-orange-500 hover:text-white"
        >
          <ChevronRight size={28} />
        </button>
      </div>

      <div className="mt-6 flex justify-center gap-3">
        {trabajos.map((_, i) => (
          <button
            key={i}
            onClick={() => setActual(i)}
            className={`w-3 h-3 rounded-full ${i === actual ? "bg-orange-500" : "bg-white/40"}`}
          />
        ))}
      </div>
    </section>
  );
}
