import type { Metadata } from "next";
import Link from "next/link";
import ContentPage, {
  SITE,
  Table,
  a,
  breadcrumbJsonLd,
  faqJsonLd,
  h2,
  li,
  p,
  type Faq,
} from "@/app/components/ContentPage";
import RelatedPosts from "@/app/blog/RelatedPosts";

const URL = `${SITE}/publicidad-placas-solares`;
const TITLE = "Publicidad para paneles y placas solares que trae clientes";
const DESCRIPTION =
  "Publicidad para paneles solares en Google, Facebook e Instagram: campañas con tu marca que llenan la agenda de visitas técnicas. Garantía de resultados por contrato.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    images: ["/opengraph-image.png"],
    title: `${TITLE} | Monq Media`,
    description: DESCRIPTION,
    url: URL,
    siteName: "Monq Media",
    locale: "es_ES",
    type: "article",
  },
};

const faqs: Faq[] = [
  {
    q: "¿Dónde conviene anunciar una empresa de placas solares?",
    a: "Normalmente en Google, para captar a quien ya busca placas solares en su zona, y en Facebook e Instagram, para generar más volumen de solicitudes de presupuesto. La combinación depende de tu zona, tu capacidad de instalación y tus objetivos.",
  },
  {
    q: "¿Cuánto hay que invertir en publicidad de paneles solares?",
    a: "Depende de la zona, la competencia y cuántas instalaciones puede asumir tu equipo. Lo importante es medir el coste por instalación, no solo el coste por clic o por lead. En el asesoramiento gratuito te damos una estimación para tu caso.",
  },
  {
    q: "¿Los anuncios llevan la marca de mi empresa?",
    a: "Sí. Las campañas se hacen con tu marca, tus instalaciones y tu equipo. Así el cliente te conoce desde el primer anuncio y llega con más confianza a la visita.",
  },
  {
    q: "¿Qué pasa con los leads que llegan de los anuncios?",
    a: "Un sistema de inteligencia artificial los contacta al momento por llamada y WhatsApp, los cualifica y agenda la visita técnica. Así no se enfrían, ni siquiera de noche o en fin de semana.",
  },
  {
    q: "¿Qué anuncio funciona mejor para vender placas solares en Facebook?",
    a: "Los que muestran instalaciones reales de tu zona, hablan del ahorro en la factura y llevan a un formulario que filtra (tipo de vivienda, tejado, factura). Evita promesas como «placas gratis»: atraen curiosos.",
  },
  {
    q: "¿Formulario de Facebook o página propia?",
    a: "El formulario instantáneo da más volumen pero más curiosos; una página propia con preguntas de cualificación da menos leads y de más calidad. Lo ideal es probar ambos y medir el coste por visita técnica.",
  },
  {
    q: "¿Hacéis publicidad para aerotermia, renting solar o ahorro en la factura de luz?",
    a: "Sí. Además de placas solares para viviendas y empresas, hacemos campañas para renting fotovoltaico, aerotermia y ahorro en la factura de luz, cada una con su mensaje, su formulario de cualificación y su propia medición.",
  },
  {
    q: "¿Ofrecéis garantía?",
    a: "Sí, trabajamos con garantía de resultados por contrato. De media, nuestros clientes suman entre 7 y 10 instalaciones extra al mes en los primeros 60 días.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: TITLE,
    serviceType: "Publicidad online para empresas de placas solares",
    url: URL,
    provider: { "@type": "Organization", name: "Monq Media", url: SITE },
    areaServed: { "@type": "Country", name: "España" },
    description: DESCRIPTION,
  },
  faqJsonLd(faqs),
  breadcrumbJsonLd("Publicidad para placas solares", URL),
];

