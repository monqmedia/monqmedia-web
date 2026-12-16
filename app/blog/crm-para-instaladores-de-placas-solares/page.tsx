import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import ContentPage, {
  Table,
  a,
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  h2,
  li,
  p,
  type Faq,
} from "@/app/components/ContentPage";
import { getPost, postMetadata, postUrl } from "../posts";
import RelatedPosts from "../RelatedPosts";

const post = getPost("crm-para-instaladores-de-placas-solares");
const URL = postUrl(post);

export const metadata: Metadata = postMetadata(post);

const faqs: Faq[] = [
  {
    q: "¿Necesita un CRM una instaladora de placas solares pequeña?",
    a: "Sí, en cuanto recibe leads de forma regular. Una hoja de cálculo sirve al principio, pero no avisa, no programa seguimientos y hace que los contactos se pierdan cuando hay volumen.",
  },
  {
    q: "¿Qué es lo más importante de un CRM para energía solar?",
    a: "Que los leads entren solos desde las campañas, que se contacten al momento y que cada uno tenga siempre un siguiente paso: llamada, visita técnica, presupuesto o seguimiento.",
  },
  {
    q: "¿Un CRM sustituye al comercial?",
    a: "No. Le quita tareas repetitivas y le da orden. Con un sistema de IA conectado, el primer contacto y los recordatorios se automatizan y el comercial se dedica a las visitas y al cierre.",
  },
  {
    q: "¿Cómo elijo un CRM para mi empresa de energía solar?",
    a: "Prioriza que se conecte con tus formularios y anuncios, que tenga agenda para las visitas técnicas, recordatorios y tareas de seguimiento, que se use bien desde el móvil y que permita medir el origen de cada instalación. Más vale uno sencillo que el equipo use que uno completo que nadie actualiza.",
  },
  {
    q: "¿Qué métricas debería mostrar?",
    a: "Leads recibidos, tiempo hasta el primer contacto, visitas técnicas agendadas, presupuestos enviados, instalaciones cerradas y coste por instalación por cada fuente.",
  },
  {
    q: "¿Qué es un CRM para energía solar?",
    a: "Es el programa donde una empresa de placas solares, autoconsumo o aerotermia registra cada cliente potencial y su estado: lead nuevo, contactado, visita técnica, presupuesto, firmado o caído. Sirve para no perder ninguna oportunidad y saber qué campañas traen instalaciones.",
  },
  {
    q: "¿Qué tipo de CRM usan las instaladoras solares?",
    a: "Hay tres opciones: un CRM genérico adaptado con etapas propias, un CRM específico del sector o uno hecho a medida. Cualquiera sirve si recibe los leads solo, tiene agenda de visitas y el equipo lo usa a diario.",
  },
];

const jsonLd = [
  articleJsonLd({
    title: post.title,
    description: post.description,
    url: URL,
    published: post.date,
    modified: post.updated,
  }),
  faqJsonLd(faqs),
  breadcrumbJsonLd(post.title, URL, { name: "Blog", href: "/blog" }),
];

