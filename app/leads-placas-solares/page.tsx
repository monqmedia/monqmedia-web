import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import RelatedPosts from "@/app/blog/RelatedPosts";
import Testimonials from "@/app/components/Testimonials";
import ProofCta from "@/app/components/ProofCta";
import LogoStrip from "@/app/components/landing/LogoStrip";
import KeyStats from "@/app/components/landing/KeyStats";
import ProcessFlow from "@/app/components/landing/ProcessFlow";
import ChatDemo from "@/app/components/landing/ChatDemo";
import VideoTestimonials from "@/app/components/landing/VideoTestimonials";
import RealProof from "@/app/components/landing/RealProof";

const URL = "https://www.monqmedia.com/leads-placas-solares";
const TITLE = "Leads de placas solares exclusivos para instaladores";
const DESCRIPTION =
  "Leads de placas solares y energía solar exclusivos (no compartidos) para instaladores y empresas fotovoltaicas de toda España. Visitas técnicas agendadas, contacto inmediato con IA y garantía por contrato.";
const UPDATED = "2026-12-17";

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

const faqs = [
  {
    q: "¿Qué son los leads para energía solar?",
    a: "Son solicitudes de información o presupuesto de personas y empresas interesadas en instalar placas solares, autoconsumo, baterías o aerotermia. Para una instaladora valen cuando son cualificados (el cliente puede y quiere instalar) y exclusivos (no se reparten con otras empresas).",
  },
  {
    q: "¿Cuánto cuesta un lead de placas solares?",
    a: "Depende de la zona, el tipo de cliente (vivienda o empresa) y la competencia. Más que el precio por lead, importa el coste por instalación: un lead barato y compartido suele salir más caro que uno exclusivo y cualificado. En el asesoramiento gratuito te damos una estimación para tu zona.",
  },
  {
    q: "¿Vendéis leads de placas solares sueltos?",
    a: "No. No vendemos contactos sueltos ni compartidos: creamos campañas con tu marca, filtramos a los clientes potenciales y te entregamos leads exclusivos y visitas técnicas agendadas.",
  },
  {
    q: "¿Cómo se generan los leads de placas solares?",
    a: "Con campañas en Google y Meta (Facebook e Instagram) diseñadas para tu zona y tu marca, páginas y formularios que filtran a los curiosos, y un sistema de IA que contacta a cada lead al momento para cualificarlo y agendar la visita.",
  },
  {
    q: "¿Qué es un lead cualificado de placas solares?",
    a: "Es una persona o empresa con interés real en instalar placas solares, que ya ha sido filtrada y está dispuesta a recibir una visita técnica. No es un contacto suelto: es una oportunidad lista para tu equipo.",
  },
  {
    q: "¿Qué diferencia hay entre un lead exclusivo y uno compartido?",
    a: "Un lead exclusivo solo lo recibe tu empresa. Un lead compartido lo venden las plataformas a varias instaladoras a la vez, que compiten por el mismo cliente y acaban bajando precios.",
  },
  {
    q: "¿Cuántas instalaciones extra puedo esperar?",
    a: "De media, nuestros clientes añaden entre 7 y 10 instalaciones extra al mes en los primeros 60 días trabajando con nosotros. Además, ofrecemos garantía de resultados por contrato.",
  },
  {
    q: "¿Qué pasa si mi equipo no llega a llamar a tiempo a los leads?",
    a: "Implementamos un sistema de inteligencia artificial que contacta automáticamente a cada lead al momento, también en fin de semana o fuera de horario, para que no se enfríe y tu comercial reciba la visita casi hecha.",
  },
  {
    q: "Ya he probado otras agencias y no funcionó. ¿Qué cambia?",
    a: "Nos especializamos solo en energías renovables y medimos el éxito en visitas e instalaciones, no en clics o contactos. Cada campaña es personalizada para tu empresa, respeta tu marca y está pensada a largo plazo.",
  },
  {
    q: "¿Trabajáis con empresas fotovoltaicas o solo con instaladores de placas solares?",
    a: "Con ambos: instaladores de placas solares o paneles solares, empresas fotovoltaicas y empresas de autoconsumo, tanto residencial como para empresas. El servicio es el mismo: clientes potenciales cualificados y visitas técnicas agendadas.",
  },
  {
    q: "¿Trabajáis en toda España?",
    a: "Sí. Trabajamos con empresas instaladoras de placas solares y autoconsumo en toda España, y también con empresas de aerotermia y cargadores de coche eléctrico.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: TITLE,
    serviceType: "Generación de leads para placas solares",
    url: URL,
    provider: {
      "@type": "Organization",
      name: "Monq Media",
      url: "https://www.monqmedia.com",
    },
    areaServed: { "@type": "Country", name: "España" },
    description: DESCRIPTION,
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: "https://www.monqmedia.com",
      },
      { "@type": "ListItem", position: 2, name: TITLE, item: URL },
    ],
  },
];

