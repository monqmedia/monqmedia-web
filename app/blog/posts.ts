import type { Metadata } from "next";
import { SITE } from "@/app/components/ContentPage";

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  dateLabel: string;
  // Última revisión sustancial (dateModified); si no hay, se usa `date`.
  updated?: string;
  updatedLabel?: string;
  // Título corto para la etiqueta <title> cuando el título del artículo es
  // largo y Google lo cortaría.
  seoTitle?: string;
};

// Más recientes primero.
export const posts: Post[] = [
  {
    slug: "como-conseguir-clientes-asesoria-energetica",
    seoTitle: "Cómo conseguir clientes para una asesoría energética",
    title: "Cómo conseguir clientes para una asesoría energética: empresas que quieren pagar menos luz",
    description:
      "Guía para asesorías energéticas: a qué empresas dirigirse, cómo pasar de la factura a la propuesta, qué canales funcionan y cómo abrir la puerta al autoconsumo y al renting.",
    date: "2026-12-09",
    dateLabel: "9 de diciembre de 2026",
  },
  {
    slug: "como-vender-aerotermia",
    seoTitle: "Cómo vender aerotermia: argumentos y objeciones",
    title: "Cómo vender aerotermia: argumentos, objeciones y seguimiento",
    description:
      "Guía comercial para empresas de aerotermia: a qué clientes dirigirse, qué argumentos cierran la venta, cómo responder las objeciones y cómo hacer seguimiento del presupuesto.",
    date: "2026-12-03",
    dateLabel: "3 de diciembre de 2026",
  },
  {
    slug: "como-captar-clientes-comercializadora-de-luz",
    seoTitle: "Cómo captar clientes para una comercializadora de luz",
    title: "Cómo captar clientes para una comercializadora de luz o asesoría energética",
    description:
      "Cómo conseguir particulares y empresas que quieren bajar su factura de luz: canales, formularios que piden la factura, contacto inmediato y cómo medir el coste por contrato.",
    updated: "2026-12-18",
    updatedLabel: "18 de diciembre de 2026",
    date: "2026-11-22",
    dateLabel: "22 de noviembre de 2026",
  },
  {
    slug: "como-vender-renting-fotovoltaico-a-empresas",
    seoTitle: "Cómo vender renting fotovoltaico a empresas",
    title: "Cómo vender renting fotovoltaico a empresas: guía comercial",
    description:
      "Cómo presentar el renting de placas solares a una empresa: a quién dirigirse, cómo comparar cuota y ahorro, qué objeciones aparecen y cómo captar empresas interesadas.",
    date: "2026-11-21",
    dateLabel: "21 de noviembre de 2026",
  },
  {
    slug: "como-generar-leads-para-instaladores",
    title: "Cómo generar leads para instaladores: guía práctica",
    description:
      "Cómo generar leads para empresas instaladoras de placas solares, aerotermia o cargadores: canales, formularios que filtran, contacto inmediato y cómo medir el coste por instalación.",
    date: "2026-11-11",
    dateLabel: "11 de noviembre de 2026",
    updated: "2026-12-05",
    updatedLabel: "5 de diciembre de 2026",
  },
  {
    slug: "reactivar-leads-antiguos-placas-solares",
    title: "Cómo reactivar leads antiguos de placas solares",
    description:
      "Tu base de datos de solicitudes de presupuesto y presupuestos sin cerrar es una fuente de instalaciones sin coste de anuncios. Cómo reactivar leads de placas solares paso a paso.",
    date: "2026-10-28",
    dateLabel: "28 de octubre de 2026",
  },
  {
    slug: "vender-aerotermia-y-cargadores-a-clientes-de-placas-solares",
    seoTitle: "Vender aerotermia y cargadores a clientes de placas solares",
    title: "Cómo vender aerotermia y cargadores a tus clientes de placas solares",
    description:
      "Venta cruzada para empresas de energía solar: cuándo ofrecer aerotermia, baterías o un cargador de coche eléctrico a quien ya tiene autoconsumo, y cómo hacerlo sin presionar.",
    date: "2026-10-23",
    dateLabel: "23 de octubre de 2026",
  },
  {
    slug: "crm-para-instaladores-de-placas-solares",
    seoTitle: "CRM para energía solar: guía para instaladores",
    updated: "2026-12-16",
    updatedLabel: "16 de diciembre de 2026",
    title: "CRM para instaladores de placas solares: qué debe tener para vender más",
    description:
      "Qué debe tener un CRM para empresas de energía solar e instaladores de placas solares: entrada de leads, contacto inmediato, agenda de visitas técnicas, seguimiento y cómo elegirlo.",
    date: "2026-10-22",
    dateLabel: "22 de octubre de 2026",
  },
  {
    slug: "vender-placas-solares-en-invierno",
    title: "Cómo vender placas solares en otoño e invierno",
    description:
      "Cómo mantener la agenda de visitas y las ventas de energía solar en los meses fríos: qué cambia en el cliente, qué argumentos usar y cómo planificar la captación.",
    date: "2026-10-22",
    dateLabel: "22 de octubre de 2026",
  },
  {
    slug: "presupuesto-de-placas-solares-que-convierte",
    seoTitle: "Presupuesto de placas solares que el cliente acepte",
    title: "Cómo hacer un presupuesto de placas solares que el cliente acepte",
    description:
      "Qué debe incluir un presupuesto de instalación fotovoltaica para que el cliente lo entienda, confíe y lo firme: ahorro, componentes, plazos, garantías y siguiente paso.",
    date: "2026-10-21",
    dateLabel: "21 de octubre de 2026",
  },
  {
    slug: "resenas-google-instaladora-placas-solares",
    seoTitle: "Reseñas en Google para instaladoras de placas solares",
    title: "Reseñas en Google para instaladoras de placas solares: cómo conseguirlas",
    description:
      "Por qué las reseñas en Google pesan tanto al elegir empresa de paneles solares y cómo pedirlas a tus clientes de autoconsumo de forma sencilla y constante.",
    date: "2026-10-21",
    dateLabel: "21 de octubre de 2026",
  },
  {
    slug: "por-que-fallan-las-campanas-de-una-instaladora-solar",
    seoTitle: "Por qué fallan las campañas de una instaladora solar",
    title: "Por qué fallan las campañas de Facebook y Google de una instaladora solar",
    description:
      "Los errores más comunes en campañas de Meta Ads y Google Ads para placas solares y fotovoltaica, y cómo corregirlos para conseguir leads cualificados y visitas técnicas.",
    date: "2026-10-20",
    dateLabel: "20 de octubre de 2026",
  },
  {
    slug: "ayudas-placas-solares-como-argumento-de-venta",
    seoTitle: "Ayudas para placas solares: cómo usarlas para vender",
    title: "Ayudas y bonificaciones para placas solares: cómo usarlas para vender",
    description:
      "Cómo una empresa de paneles solares puede usar subvenciones, deducciones y bonificaciones como argumento de venta sin prometer de más ni frenar la decisión del cliente.",
    date: "2026-10-20",
    dateLabel: "20 de octubre de 2026",
  },
  {
    slug: "objeciones-cliente-placas-solares",
    title: "Objeciones del cliente de placas solares y cómo responderlas",
    description:
      "Las dudas más habituales de un cliente antes de instalar paneles solares (precio, plazos, tejado, confianza) y cómo responderlas para pasar del presupuesto a la instalación.",
    date: "2026-10-19",
    dateLabel: "19 de octubre de 2026",
  },
  {
    slug: "como-vender-autoconsumo-a-empresas",
    title: "Cómo vender autoconsumo fotovoltaico a empresas",
    description:
      "Qué cambia al vender placas solares a empresas, naves e industrias: quién decide, qué argumentos funcionan y cómo llenar la agenda de estudios energéticos.",
    date: "2026-10-19",
    dateLabel: "19 de octubre de 2026",
  },
  {
    slug: "marketing-para-empresas-fotovoltaicas",
    seoTitle: "Marketing fotovoltaico y solar: cómo conseguir clientes",
    updated: "2026-12-22",
    updatedLabel: "22 de diciembre de 2026",
    title: "Marketing para empresas fotovoltaicas: cómo conseguir más clientes e instalaciones",
    description:
      "Guía práctica de marketing para empresas fotovoltaicas e instaladores de paneles solares: qué canales funcionan, qué medir y cómo llenar la agenda de visitas técnicas con clientes que instalan.",
    date: "2026-10-17",
    dateLabel: "17 de octubre de 2026",
  },
  {
    slug: "coste-de-captar-un-cliente-de-autoconsumo",
    seoTitle: "Cuánto cuesta captar un cliente de autoconsumo",
    title: "Cuánto cuesta captar un cliente de autoconsumo y cómo calcularlo",
    description:
      "Cómo calcular el coste real de captar un cliente de placas solares, qué gastos incluir y qué palancas lo bajan sin reducir la calidad de los leads.",
    date: "2026-10-16",
    dateLabel: "16 de octubre de 2026",
  },
  {
    slug: "seguimiento-de-presupuestos-de-placas-solares",
    seoTitle: "Seguimiento de presupuestos de placas solares",
    title: "Seguimiento de presupuestos de placas solares: cómo cerrar más instalaciones",
    description:
      "Qué hacer después de entregar un presupuesto de placas solares para que no se quede en un cajón: cuándo llamar, qué decir y cómo automatizar el seguimiento.",
    date: "2026-10-15",
    dateLabel: "15 de octubre de 2026",
  },
  {
    slug: "marketing-local-para-instaladoras-solares",
    seoTitle: "Marketing local para instaladores de placas solares",
    updated: "2026-10-29",
    updatedLabel: "29 de octubre de 2026",
    title: "Marketing local para instaladores de placas solares: clientes en tu zona",
    description:
      "Cómo conseguir clientes de placas solares en tu provincia: Google, Perfil de Empresa, reseñas y anuncios locales, sin perder visitas fuera de tu radio de trabajo.",
    date: "2026-10-15",
    dateLabel: "15 de octubre de 2026",
  },
  {
    slug: "como-cualificar-un-lead-de-placas-solares",
    seoTitle: "Cómo cualificar un lead de placas solares",
    title: "Cómo cualificar un lead de placas solares antes de enviar al técnico",
    description:
      "Las preguntas y señales que separan a un curioso de un cliente que quiere instalar placas solares, para que tus técnicos solo hagan visitas que pueden cerrarse.",
    date: "2026-10-14",
    dateLabel: "14 de octubre de 2026",
  },
  {
    slug: "leads-exclusivos-o-compartidos-placas-solares",
    seoTitle: "Leads exclusivos o compartidos: qué es más rentable",
    title: "Leads exclusivos o compartidos: qué le sale más rentable a una instaladora",
    description:
      "Por qué el precio por lead engaña y cómo calcular lo que de verdad cuesta cada instalación cuando compras leads compartidos frente a leads exclusivos.",
    date: "2026-10-14",
    dateLabel: "14 de octubre de 2026",
  },
  {
    slug: "como-llenar-la-agenda-de-visitas-de-tus-tecnicos",
    seoTitle: "Cómo llenar la agenda de visitas de tus técnicos",
    title: "Cómo llenar la agenda de visitas de tus técnicos de placas solares",
    description:
      "Guía para instaladoras solares: cómo pasar de leads sueltos a una agenda de visitas técnicas llena y predecible, sin saturar al equipo ni perder clientes.",
    date: "2026-10-13",
    dateLabel: "13 de octubre de 2026",
  },
  {
    slug: "que-pedir-a-una-agencia-de-marketing-para-instaladores-solares",
    updated: "2026-11-04",
    updatedLabel: "4 de noviembre de 2026",
    seoTitle: "Qué pedir a una agencia de marketing solar",
    title: "Qué pedir a una agencia de marketing para instaladores solares",
    description:
      "Las preguntas que debes hacer antes de contratar una agencia de marketing para tu empresa de placas solares, para no pagar por leads que no acaban en instalación.",
    date: "2026-10-13",
    dateLabel: "13 de octubre de 2026",
  },
  {
    slug: "por-que-se-enfrian-los-leads-de-placas-solares",
    seoTitle: "Por qué se enfrían los leads de placas solares",
    title: "Por qué se enfrían los leads de placas solares (y cómo evitarlo)",
    description:
      "Las causas por las que una instaladora de placas solares o fotovoltaica pierde clientes potenciales antes de la visita técnica, y cómo evitarlo con contacto inmediato y un buen filtro.",
    date: "2026-10-10",
    dateLabel: "10 de octubre de 2026",
  },
  {
    slug: "conseguir-clientes-placas-solares-sin-puerta-fria",
    updated: "2026-11-03",
    updatedLabel: "3 de noviembre de 2026",
    title: "Cómo conseguir clientes de placas solares sin puerta fría",
    description:
      "Alternativas a la puerta fría, el boca a boca y los leads compartidos para que una instaladora de placas solares o empresa fotovoltaica tenga la agenda de visitas llena de forma predecible.",
    date: "2026-10-10",
    dateLabel: "10 de octubre de 2026",
  },
];

export function getPost(slug: string): Post {
  const post = posts.find((p) => p.slug === slug);
  if (!post) throw new Error(`Post no encontrado: ${slug}`);
  return post;
}

export function postUrl(post: Post): string {
  return `${SITE}/blog/${post.slug}`;
}

const BRAND = " | Monq Media";

export function postMetadata(post: Post): Metadata {
  const url = postUrl(post);
  const title = post.seoTitle ?? post.title;
  return {
    // Sin la marca si no cabe: Google corta los títulos de más de ~60 caracteres.
    title: (title + BRAND).length <= 60 ? title : { absolute: title },
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      images: ["/opengraph-image.png"],
      title: `${post.title} | Monq Media`,
      description: post.description,
      url,
      siteName: "Monq Media",
      locale: "es_ES",
      type: "article",
      publishedTime: post.date,
    },
  };
}
