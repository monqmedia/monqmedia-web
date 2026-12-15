import type { Metadata } from "next";
import Link from "next/link";
import ProcessFlow from "@/app/components/landing/ProcessFlow";
import ChatDemo from "@/app/components/landing/ChatDemo";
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

const URL = `${SITE}/leads-ahorro-factura-luz`;
const TITLE = "Leads de ahorro en factura de luz y tarifas";
const DESCRIPTION =
  "Captamos particulares y empresas que quieren bajar su factura de luz para comercializadoras, comparadores y asesorías energéticas: leads cualificados con factura, contactados al momento.";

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
    q: "¿Para qué empresas son estos leads?",
    a: "Para comercializadoras de luz y gas, comparadores de tarifas, asesorías y consultorías energéticas e instaladoras que ofrecen estudio de factura junto con placas solares.",
  },
  {
    q: "¿Cómo se cualifica un lead de ahorro en la factura de luz?",
    a: "Pidiendo el tipo de suministro (vivienda o empresa), la factura o el gasto mensual aproximado, la potencia contratada y la comercializadora actual. Un lead que comparte su factura tiene mucha más intención.",
  },
  {
    q: "¿Particulares o empresas?",
    a: "Ambos. Las campañas se segmentan según tu servicio: hogares que quieren pagar menos o empresas con consumo alto que buscan una asesoría energética.",
  },
  {
    q: "¿Se puede combinar con placas solares?",
    a: "Sí. El estudio de la factura es una puerta de entrada natural al autoconsumo: el cliente que optimiza su tarifa suele interesarse después por producir su propia energía.",
  },
  {
    q: "¿Cómo evitáis que los leads se enfríen?",
    a: "Con un sistema de inteligencia artificial que contacta a cada lead al momento, también fuera de horario, le pide la factura y agenda la llamada con tu asesor.",
  },
  {
    q: "¿Los leads son exclusivos?",
    a: "Sí. Las campañas van con tu marca y cada lead es solo para tu empresa: no se revende a otras comercializadoras ni comparadores.",
  },
  {
    q: "¿Qué mensaje funciona para captar clientes de ahorro en la luz?",
    a: "Un mensaje concreto y verificable: revisamos tu factura gratis y te decimos cuánto puedes ahorrar. Funciona mejor que prometer porcentajes genéricos, porque el cliente comparte su factura para comprobarlo.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: TITLE,
    serviceType: "Generación de leads de ahorro en la factura de luz y asesoría energética",
    url: URL,
    provider: { "@type": "Organization", name: "Monq Media", url: SITE },
    areaServed: { "@type": "Country", name: "España" },
    description: DESCRIPTION,
  },
  faqJsonLd(faqs),
  breadcrumbJsonLd("Leads de ahorro en la factura de luz", URL),
];

