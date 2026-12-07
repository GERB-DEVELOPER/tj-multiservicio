import { useParams, NavLink } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { servicios } from "../data/servicios.js";
import FranjaPresupuesto from "../components/FranjaPresupuesto.jsx";
import { contacto } from "../data/contacto.js";

const pasos = ["Visita", "Presupuesto", "Trabajo", "Limpieza final"];

export default function ServicioDetalle() {
  const { id } = useParams();
  const s = servicios.find((x) => x.id === id);

  if (!s) {
    return <p className="p-16 text-center text-xl">Servicio no encontrado.</p>;
  }

  const whatsapp = `${contacto.whatsapp}?text=${encodeURIComponent("Hola, quiero presupuesto para " + s.titulo)}`;

  return (
    <>
      <section
        className="relative w-full px-6 md:px-16 py-32 bg-gray-400 bg-cover bg-center text-white"
        style={{ backgroundImage: `url('${s.foto}')` }}
      >
        <div className="absolute inset-0 bg-blue-950/70"></div>
        <div className="relative">
          <s.icono size={48} className="text-orange-500" />
          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold">
            {s.titulo} en Vigo
          </h1>
          <p className="mt-3 text-lg text-blue-100">{s.texto}</p>
        </div>
      </section>

      <section className="w-full px-6 md:px-16 py-16 grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold text-blue-950">Qué hacemos</h2>
          <ul className="mt-6 space-y-3">
            {s.trabajos.map((t) => (
              <li key={t} className="flex items-center gap-3 text-lg">
                <CheckCircle className="text-orange-500" /> {t}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-3xl font-extrabold text-blue-950">
            Cómo trabajamos
          </h2>
          <ol className="mt-6 space-y-4">
            {pasos.map((p, i) => (
              <li key={p} className="flex items-center gap-4 text-lg">
                <span className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-950 text-white font-bold">
                  {i + 1}
                </span>
                {p}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="w-full px-6 md:px-16 py-16 bg-gray-50">
        <h2 className="text-3xl font-extrabold text-blue-950">
          Preguntas frecuentes
        </h2>
        <div className="mt-6 space-y-4">
          {s.faqs.map((f) => (
            <details key={f.p} className="bg-white rounded-lg shadow p-5">
              <summary className="font-bold text-lg cursor-pointer">
                {f.p}
              </summary>
              <p className="mt-2 text-gray-600">{f.r}</p>
            </details>
          ))}
        </div>
        <a
          href={whatsapp}
          className="mt-10 inline-block bg-green-600 hover:bg-green-700 text-white text-lg font-extrabold uppercase px-6 py-3 rounded-lg shadow-lg"
        >
          Pedir presupuesto por WhatsApp
        </a>
      </section>

      <FranjaPresupuesto titulo={`¿Necesitas ${s.titulo.toLowerCase()}?`} />
    </>
  );
}
