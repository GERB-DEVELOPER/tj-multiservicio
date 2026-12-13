import { legal } from "../data/legal";

export default function Privacidad() {
  return (
    <section className="w-full px-6 md:px-16 py-14 text-gray-800">
      <h1 className="text-4xl font-bold text-blue-950 mb-8">
        Política de privacidad
      </h1>

      <h2 className="text-2xl font-bold text-blue-950 mt-8 mb-3">
        1. Responsable del tratamiento
      </h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>
          <strong>Responsable:</strong> {legal.titular} ({legal.nombreComercial}
          )
        </li>
        <li>
          <strong>NIF:</strong> {legal.nif}
        </li>
        <li>
          <strong>Domicilio:</strong> {legal.direccion}
        </li>
        <li>
          <strong>Email:</strong> {legal.email}
        </li>
      </ul>

      <h2 className="text-2xl font-bold text-blue-950 mt-8 mb-3">
        2. Qué datos recogemos
      </h2>
      <p>
        Solo los que nos das tú a través del formulario de contacto, WhatsApp,
        teléfono o email: nombre, teléfono, servicio que te interesa, el mensaje
        y, si las envías, fotos del trabajo.
      </p>

      <h2 className="text-2xl font-bold text-blue-950 mt-8 mb-3">
        3. Para qué los usamos
      </h2>
      <p>
        Para responder a tu consulta, preparar tu presupuesto y, si lo aceptas,
        realizar el trabajo. No enviamos publicidad ni tomamos decisiones
        automatizadas con tus datos.
      </p>

      <h2 className="text-2xl font-bold text-blue-950 mt-8 mb-3">
        4. Base legal
      </h2>
      <p>
        Tu consentimiento al contactarnos y, si contratas un servicio, la
        ejecución de ese contrato (art. 6 del Reglamento General de Protección
        de Datos, RGPD).
      </p>

      <h2 className="text-2xl font-bold text-blue-950 mt-8 mb-3">
        5. Cuánto tiempo los guardamos
      </h2>
      <p>
        Mientras dure la consulta o el trabajo y, después, el tiempo que exija
        la ley (por ejemplo, obligaciones fiscales).
      </p>

      <h2 className="text-2xl font-bold text-blue-950 mt-8 mb-3">
        6. Con quién se comparten
      </h2>
      <p>
        No vendemos ni cedemos tus datos. El formulario abre WhatsApp, un
        servicio de WhatsApp LLC / Meta, que tiene su propia política de
        privacidad.
      </p>

      <h2 className="text-2xl font-bold text-blue-950 mt-8 mb-3">
        7. Tus derechos
      </h2>
      <p>
        Puedes pedir acceso, rectificación, supresión, oposición, limitación y
        portabilidad de tus datos escribiendo a {legal.email}. Si crees que no
        se respetan tus derechos, puedes reclamar ante la Agencia Española de
        Protección de Datos (aepd.es).
      </p>
    </section>
  );
}
