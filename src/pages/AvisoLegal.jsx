import { legal } from "../data/legal";

export default function AvisoLegal() {
  return (
    <section className="w-full px-6 md:px-16 py-14 text-gray-800">
      <h1 className="text-4xl font-bold text-blue-950 mb-8">Aviso legal</h1>

      <h2 className="text-2xl font-bold text-blue-950 mt-8 mb-3">
        1. Datos del titular
      </h2>
      <p className="mb-2">
        En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la
        Información y de Comercio Electrónico (LSSI-CE), se informa:
      </p>
      <ul className="list-disc pl-6 space-y-1">
        <li>
          <strong>Titular:</strong> {legal.titular}
        </li>
        <li>
          <strong>Nombre comercial:</strong> {legal.nombreComercial}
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
        <li>
          <strong>Teléfono:</strong> {legal.telefono}
        </li>
        <li>
          <strong>Sitio web:</strong> {legal.web}
        </li>
      </ul>

      <h2 className="text-2xl font-bold text-blue-950 mt-8 mb-3">2. Objeto</h2>
      <p>
        Esta web informa sobre los servicios de {legal.nombreComercial}:
        impermeabilización, tejados, reformas, pintura y vaciados en Vigo,
        Cangas y alrededores. El acceso a la web es gratuito e implica la
        aceptación de este aviso legal.
      </p>

      <h2 className="text-2xl font-bold text-blue-950 mt-8 mb-3">
        3. Propiedad intelectual
      </h2>
      <p>
        Los textos, fotografías, vídeos, logotipos y el diseño de esta web
        pertenecen a {legal.titular} o se usan con autorización. No se permite
        su copia o uso sin permiso del titular.
      </p>

      <h2 className="text-2xl font-bold text-blue-950 mt-8 mb-3">
        4. Responsabilidad
      </h2>
      <p>
        El titular no se hace responsable de los errores u omisiones en los
        contenidos, ni de los daños derivados del mal uso de la web. Los precios
        y presupuestos se darán siempre de forma personalizada.
      </p>

      <h2 className="text-2xl font-bold text-blue-950 mt-8 mb-3">
        5. Enlaces externos
      </h2>
      <p>
        La web puede contener enlaces a servicios de terceros (WhatsApp, Google
        Maps, redes sociales). El titular no es responsable de sus contenidos ni
        de sus políticas de privacidad.
      </p>

      <h2 className="text-2xl font-bold text-blue-950 mt-8 mb-3">
        6. Legislación aplicable
      </h2>
      <p>
        Este aviso legal se rige por la legislación española. Para cualquier
        conflicto, las partes se someten a los juzgados y tribunales de
        Pontevedra.
      </p>
    </section>
  );
}
