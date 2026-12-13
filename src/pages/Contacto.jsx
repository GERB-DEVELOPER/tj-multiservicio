import { Phone, Mail, MessageCircle, MapPin, Clock } from "lucide-react";
import { servicios } from "../data/servicios.js";
import { contacto } from "../data/contacto.js";
import MapaConsentimiento from "../components/MapaConsentimiento.jsx";
const Formulario = "form";
const Campo = "input";
const Lista = "select";
const TextoLargo = "textarea";
//const Mapa = "ifr" + "ame";

//const destino = "https://formspree.io/f/TU_CODIGO";
const estilo =
  "w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500";
const tarjetas = [
  {
    icono: MessageCircle,
    titulo: "WhatsApp",
    dato: contacto.telefono,
    enlace: contacto.whatsapp,
    color: "bg-green-600",
  },
  {
    icono: Phone,
    titulo: "Teléfono",
    dato: contacto.telefono,
    enlace: contacto.telefonoLink,
    color: "bg-blue-950",
  },
  {
    icono: Mail,
    titulo: "Correo",
    dato: contacto.correo,
    enlace: contacto.correoLink,
    color: "bg-orange-500",
  },
];

export default function Contacto() {
  return (
    <>
      <section className="w-full px-6 md:px-16 py-20 bg-blue-950 text-white text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold">
          Pide tu presupuesto sin compromiso
        </h1>
        <p className="mt-4 text-lg text-blue-200">
          Cuéntanos qué necesitas y te respondemos lo antes posible.
        </p>
      </section>

      <section className="w-full px-6 md:px-16 py-16 bg-gray-50">
        <div className="grid gap-6 md:grid-cols-3">
          {tarjetas.map((t) => (
            <a
              key={t.titulo}
              href={t.enlace}
              className="bg-white rounded-xl shadow-md p-6 flex items-center gap-4 hover:shadow-xl hover:-translate-y-1 transition"
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center text-white ${t.color}`}
              >
                {t.titulo === "WhatsApp" ? (
                  <span className="relative flex items-center justify-center">
                    <MessageCircle size={28} />
                    <Phone size={12} className="absolute fill-white" />
                  </span>
                ) : (
                  <t.icono size={28} />
                )}
              </div>
              <div>
                <p className="font-bold text-blue-950 text-lg">{t.titulo}</p>
                <p className="text-gray-600">{t.dato}</p>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-3">
          <Formulario
            onSubmit={(e) => {
              e.preventDefault();
              const d = new FormData(e.target);
              const texto = `Hola, soy ${d.get("nombre")}. Teléfono: ${d.get("telefono")}. Servicio: ${d.get("servicio")}. Mensaje: ${d.get("mensaje")}`;
              window.open(
                contacto.whatsapp + "?text=" + encodeURIComponent(texto),
                "_blank",
              );
            }}
            className="lg:col-span-2 bg-white rounded-xl shadow-md p-8 space-y-5"
          >
            <h2 className="text-2xl font-extrabold text-blue-950">
              Envíanos un mensaje
            </h2>

            <Campo
              name="nombre"
              required
              placeholder="Tu nombre"
              className={estilo}
            />
            <Campo
              name="telefono"
              type="tel"
              required
              placeholder="Tu teléfono"
              className={estilo}
            />

            <Lista name="servicio" required className={estilo}>
              <option value="">¿Qué servicio necesitas?</option>
              {servicios.map((s) => (
                <option key={s.id} value={s.titulo}>
                  {s.titulo}
                </option>
              ))}
            </Lista>

            <TextoLargo
              name="mensaje"
              rows="5"
              placeholder="Cuéntanos tu proyecto"
              className={estilo}
            />

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white text-lg font-extrabold uppercase tracking-wide py-4 rounded-lg shadow-lg transition"
            >
              Enviar mensaje
            </button>
          </Formulario>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-md p-6">
              <p className="flex items-center gap-2 font-bold text-blue-950 text-lg">
                <MapPin className="text-orange-500" /> Zona de trabajo
              </p>
              <p className="mt-2 text-gray-600">Vigo, Cangas y alrededores</p>
              <MapaConsentimiento
                title="Zona de trabajo"
                src="https://maps.google.com/maps?q=Cangas,%20Pontevedra&t=k&z=11&output=embed"
                className="mt-4 w-full h-120 rounded-lg border-0"
              />
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
              <p className="flex items-center gap-2 font-bold text-blue-950 text-lg">
                <Clock className="text-orange-500" /> Horario
              </p>
              <p className="mt-2 text-gray-600">
                Lunes a viernes: 8:00 a 18:00
              </p>
              <p className="text-gray-600">Sábados: 9:00 a 14:00</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