const h2 =
  "text-[24px] sm:text-[30px] font-extrabold tracking-tight text-[#14161b] mt-12 mb-4";
const p = "text-[16px] sm:text-[17px] leading-[1.7] text-[#3a3d46] mb-4";
const li = "text-[16px] sm:text-[17px] leading-[1.7] text-[#3a3d46]";

export default function LeadsPlacasSolaresPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header contactHref="/estudio" />
      <main className="bg-white min-h-screen">
        <article className="max-w-[760px] mx-auto px-4 sm:px-8 py-12 sm:py-16 lg:py-20">
          <nav className="text-[13px] text-[#9aa0aa] mb-6" aria-label="Migas de pan">
            <Link href="/" className="hover:text-[#EB0A5C]">
              Inicio
            </Link>{" "}
            / Leads para placas solares
          </nav>
          <p className="text-[13px] font-bold tracking-[0.14em] uppercase text-[#EB0A5C] mb-4">
            Captación de clientes
          </p>
          <h1 className="text-[32px] sm:text-[44px] leading-[1.08] font-extrabold tracking-tight text-[#14161b] mb-4">
            {TITLE}
          </h1>
          <p className="text-[14px] text-[#9aa0aa] mb-10 pb-8 border-b border-[#f0f0f2]">
            Actualizado el{" "}
            <time dateTime={UPDATED}>17 de diciembre de 2026</time> · Monq Media
          </p>

          <div className="rounded-2xl bg-[#fdf2f6] border border-[#f4d4e1] px-6 py-5 mb-8">
            <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[#14161b]">
              <strong>En resumen:</strong> Monq Media es una agencia
              especializada en captación de clientes para empresas de placas
              solares en toda España. No vendemos contactos sueltos:{" "}
              <strong>
                generamos leads cualificados y exclusivos y llenamos la agenda de
                visitas de tus técnicos
              </strong>
              . De media, nuestros clientes añaden entre 7 y 10 instalaciones
              extra al mes en los primeros 60 días, con garantía de resultados
              por contrato.
            </p>
            <p className="mt-4 text-[15px] text-[#14161b]">
              ¿Quieres saber cuántos clientes puedes conseguir en tu zona?{" "}
              <Link
                href="/estudio"
                className="font-bold text-[#EB0A5C] underline underline-offset-2 hover:text-[#c40a4d]"
              >
                Pide tu estudio gratuito →
              </Link>
            </p>
          </div>

          <LogoStrip />
          <KeyStats />

          <h2 className={h2}>Qué es un lead de placas solares</h2>
          <p className={p}>
            Un lead de placas solares es una persona o empresa que ha pedido
            información o presupuesto para instalar paneles solares y ha
            dejado sus datos de contacto. También se les llama{" "}
            <strong>leads para energía solar</strong> o leads fotovoltaicos. Un{" "}
            <strong>lead cualificado</strong> además cumple los requisitos para
            comprar (vivienda o negocio adecuado, tejado viable, consumo e
            intención de instalar pronto), y un{" "}
            <strong>lead exclusivo</strong> solo lo recibe tu empresa. Más
            términos en el{" "}
            <Link href="/glosario-captacion-placas-solares" className="text-[#EB0A5C] font-semibold hover:underline">
              glosario de captación
            </Link>
            .
          </p>

          <h2 className={h2}>Por qué a muchos instaladores no les salen las cuentas</h2>
          <ul className="list-disc pl-6 space-y-3 mb-4">
            <li className={li}>
              <strong>Leads compartidos:</strong> las plataformas venden el mismo
              lead a varias instaladoras, que compiten por el mismo cliente.
            </li>
            <li className={li}>
              <strong>Agencias que no funcionan:</strong> muchas empresas ya han
              probado agencias de marketing digital sin resultados, por falta de
              calidad o de volumen de leads.
            </li>
            <li className={li}>
              <strong>Leads que se enfrían:</strong> el comercial llega tarde, el
              lead entra en fin de semana o fuera de horario, o se acumulan y el
              equipo no da abasto.
            </li>
          </ul>

          <h2 className={h2}>Qué incluye el servicio de leads para placas solares</h2>
          <ul className="list-disc pl-6 space-y-3 mb-4">
            <li className={li}>
              <strong>Campañas con tu marca</strong> en Google y Meta (Facebook
              e Instagram), segmentadas por las provincias o zonas donde
              instalas.
            </li>
            <li className={li}>
              <strong>Páginas y formularios que filtran</strong> a los curiosos
              con preguntas sobre vivienda, tejado y factura.
            </li>
            <li className={li}>
              <strong>Contacto inmediato con IA</strong> por llamada y
              WhatsApp, también por la noche y en fin de semana.
            </li>
            <li className={li}>
              <strong>Visitas técnicas agendadas</strong> en el calendario de
              tu equipo, con el cliente ya cualificado.
            </li>
            <li className={li}>
              <strong>Seguimiento y medición</strong> hasta la instalación:
              sabemos cuánto cuesta cada cliente y qué campaña lo trajo.
            </li>
          </ul>

          <h2 className={h2}>Cómo generar leads para instaladores de placas solares</h2>
          <p className={p}>
            Una empresa fotovoltaica puede conseguir clientes potenciales por
            varias vías. La clave no es usarlas todas, sino que cada una traiga
            visitas que acaben en instalación (guía completa en{" "}
            <Link href="/blog/como-generar-leads-para-instaladores" className="text-[#EB0A5C] font-semibold hover:underline">
              cómo generar leads para instaladores
            </Link>
            ):
          </p>
          <ol className="list-decimal pl-6 space-y-3 mb-4">
            <li className={li}>
              <strong>Publicidad en Google:</strong> capta a quien ya busca
              placas solares en tu zona. Alta intención, requiere buena
              selección de búsquedas.
            </li>
            <li className={li}>
              <strong>Publicidad en Facebook e Instagram:</strong> genera
              volumen de solicitudes de presupuesto; necesita filtro para no
              llenar la agenda de curiosos.
            </li>
            <li className={li}>
              <strong>SEO y presencia local:</strong> web, Perfil de Empresa de
              Google y reseñas. Más lento, pero rentable a largo plazo. Ver{" "}
              <Link href="/blog/marketing-local-para-instaladoras-solares" className="text-[#EB0A5C] font-semibold hover:underline">
                marketing local para instaladoras
              </Link>
              .
            </li>
            <li className={li}>
              <strong>Recomendaciones y clientes actuales:</strong> referidos y
              venta de baterías, aerotermia o cargadores a quien ya tiene
              placas.
            </li>
            <li className={li}>
              <strong>Comprar leads a plataformas:</strong> rápido, pero el
              mismo contacto suele venderse a varias instaladoras. Ver{" "}
              <Link href="/blog/leads-exclusivos-o-compartidos-placas-solares" className="text-[#EB0A5C] font-semibold hover:underline">
                leads exclusivos o compartidos
              </Link>
              .
            </li>
          </ol>

          <h2 className={h2}>Leads de placas solares para particulares y para empresas</h2>
          <p className={p}>
            Un lead residencial y un lead de empresa no se captan ni se venden
            igual. Por eso cada campaña se diseña según el cliente que tu
            equipo quiere visitar.
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-left text-[15px] border-collapse">
              <thead>
                <tr className="border-b border-[#ececf0]">
                  <th className="py-3 pr-4 font-bold text-[#14161b]"></th>
                  <th className="py-3 pr-4 font-bold text-[#14161b]">Particulares</th>
                  <th className="py-3 font-bold text-[#14161b]">Empresas</th>
                </tr>
              </thead>
              <tbody className="text-[#3a3d46]">
                <tr className="border-b border-[#f0f0f2]">
                  <td className="py-3 pr-4 font-semibold">Quién decide</td>
                  <td className="py-3 pr-4">La familia, a menudo en pareja</td>
                  <td className="py-3">Gerente, propietario o financiero</td>
                </tr>
                <tr className="border-b border-[#f0f0f2]">
                  <td className="py-3 pr-4 font-semibold">Qué se pregunta</td>
                  <td className="py-3 pr-4">Vivienda, tejado, factura y plazo</td>
                  <td className="py-3">Actividad, consumo, cubierta y decisor</td>
                </tr>
                <tr className="border-b border-[#f0f0f2]">
                  <td className="py-3 pr-4 font-semibold">Qué se agenda</td>
                  <td className="py-3 pr-4">Visita técnica en la vivienda</td>
                  <td className="py-3">Reunión o estudio energético</td>
                </tr>
                <tr className="border-b border-[#f0f0f2]">
                  <td className="py-3 pr-4 font-semibold">Fórmulas</td>
                  <td className="py-3 pr-4">Compra o financiación</td>
                  <td className="py-3">Compra, renting o PPA</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className={p}>
            Más detalle en{" "}
            <Link href="/leads-autoconsumo-empresas" className="text-[#EB0A5C] font-semibold hover:underline">
              leads de autoconsumo para empresas
            </Link>{" "}
            y{" "}
            <Link href="/leads-renting-fotovoltaico" className="text-[#EB0A5C] font-semibold hover:underline">
              leads de renting fotovoltaico
            </Link>
            .
          </p>

          <h2 className={h2}>¿Cuánto cuesta un lead de placas solares?</h2>
          <p className={p}>
            No hay un precio único: cambia según la provincia, si el cliente es
            una vivienda o una empresa y la competencia en la zona. Por eso
            recomendamos fijarse en el <strong>coste por instalación</strong>,
            no en el coste por lead. Con nuestros clientes, Vira Energy redujo
            un 41&nbsp;% su coste por cliente. Calcula tus números con nuestra{" "}
            <Link href="/calculadora-leads-placas-solares" className="text-[#EB0A5C] font-semibold hover:underline">
              calculadora de leads para placas solares
            </Link>{" "}
            o aprende a calcularlo en{" "}
            <Link href="/blog/coste-de-captar-un-cliente-de-autoconsumo" className="text-[#EB0A5C] font-semibold hover:underline">
              cuánto cuesta captar un cliente de autoconsumo
            </Link>
            .
          </p>

          <h2 className={h2}>Cómo elegir un proveedor de leads de placas solares</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-left text-[15px] border-collapse">
              <thead>
                <tr className="border-b border-[#ececf0]">
                  <th className="py-3 pr-4 font-bold text-[#14161b]">Opción</th>
                  <th className="py-3 pr-4 font-bold text-[#14161b]">Ventaja</th>
                  <th className="py-3 font-bold text-[#14161b]">Riesgo</th>
                </tr>
              </thead>
              <tbody className="text-[#3a3d46]">
                <tr className="border-b border-[#f0f0f2]">
                  <td className="py-3 pr-4 font-semibold">Plataformas de leads</td>
                  <td className="py-3 pr-4">Empiezas rápido</td>
                  <td className="py-3">El mismo lead se vende a varias instaladoras</td>
                </tr>
                <tr className="border-b border-[#f0f0f2]">
                  <td className="py-3 pr-4 font-semibold">Agencia generalista</td>
                  <td className="py-3 pr-4">Campañas con tu marca</td>
                  <td className="py-3">No conoce el sector; mide clics, no visitas</td>
                </tr>
                <tr className="border-b border-[#f0f0f2]">
                  <td className="py-3 pr-4 font-semibold">Captación propia</td>
                  <td className="py-3 pr-4">Control total</td>
                  <td className="py-3">Requiere equipo, tiempo y aprendizaje</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold">Agencia especializada en solar</td>
                  <td className="py-3 pr-4">Leads exclusivos, visitas y medición</td>
                  <td className="py-3">Elegir una con casos reales y garantía</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className={p}>
            Antes de decidir, revisa{" "}
            <Link href="/blog/que-pedir-a-una-agencia-de-marketing-para-instaladores-solares" className="text-[#EB0A5C] font-semibold hover:underline">
              qué pedir a una agencia de marketing
            </Link>{" "}
            y conoce nuestra{" "}
            <Link href="/agencia-marketing-placas-solares" className="text-[#EB0A5C] font-semibold hover:underline">
              agencia de marketing para empresas de placas solares
            </Link>
            .
          </p>

          <h2 className={h2}>Leads cualificados, no contactos sueltos</h2>
          <p className={p}>
            El objetivo no es que recibas más formularios, sino que tu equipo
            tenga la agenda llena de visitas técnicas con clientes que quieren
            instalar. Por eso filtramos a los curiosos y solo te llegan
            solicitudes con intención real.
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-left text-[15px] border-collapse">
              <thead>
                <tr className="border-b border-[#ececf0]">
                  <th className="py-3 pr-4 font-bold text-[#14161b]"></th>
                  <th className="py-3 pr-4 font-bold text-[#14161b]">Monq Media</th>
                  <th className="py-3 font-bold text-[#14161b]">Plataforma de leads</th>
                </tr>
              </thead>
              <tbody className="text-[#3a3d46]">
                <tr className="border-b border-[#f0f0f2]">
                  <td className="py-3 pr-4 font-semibold">Exclusividad</td>
                  <td className="py-3 pr-4">Solo para tu empresa</td>
                  <td className="py-3">Varias instaladoras a la vez</td>
                </tr>
                <tr className="border-b border-[#f0f0f2]">
                  <td className="py-3 pr-4 font-semibold">Qué recibes</td>
                  <td className="py-3 pr-4">Leads cualificados y visitas</td>
                  <td className="py-3">Contactos sin filtrar</td>
                </tr>
                <tr className="border-b border-[#f0f0f2]">
                  <td className="py-3 pr-4 font-semibold">Primer contacto</td>
                  <td className="py-3 pr-4">Inmediato, con IA</td>
                  <td className="py-3">Cuando tu equipo pueda</td>
                </tr>
                <tr className="border-b border-[#f0f0f2]">
                  <td className="py-3 pr-4 font-semibold">Tu marca</td>
                  <td className="py-3 pr-4">Campañas con tu marca</td>
                  <td className="py-3">La marca de la plataforma</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold">Garantía</td>
                  <td className="py-3 pr-4">Resultados por contrato</td>
                  <td className="py-3">Pagas por contacto</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className={h2}>IA que contacta tus leads al instante</h2>
          <p className={p}>
            Un lead de placas solares pierde valor cada hora que pasa sin
            respuesta. Implementamos un sistema de inteligencia artificial que
            contacta automáticamente a cada lead en cuanto entra, también en fin
            de semana o fuera de horario, para que no se enfríe. Tu comercial
            recibe el trabajo hecho: un cliente interesado y una visita lista
            para agendar.{" "}
            <Link href="/sistema-ia-contacto-leads" className="text-[#EB0A5C] font-semibold hover:underline">
              Cómo funciona el sistema de IA
            </Link>
            .
          </p>

          <ChatDemo
            caption="En cuanto el cliente deja sus datos, la IA le escribe, confirma que la vivienda encaja y deja la visita técnica en la agenda de tu equipo."
            messages={[
              { from: "ia", text: "¡Hola, Javier! Gracias por tu interés en las placas solares. ¿Es para una vivienda unifamiliar?" },
              { from: "cliente", text: "Sí, un chalet en propiedad" },
              { from: "ia", text: "¿Cuánto pagas de luz al mes, más o menos?" },
              { from: "cliente", text: "Unos 150 € en invierno" },
              { from: "ia", text: "Perfecto, tiene buen potencial de ahorro. ¿Te va bien que un técnico pase el viernes a las 16:00 para ver el tejado?" },
              { from: "cliente", text: "Sí, el viernes me va bien" },
              { from: "ia", text: "¡Hecho! Visita confirmada para el viernes a las 16:00 ✅" },
            ]}
          />

          <h2 className={h2}>Cómo trabajamos</h2>
          <ProcessFlow
            steps={[
              { title: "Análisis de tu empresa", text: "Asesoramiento gratuito y sin compromiso para ver si podemos ayudarte." },
              { title: "Campañas personalizadas", text: "Diseñadas para tu zona y tu negocio, respetando siempre tu marca." },
              { title: "Filtrado y contacto inmediato", text: "Solo pasan los leads con intención real, y la IA los contacta al momento." },
              { title: "Agenda llena", text: "Tus técnicos reciben visitas con clientes que quieren instalar." },
              { title: "Medición y largo plazo", text: "Sabemos qué funciona y optimizamos para cumplir tus objetivos mes a mes." },
            ]}
          />

          <h2 className={h2}>Casos de éxito en el sector solar</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-left text-[15px] border-collapse">
              <thead>
                <tr className="border-b border-[#ececf0]">
                  <th className="py-3 pr-4 font-bold text-[#14161b]">Empresa</th>
                  <th className="py-3 font-bold text-[#14161b]">Resultado con Monq Media</th>
                </tr>
              </thead>
              <tbody className="text-[#3a3d46]">
                <tr className="border-b border-[#f0f0f2]">
                  <td className="py-3 pr-4 font-semibold">Vira Energy</td>
                  <td className="py-3">
                    x3,2 instalaciones cerradas, +400 leads cualificados al mes,
                    -41&nbsp;% coste por cliente y x11 de retorno
                  </td>
                </tr>
                <tr className="border-b border-[#f0f0f2]">
                  <td className="py-3 pr-4 font-semibold">Eco Max Energía</td>
                  <td className="py-3">
                    +30.000&nbsp;€ de beneficio mensual extra; somos su canal nº1
                    de ventas
                  </td>
                </tr>
                <tr className="border-b border-[#f0f0f2]">
                  <td className="py-3 pr-4 font-semibold">Pulso Solar</td>
                  <td className="py-3">+20&nbsp;% de aumento en ventas</td>
                </tr>
                <tr className="border-b border-[#f0f0f2]">
                  <td className="py-3 pr-4 font-semibold">Efistar</td>
                  <td className="py-3">
                    10-15 estudios extra para empresas cada mes en Andalucía
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold">Vadesol y Solarclic</td>
                  <td className="py-3">
                    Más instalaciones y un flujo mensual estable
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className={p}>
            En conjunto, generamos más de 2.000 clientes potenciales al mes y más
            de 9 M€ de facturación para nuestros clientes.{" "}
            <Link href="/casos-de-exito" className="text-[#EB0A5C] font-semibold hover:underline">
              Ver todos los casos de éxito
            </Link>
            .
          </p>

          <RealProof />

          <VideoTestimonials />

          <ProofCta />

          <h2 className={h2}>Leads de placas solares en toda España</h2>
          <p className={p}>
            Trabajamos con instaladoras de todo el país. Tenemos casos de éxito
            en Cataluña, Comunidad Valenciana, Madrid y Andalucía, y adaptamos
            cada campaña a las zonas donde tu equipo puede instalar, para no
            perder visitas fuera de tu radio de trabajo.
          </p>

          <h2 className={h2}>Para quién es</h2>
          <p className={p}>
            Para empresas instaladoras de placas solares y autoconsumo de toda
            España que quieren más instalaciones al mes y un flujo de clientes
            estable, tanto en residencial como en{" "}
            <Link href="/leads-autoconsumo-empresas" className="text-[#EB0A5C] font-semibold hover:underline">
              autoconsumo para empresas
            </Link>
            ,{" "}
            <Link href="/leads-baterias-solares" className="text-[#EB0A5C] font-semibold hover:underline">
              baterías solares
            </Link>{" "}
            y{" "}
            <Link href="/leads-renting-fotovoltaico" className="text-[#EB0A5C] font-semibold hover:underline">
              renting fotovoltaico para empresas
            </Link>
            . También trabajamos con empresas de{" "}
            <Link href="/leads-aerotermia" className="text-[#EB0A5C] font-semibold hover:underline">
              aerotermia
            </Link>{" "}
            ,{" "}
            <Link href="/leads-cargadores-coche-electrico" className="text-[#EB0A5C] font-semibold hover:underline">
              cargadores de coche eléctrico
            </Link>{" "}
            y{" "}
            <Link href="/leads-ahorro-factura-luz" className="text-[#EB0A5C] font-semibold hover:underline">
              ahorro en la factura de luz
            </Link>
            .
          </p>

          <RelatedPosts
            title="Guías para instaladores"
            slugs={["como-cualificar-un-lead-de-placas-solares", "leads-exclusivos-o-compartidos-placas-solares", "por-que-fallan-las-campanas-de-una-instaladora-solar"]}
          />

          <h2 className={h2}>Preguntas frecuentes</h2>
          <div className="space-y-6 mb-12">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="text-[18px] font-bold text-[#14161b] mb-2">{f.q}</h3>
                <p className={p}>{f.a}</p>
              </div>
            ))}
          </div>

          <Testimonials />

          <div className="rounded-[24px] bg-[#0f1015] text-white px-6 py-8 sm:px-10 sm:py-10">
            <p className="text-[22px] sm:text-[26px] font-extrabold mb-3">
              ¿Quieres la agenda de tus técnicos llena de visitas?
            </p>
            <p className="text-[#c9ccd3] mb-6">
              Asesoramiento gratuito y 100% sin compromiso. Garantía de resultados por contrato.
            </p>
            <Link
              href="/estudio"
              className="inline-flex items-center px-[22px] py-[12px] rounded-full bg-[#EB0A5C] text-white text-[15px] font-bold hover:bg-[#c40a4d] transition-colors"
            >
              Pide tu estudio gratuito
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
