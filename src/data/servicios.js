import { Droplets, House, Hammer, PaintRoller, Truck } from "lucide-react";

export const servicios = [
  {
    id: "impermeabilizacion",
    icono: Droplets,
    titulo: "Impermeabilización",
    texto: "Tejados, canalones y terrazas sin filtraciones.",
    foto: "/img/terraza-despues.jpeg",
    trabajos: ["Tejados", "Canalones", "Terrazas", "Uralita y fibrocemento"],
    faqs: [
      {
        p: "¿Cuánto dura una impermeabilización?",
        r: "Con buenos materiales y mantenimiento, muchos años.",
      },
      {
        p: "¿Hay que vaciar la terraza?",
        r: "Solo retirar muebles y objetos. Del resto nos encargamos nosotros.",
      },
      {
        p: "¿Trabajáis con lluvia?",
        r: "No. Esperamos a que la superficie esté seca para un acabado perfecto.",
      },
    ],
  },
  {
    id: "tejados",
    icono: House,
    titulo: "Tejados y cubiertas",
    texto: "Limpieza, reparación y mantenimiento.",
    foto: "/img/portada.jpeg",
    trabajos: [
      "Limpieza de tejados",
      "Cambio de tejas rotas",
      "Reparación de goteras",
      "Mantenimiento",
    ],
    faqs: [
      {
        p: "¿Cada cuánto hay que limpiar el tejado?",
        r: "Lo ideal es una revisión al año.",
      },
      {
        p: "¿Reparáis goteras urgentes?",
        r: "Sí, contáctanos y lo revisamos cuanto antes.",
      },
    ],
  },
  {
    id: "reformas",
    icono: Hammer,
    titulo: "Reformas integrales",
    texto: "Renovamos tu vivienda de arriba a abajo.",
    foto: "/img/reformas.jpeg",
    trabajos: [
      "Albañilería",
      "Baños y cocinas",
      "Suelos y paredes",
      "Acondicionamiento de locales",
    ],
    faqs: [
      {
        p: "¿Hacéis reformas pequeñas?",
        r: "Sí, desde una pequeña reparación hasta una reforma completa.",
      },
      { p: "¿El presupuesto es gratis?", r: "Sí, sin compromiso." },
    ],
  },
  {
    id: "pintura",
    icono: PaintRoller,
    titulo: "Pintura interior y exterior",
    texto: "Paredes, techos y fachadas con acabados cuidados.",
    foto: "/img/pintura.jpeg",
    trabajos: [
      "Paredes y techos",
      "Fachadas",
      "Interiores de viviendas",
      "Locales",
    ],
    faqs: [
      {
        p: "¿Protegéis los muebles?",
        r: "Sí, cubrimos y dejamos todo limpio al terminar.",
      },
      { p: "¿Pintáis fachadas?", r: "Sí, interior y exterior." },
    ],
    posicion: "center 0%",
  },
  {
    id: "vaciados",
    icono: Truck,
    titulo: "Vaciados",
    texto: "Pisos, casas y locales listos para usar.",
    foto: "/img/vaciados.jpeg",
    trabajos: ["Pisos", "Casas", "Locales", "Trasteros"],
    faqs: [
      {
        p: "¿Qué hacéis con los muebles?",
        r: "Los retiramos y gestionamos su destino.",
      },
      {
        p: "¿Dejáis el espacio limpio?",
        r: "Sí, despejado y listo para usar.",
      },
    ],
    posicion: "center 80%",
  },
];
