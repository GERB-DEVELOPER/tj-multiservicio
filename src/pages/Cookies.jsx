import { legal } from "../data/legal";

export default function Cookies() {
  return (
    <section className="w-full px-6 md:px-16 py-14 text-gray-800">
      <h1 className="text-4xl font-bold text-blue-950 mb-8">
        Política de cookies
      </h1>

      <h2 className="text-2xl font-bold text-blue-950 mt-8 mb-3">
        1. Qué son las cookies
      </h2>
      <p>
        Son pequeños archivos que algunas webs guardan en tu navegador para
        recordar información sobre tu visita.
      </p>

      <h2 className="text-2xl font-bold text-blue-950 mt-8 mb-3">
        2. Cookies de esta web
      </h2>
      <p>
        Esta web <strong>no usa cookies propias</strong>, ni de análisis ni de
        publicidad.
      </p>

      <h2 className="text-2xl font-bold text-blue-950 mt-8 mb-3">
        3. Cookies de terceros: Google Maps
      </h2>
      <p>
        Los mapas de esta web son de Google Maps. Para proteger tu privacidad,{" "}
        <strong>el mapa no se carga hasta que pulsas "Ver mapa"</strong>. Al
        pulsarlo, aceptas que Google pueda instalar sus propias cookies, según
        su política de privacidad (policies.google.com/privacy).
      </p>

      <h2 className="text-2xl font-bold text-blue-950 mt-8 mb-3">
        4. Cómo borrar o bloquear cookies
      </h2>
      <p>
        Puedes borrar o bloquear las cookies desde la configuración de tu
        navegador (Chrome, Firefox, Safari, Edge…).
      </p>

      <h2 className="text-2xl font-bold text-blue-950 mt-8 mb-3">
        5. Contacto
      </h2>
      <p>Si tienes dudas sobre esta política, escribe a {legal.email}.</p>
    </section>
  );
}