export default function PublicidadPlacasSolaresPage() {
  return (
    <ContentPage
      jsonLd={jsonLd}
      crumb="Publicidad para placas solares"
      eyebrow="Publicidad y anuncios"
      title={TITLE}
      updated="2026-12-15"
      updatedLabel="15 de diciembre de 2026"
      summary={
        <>
          la publicidad para empresas de placas solares funciona cuando{" "}
          <strong>se mide en instalaciones, no en clics</strong>: anuncios en
          Google y en Facebook e Instagram con tu marca, segmentados por tu
          zona, con filtro para los curiosos y contacto inmediato a cada lead.
          En Monq Media lo hacemos con garantía de resultados por contrato.
        </>
      }
      faqs={faqs}
      landing
      ctaTitle="¿Quieres anuncios que se conviertan en visitas técnicas?"
    >
      <h2 className={h2}>Google Ads o Facebook e Instagram: qué aporta cada uno</h2>
      <Table
        head={["Canal", "Qué aporta", "A qué prestar atención"]}
        rows={[
          ["Google Ads", "Clientes que ya buscan placas solares o paneles solares en su zona", "Elegir bien las búsquedas y excluir las que no venden"],
          ["Facebook e Instagram (Meta Ads)", "Volumen de solicitudes de presupuesto y notoriedad de marca", "Filtrar curiosos con preguntas en el formulario"],
          ["Ambos combinados", "Flujo estable de clientes potenciales todo el año", "Medir qué canal trae instalaciones, no solo contactos"],
        ]}
      />

      <h2 className={h2}>Google Ads para placas solares: qué búsquedas traen clientes</h2>
      <Table
        head={["Tipo de búsqueda", "Ejemplo", "Qué hacer"]}
        rows={[
          ["Intención de instalar en tu zona", "«instalación placas solares + ciudad»", "Priorizar: es quien está pidiendo presupuesto"],
          ["Empresas que buscan autoconsumo", "«placas solares para naves industriales»", "Campaña propia, con formulario para empresas"],
          ["Información general", "«cómo funcionan las placas solares»", "Pujar poco o excluir: rara vez piden visita"],
          ["Ayudas y subvenciones", "«subvención placas solares»", "Solo con mensaje claro y filtro en el formulario"],
          ["Empleo, averías o marcas ajenas", "«trabajo instalador solar»", "Excluir con palabras negativas"],
        ]}
      />
      <p className={p}>
        En Google, el presupuesto se pierde más en búsquedas que no venden que
        en pujas altas. Revisar los términos de búsqueda cada semana y añadir
        negativas es tan importante como el anuncio.
      </p>

      <h2 className={h2}>Qué incluye nuestra publicidad para empresas fotovoltaicas</h2>
      <ul className="list-disc pl-6 space-y-3 mb-4">
        <li className={li}>
          <strong>Estrategia por zona:</strong> anuncios solo donde tu equipo
          puede instalar.
        </li>
        <li className={li}>
          <strong>Anuncios con tu marca:</strong> textos, imágenes y vídeos
          con tus instalaciones y tu equipo.
        </li>
        <li className={li}>
          <strong>Páginas y formularios que cualifican:</strong> tipo de
          vivienda o negocio, tejado y factura.
        </li>
        <li className={li}>
          <strong>Contacto inmediato con IA:</strong> cada solicitud se
          atiende al momento. Ver el{" "}
          <Link href="/sistema-ia-contacto-leads" className={a}>
            sistema de IA de contacto de leads
          </Link>
          .
        </li>
        <li className={li}>
          <strong>Medición hasta la instalación:</strong> coste por visita y
          por cliente, campaña a campaña.
        </li>
      </ul>

      <h2 className={h2}>Anuncios de placas solares en Facebook e Instagram que convierten</h2>
      <Table
        head={["Elemento", "Qué funciona"]}
        rows={[
          ["Creatividad", "Fotos o vídeos de instalaciones reales de tu zona y de tu equipo"],
          ["Mensaje", "Ahorro en la factura y confianza; sin promesas de «placas gratis»"],
          ["Segmentación", "Radio o códigos postales donde instalas; vivienda unifamiliar o negocio"],
          ["Formulario", "Preguntas de cualificación: vivienda, tejado, factura y plazo"],
          ["Después del clic", "Contacto inmediato y visita técnica agendada"],
        ]}
      />
      <p className={p}>
        Calcula cuántos leads necesitas con la{" "}
        <Link href="/calculadora-leads-placas-solares" className={a}>
          calculadora de leads
        </Link>
        .
      </p>

      <h2 className={h2}>Errores habituales en la publicidad de paneles solares</h2>
      <p className={p}>
        Mensajes de «placas gratis», formularios sin filtro, zonas demasiado
        amplias o leads que se llaman al día siguiente. Son los motivos más
        comunes por los que una campaña trae contactos pero no instalaciones.
        Lo explicamos en detalle en{" "}
        <Link href="/blog/por-que-fallan-las-campanas-de-una-instaladora-solar" className={a}>
          por qué fallan las campañas de Facebook y Google de una instaladora
          solar
        </Link>
        .
      </p>

      <h2 className={h2}>Publicidad para autoconsumo, renting, aerotermia y ahorro en luz</h2>
      <p className={p}>
        Cada servicio necesita su propio mensaje y su propio filtro. Por eso
        separamos las campañas:
      </p>
      <Table
        head={["Servicio", "Mensaje principal", "Qué se agenda"]}
        rows={[
          ["Placas solares para viviendas", "Ahorro en la factura con una instalación de confianza", "Visita técnica"],
          ["Autoconsumo para empresas", "Reducir el gasto eléctrico del negocio", "Reunión o estudio con el decisor"],
          ["Renting fotovoltaico", "Placas solares sin inversión inicial", "Reunión con gerente o financiero"],
          ["Aerotermia", "Calefacción, frío y agua caliente con un solo equipo", "Visita técnica"],
          ["Ahorro en la factura de luz", "Pagar menos con una comparativa de su factura", "Llamada con el asesor"],
        ]}
      />
      <p className={p}>
        Más detalle en{" "}
        <Link href="/leads-autoconsumo-empresas" className={a}>
          leads de autoconsumo para empresas
        </Link>
        ,{" "}
        <Link href="/leads-renting-fotovoltaico" className={a}>
          leads de renting fotovoltaico
        </Link>
        ,{" "}
        <Link href="/leads-aerotermia" className={a}>
          leads de aerotermia
        </Link>{" "}
        y{" "}
        <Link href="/leads-ahorro-factura-luz" className={a}>
          leads de ahorro en factura de luz
        </Link>
        .
      </p>

      <h2 className={h2}>Resultados de nuestros clientes</h2>
      <Table
        head={["Empresa", "Resultado"]}
        rows={[
          ["Vira Energy", "x3,2 instalaciones cerradas, +400 leads cualificados al mes, -41 % coste por cliente"],
          ["Eco Max Energía", "+30.000 € de beneficio mensual extra"],
          ["Pulso Solar", "+28 % de ventas"],
          ["Efistar", "10-15 estudios extra para empresas al mes en Andalucía"],
        ]}
      />
      <p className={p}>
        Más detalles en{" "}
        <Link href="/casos-de-exito" className={a}>
          casos de éxito
        </Link>{" "}
        y en nuestro servicio de{" "}
        <Link href="/leads-placas-solares" className={a}>
          leads de placas solares
        </Link>
        .
      </p>

      <RelatedPosts
        title="Guías para instaladores"
        slugs={[
          "por-que-fallan-las-campanas-de-una-instaladora-solar",
          "coste-de-captar-un-cliente-de-autoconsumo",
          "marketing-para-empresas-fotovoltaicas",
        ]}
      />
    </ContentPage>
  );
}