export default function Article() {
  return (
    <ContentPage
      jsonLd={jsonLd}
      crumb="CRM para instaladores"
      parent={{ name: "Blog", href: "/blog" }}
      eyebrow="Blog · Ventas"
      title={post.title}
      updated={post.updated ?? post.date}
      updatedLabel={post.updatedLabel ?? post.dateLabel}
      summary={
        <>
          un buen CRM para instaladores de placas solares{" "}
          <strong>recibe los leads automáticamente, avisa para contactarlos
          al momento, organiza la agenda de visitas técnicas y programa el
          seguimiento de cada presupuesto</strong>. Más que el programa
          concreto, importa que ningún cliente potencial se quede sin
          siguiente paso.
        </>
      }
      faqs={faqs}
      ctaTitle="¿Quieres un sistema que llene tu agenda de visitas?"
    >
      <h2 className={h2}>Qué es un CRM para energía solar</h2>
      <p className={p}>
        Un <strong>CRM para energía solar</strong> es la herramienta donde una
        instaladora de placas solares registra cada cliente potencial y en qué
        punto está: lead nuevo, contactado, visita técnica, presupuesto,
        firmado o caído. Su trabajo es que ninguna solicitud se quede sin
        respuesta y que sepas qué campaña trae instalaciones, no solo
        contactos.
      </p>

      <div
        aria-label="Etapas de un lead en el CRM de una instaladora"
        className="my-8 rounded-[24px] bg-[#0f1015] px-5 py-6 sm:px-7"
      >
        <p className="text-[12px] font-bold tracking-[0.16em] uppercase text-[#ff8fbb] mb-4">
          El recorrido de un lead en el CRM
        </p>
        <ol className="flex flex-wrap items-center gap-2 text-[14px] font-semibold">
          {["Lead nuevo", "Contactado", "Visita técnica", "Presupuesto", "Firmado"].map((e, i) => (
            <li key={e} className="flex items-center gap-2">
              <span className={`rounded-full px-3 py-1.5 ${i === 4 ? "bg-[#EB0A5C] text-white" : "bg-[#24262f] text-white"}`}>{e}</span>
              {i < 4 && <span aria-hidden className="text-[#ff8fbb]">→</span>}
            </li>
          ))}
        </ol>
        <p className="text-[14px] text-[#c9ccd3] mt-4">
          Cada etapa tiene un siguiente paso con fecha. Los que no avanzan pasan
          a <strong className="text-white">caídos</strong> con el motivo, para
          aprender de ellos.
        </p>
      </div>

      <h2 className={h2}>Funciones imprescindibles</h2>
      <Table
        head={["Función", "Para qué sirve en una empresa fotovoltaica"]}
        rows={[
          ["Entrada automática de leads", "Que cada solicitud de presupuesto llegue al instante, sin copiar datos"],
          ["Aviso y contacto inmediato", "Llamar o escribir antes de que el cliente hable con otra instaladora"],
          ["Etapas del proceso", "Ver quién está pendiente de visita, de presupuesto o de firma"],
          ["Agenda de visitas técnicas", "Asignar visitas por zona y técnico sin solapes"],
          ["Seguimientos programados", "Que ningún presupuesto se quede olvidado"],
          ["Origen de cada lead", "Saber qué campaña trae instalaciones y no solo contactos"],
        ]}
      />

      <h2 className={h2}>Cómo elegir un CRM para energía solar</h2>
      <Table
        head={["Criterio", "Qué comprobar"]}
        rows={[
          ["Integraciones", "Que reciba leads de tu web, Google y Meta sin copiar datos"],
          ["Agenda", "Calendario de visitas técnicas por técnico y zona"],
          ["Automatización", "Recordatorios, tareas de seguimiento y avisos de leads nuevos"],
          ["Móvil", "Que los técnicos y comerciales lo usen desde el teléfono"],
          ["Informes", "Coste por instalación y origen de cada cliente"],
          ["Sencillez", "Que el equipo lo use de verdad desde el primer día"],
        ]}
      />

      <h2 className={h2}>Qué apuntar según el servicio</h2>
      <Table
        head={["Servicio", "Datos clave del lead en el CRM"]}
        rows={[
          ["Placas solares para viviendas", "Tipo de vivienda, tejado propio, factura mensual"],
          ["Autoconsumo para empresas", "Actividad, consumo, cubierta y quién decide"],
          ["Renting fotovoltaico", "Nave propia o alquilada, factura y plazo"],
          ["Aerotermia", "Sistema actual de calefacción y superficie"],
          ["Ahorro en la factura de luz", "Factura adjunta, potencia y tarifa actual"],
        ]}
      />
      <p className={p}>
        Cómo captamos cada tipo de cliente:{" "}
        <Link href="/leads-placas-solares" className={a}>placas solares</Link>,{" "}
        <Link href="/leads-autoconsumo-empresas" className={a}>autoconsumo para empresas</Link>,{" "}
        <Link href="/leads-renting-fotovoltaico" className={a}>renting fotovoltaico</Link>,{" "}
        <Link href="/leads-aerotermia" className={a}>aerotermia</Link> y{" "}
        <Link href="/leads-ahorro-factura-luz" className={a}>ahorro en la factura de luz</Link>.
      </p>

      <h2 className={h2}>Así se ve en la práctica</h2>
      <p className={p}>
        Dos capturas reales de instaladoras que trabajan con nosotros (con los
        datos personales ocultos): el panel de cifras de una de ellas y la
        lista de visitas agendadas, cada una con su estado y la confirmación
        enviada al cliente.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-[1.6fr_1fr] gap-4 my-6">
        <figure>
          <Image
            src="/pruebas/crm-cifras-instaladora.webp"
            alt="Panel de CRM de una instaladora cliente con 30 instalaciones cerradas y 314.647 euros facturados"
            width={930}
            height={708}
            sizes="(max-width: 640px) 100vw, 420px"
            className="w-full h-auto rounded-2xl border border-[#ececf0]"
          />
          <figcaption className="text-[14px] text-[#5b5f6b] mt-2">
            30 instalaciones cerradas y 314.647 € facturados, según su CRM.
          </figcaption>
        </figure>
        <figure>
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#ececf0]">
            <Image
              src="/pruebas/crm-visitas-agendadas.webp"
              alt="Lista de visitas agendadas en un CRM con estado pendiente o confirmada"
              width={616}
              height={1432}
              sizes="(max-width: 640px) 100vw, 260px"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
          </div>
          <figcaption className="text-[14px] text-[#5b5f6b] mt-2">
            Visitas agendadas con estado y confirmación.
          </figcaption>
        </figure>
      </div>

      <h2 className={h2}>Errores habituales al usar un CRM</h2>
      <ul className="list-disc pl-6 space-y-3 mb-4">
        <li className={li}>
          <strong>Tenerlo pero no usarlo:</strong> si el equipo sigue con
          libretas y WhatsApp personal, el CRM solo muestra datos viejos.
        </li>
        <li className={li}>
          <strong>Demasiados campos:</strong> cuanto más largo es registrar
          un lead, menos se registra.
        </li>
        <li className={li}>
          <strong>No medir hasta la instalación:</strong> sin datos de
          cierre no sabes cuánto cuesta cada cliente. Ver{" "}
          <Link href="/blog/coste-de-captar-un-cliente-de-autoconsumo" className={a}>
            cuánto cuesta captar un cliente de autoconsumo
          </Link>
          .
        </li>
        <li className={li}>
          <strong>Contacto manual y tardío:</strong> el CRM avisa, pero si
          nadie llama hasta el día siguiente, el lead se enfría. Lee{" "}
          <Link href="/blog/por-que-se-enfrian-los-leads-de-placas-solares" className={a}>
            por qué se enfrían los leads de placas solares
          </Link>
          .
        </li>
      </ul>

      <h2 className={h2}>CRM + IA: el contacto que no espera</h2>
      <p className={p}>
        El salto de verdad llega al conectar el CRM con un sistema de IA que
        llama y escribe por WhatsApp a cada lead en cuanto entra, lo
        cualifica y agenda la visita técnica en el calendario del equipo,
        también por la noche y en fin de semana. Lo explicamos en{" "}
        <Link href="/sistema-ia-contacto-leads" className={a}>
          sistema de IA de contacto de leads
        </Link>{" "}
        y en{" "}
        <a href="https://ia.monqmedia.com" className={a}>
          MONQ &amp;IA
        </a>
        .
      </p>

      <h2 className={h2}>Cómo ayudamos en Monq Media</h2>
      <p className={p}>
        Captamos{" "}
        <Link href="/leads-placas-solares" className={a}>
          leads cualificados para empresas de placas solares
        </Link>{" "}
        de toda España y los entregamos con el contacto ya hecho y la visita
        agendada. Mira cómo lo hemos hecho en nuestros{" "}
        <Link href="/casos-de-exito" className={a}>
          casos de éxito
        </Link>{" "}
        y cómo organizar el día a día en{" "}
        <Link href="/blog/como-llenar-la-agenda-de-visitas-de-tus-tecnicos" className={a}>
          cómo llenar la agenda de tus técnicos
        </Link>
        .
      </p>
      <RelatedPosts slug={post.slug} />
    </ContentPage>
  );
}
