import { NavLink } from "react-router-dom";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { FaInstagram, FaTiktok, FaFacebook } from "react-icons/fa";
import { contacto } from "../data/contacto.js";
import { servicios } from "../data/servicios.js";
import MapaConsentimiento from "./MapaConsentimiento.jsx";
const Imagen = "img";
//const Mapa = "ifr" + "ame";
const red = "flex items-center gap-3 text-lg hover:text-orange-400 transition";
const circulo =
  "w-11 h-11 rounded-full bg-white/10 flex items-center justify-center";

export default function Footer() {
  return (
    <footer className="bg-blue-950 text-white">
      <div className="w-full px-6 md:px-16 py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        {/* 1. Logo y redes */}
        <div className="flex flex-col justify-between gap-8">
          <div>
            <div className="bg-white rounded-2xl p-4 inline-block">
              <Imagen
                src="img/logo.png"
                alt="TJ Multiservicio"
                className="h-32 w-auto"
              />
            </div>
            <p className="mt-4 text-blue-200 text-lg">
              Damos nueva vida a tus espacios.
            </p>
            <p className="mt-2 text-orange-400 font-semibold text-lg">
              Presupuestos sin compromiso
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-orange-400 mb-4">Síguenos</h3>
            <div className="flex flex-col gap-3">
              <a
                href={contacto.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={red}
              >
                <span className={circulo}>
                  <FaInstagram size={22} />
                </span>{" "}
                Instagram
              </a>
              <a
                href={contacto.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className={red}
              >
                <span className={circulo}>
                  <FaTiktok size={22} />
                </span>{" "}
                TikTok
              </a>
              <a
                href={contacto.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className={red}
              >
                <span className={circulo}>
                  <FaFacebook size={22} />
                </span>{" "}
                Facebook
              </a>
            </div>
          </div>
        </div>

        {/* 2. Contacto y servicios */}
        <div className="flex flex-col justify-between gap-8">
          <div>
            <h3 className="text-xl font-bold text-orange-400 mb-4">Contacto</h3>
            <ul className="space-y-3 text-lg">
              <li className="flex items-center gap-3">
                <Phone size={20} /> {contacto.telefono}
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} /> {contacto.correo}
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={20} /> {contacto.zona}
              </li>
              <li className="flex items-start gap-3">
                <Clock size={20} className="mt-1" />
                <span>
                  Lun a vie: 8:00 a 18:00
                  <br />
                  Sáb: 9:00 a 14:00
                </span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold text-orange-400 mb-4">
              Servicios
            </h3>
            <ul className="space-y-2 text-lg">
              {servicios.map((s) => (
                <li key={s.id}>
                  <NavLink
                    to={`/servicios/${s.id}`}
                    className="hover:text-orange-400 transition"
                  >
                    {s.titulo}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* 3. Mapa */}
        <div className="col-span-full lg:col-span-2 w-full">
          <h3 className="text-xl font-bold text-orange-400 mb-4">
            Dónde trabajamos
          </h3>
          <MapaConsentimiento
            title="Mapa Cangas"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56329.56885230765!2d-8.719627356537744!3d42.28347976457508!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd2f6102c998cc65%3A0x599f363c2ec4e542!2sCangas%2C%20Pontevedra%2C%20Espa%C3%B1a!5e1!3m2!1ses!2spe!4v1797114739942!5m2!1ses!2spe"
            className="block w-full h-72 lg:h-120 rounded-xl border-0"
          />
        </div>
      </div>
      <div className="border-t-2 border-orange-500">
        <div className="w-full px-6 md:px-16 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-blue-200 text-sm">
          <p>© 2026 TJ Multiservicio. Todos los derechos reservados.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <NavLink
              to="/aviso-legal"
              className="hover:text-orange-400 transition"
            >
              Aviso legal
            </NavLink>
            <NavLink
              to="/privacidad"
              className="hover:text-orange-400 transition"
            >
              Privacidad
            </NavLink>
            <NavLink to="/cookies" className="hover:text-orange-400 transition">
              Cookies
            </NavLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
