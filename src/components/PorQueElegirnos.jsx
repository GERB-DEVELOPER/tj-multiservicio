import {
  HeartHandshake,
  ShieldCheck,
  LayoutGrid,
  Sparkles,
  Settings2,
  FileText,
} from "lucide-react";

const razones = [
  {
    icono: HeartHandshake,
    titulo: "Atención cercana",
    texto: "Trato personalizado con cada cliente.",
  },
  {
    icono: ShieldCheck,
    titulo: "Compromiso total",
    texto: "Cuidamos cada proyecto como si fuera nuestro.",
  },
  {
    icono: LayoutGrid,
    titulo: "Todo en uno",
    texto: "Diferentes servicios en una misma empresa.",
  },
  {
    icono: Sparkles,
    titulo: "Limpieza y detalle",
    texto: "Dejamos todo limpio y bien terminado.",
  },
  {
    icono: Settings2,
    titulo: "Soluciones a medida",
    texto: "Nos adaptamos a lo que necesitas.",
  },
  {
    icono: FileText,
    titulo: "Presupuesto gratis",
    texto: "Sin compromiso y sin sorpresas.",
  },
];

export default function PorQueElegirnos() {
  return (
    <section className="w-full px-6 md:px-16 py-20 bg-white">
      <h2 className="text-4xl font-extrabold text-blue-950 text-center">
        ¿Por qué elegirnos?
      </h2>
      <p className="mt-3 text-center text-gray-600 text-lg">
        Trabajamos con seriedad para que tú solo disfrutes del resultado.
      </p>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {razones.map((r) => (
          <div key={r.titulo} className="flex gap-4 items-start">
            <div className="shrink-0 w-14 h-14 flex items-center justify-center rounded-xl bg-orange-500 text-white">
              <r.icono size={28} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-blue-950">{r.titulo}</h3>
              <p className="mt-1 text-gray-600">{r.texto}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