export default function LeadsAhorroFacturaLuzPage() {
  return (
    <ContentPage
      jsonLd={jsonLd}
      crumb="Leads de ahorro en la factura de luz"
      eyebrow="Tarifas y asesoría energética"
      title={TITLE}
      updated="2026-12-15"
      updatedLabel="15 de diciembre de 2026"
      summary={
        <>
          Monq Media capta{" "}
          <strong>
            particulares y empresas que quieren mejorar su tarifa de luz o
            comparar ofertas de energía
          </strong>{" "}
          para comercializadoras, comparadores y asesorías energéticas. Leads
          exclusivos, cualificados con su factura y contactados al momento para
          que tu asesor solo hable con quien quiere cambiar.
        </>
      }
      faqs={faqs}
      landing
      ctaTitle="¿Quieres más clientes que quieren bajar su factura?"
    >
      <h2 className={h2}>El reto de captar clientes para ahorro energético</h2>
      <p className={p}>
        Mucha gente quiere pagar menos luz, pero pocos dan el paso de cambiar
        de tarifa. Los formularios genéricos traen curiosos y números que no
        contestan. Lo que funciona es filtrar desde el principio, pedir la
        factura y contactar al momento, cuando el cliente aún tiene la factura
        delante.
      </p>

      <h2 className={h2}>Cómo cualificamos cada lead</h2>
      <Table
        head={["Pregunta", "Por qué importa"]}
        rows={[
          ["Vivienda o empresa", "Adaptar la oferta y el asesor"],
          ["Gasto mensual o factura", "Estimar el ahorro y priorizar"],
          ["Potencia contratada y comercializadora actual", "Preparar la comparativa"],
          ["¿Tiene o le interesan placas solares?", "Abrir una venta de autoconsumo"],
        ]}
      />

      <ChatDemo
        caption="El cliente recibe respuesta al momento, envía su factura por WhatsApp y queda agendada la llamada con tu asesor para explicarle el ahorro."
        messages={[
          { from: "ia", text: "¡Hola, Carmen! Gracias por pedir el estudio de tu factura. ¿Es para tu casa o para un negocio?" },
          { from: "cliente", text: "Para mi peluquería, pago muchísimo" },
          { from: "ia", text: "Sin problema. ¿Puedes enviarme una foto de tu última factura?" },
          { from: "cliente", text: "Te la mando ahora 📄" },
          { from: "ia", text: "Recibida, gracias. ¿Te llama nuestro asesor hoy a las 18:00 para explicarte cuánto puedes ahorrar?" },
          { from: "cliente", text: "Sí, a esa hora me va bien" },
          { from: "ia", text: "¡Hecho! Llamada confirmada para hoy a las 18:00 ✅" },
        ]}
      />

      <h2 className={h2}>Hogares, pymes y grandes consumidores</h2>
      <Table
        head={["", "Hogares", "Pymes y grandes consumos"]}
        rows={[
          ["Qué buscan", "Pagar menos cada mes", "Reducir costes y ajustar potencia y tarifa"],
          ["Quién decide", "El titular del contrato", "Gerente, financiero o responsable de compras"],
          ["Qué se agenda", "Llamada con el asesor", "Reunión o estudio energético"],
          ["Siguiente venta", "Placas solares o aerotermia", "Autoconsumo o renting fotovoltaico"],
        ]}
      />

      <h2 className={h2}>Qué hacemos</h2>
      <ProcessFlow
        steps={[
          { title: "Campañas con tu marca", text: "Para hogares o empresas, según tu servicio." },
          { title: "Formularios que piden la factura", text: "Para filtrar a quien de verdad quiere ahorrar." },
          {
            title: "Contacto inmediato con IA",
            text: (
              <>
                Por llamada y WhatsApp. Ver el <Link href="/sistema-ia-contacto-leads">sistema de IA de contacto de leads</Link>.
              </>
            ),
          },
          { title: "Llamadas o estudios agendados", text: "Con tus asesores." },
        ]}
      />

      <h2 className={h2}>Del ahorro en la tarifa al autoconsumo</h2>
      <p className={p}>
        Para muchas empresas energéticas, el estudio de la factura es el
        primer paso de una relación más larga: optimizar la tarifa hoy y
        proponer placas solares, baterías o aerotermia después. Mira nuestros
        servicios de{" "}
        <Link href="/leads-placas-solares" className={a}>
          leads de placas solares
        </Link>
        ,{" "}
        <Link href="/leads-autoconsumo-empresas" className={a}>
          autoconsumo para empresas
        </Link>{" "}
        y{" "}
        <Link href="/leads-aerotermia" className={a}>
          aerotermia
        </Link>
        . Si tu cliente es una empresa que no quiere invertir, el{" "}
        <Link href="/leads-renting-fotovoltaico" className={a}>
          renting fotovoltaico
        </Link>{" "}
        es la continuación natural.
      </p>

      <RelatedPosts
        title="Guías para empresas de energía"
        slugs={[
          "como-captar-clientes-comercializadora-de-luz",
          "como-conseguir-clientes-asesoria-energetica",
          "por-que-se-enfrian-los-leads-de-placas-solares",
        ]}
      />
    </ContentPage>
  );
}
