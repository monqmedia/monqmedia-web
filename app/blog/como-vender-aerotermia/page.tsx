import type { Metadata } from "next";
import Link from "next/link";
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

const post = getPost("como-vender-aerotermia");
const URL = postUrl(post);

export const metadata: Metadata = postMetadata(post);

const faqs: Faq[] = [
  {
    q: "¿Cuál es el mejor argumento para vender aerotermia?",
    a: "El ahorro frente al sistema actual del cliente, explicado con su propio gasto en gas, gasóleo o electricidad, junto al confort: calefacción, refrigeración y agua caliente con un solo equipo. Un cálculo con sus datos convence más que cualquier promesa genérica.",
  },
  {
    q: "¿A qué clientes conviene ofrecer aerotermia?",
    a: "A viviendas y negocios con una caldera antigua o un sistema caro de calefacción, a reformas y obra nueva, y a clientes que ya tienen o quieren placas solares, porque la aerotermia aprovecha la electricidad que producen.",
  },
  {
    q: "¿Qué objeciones aparecen al vender aerotermia?",
    a: "Las más habituales son el precio de la instalación, el miedo a que no caliente bien, dudas sobre el consumo eléctrico, el ruido de la unidad exterior y el espacio necesario. Se responden con una visita técnica, un dimensionado correcto y ejemplos de instalaciones parecidas.",
  },
  {
    q: "¿Cómo se consiguen clientes de aerotermia?",
    a: "Con campañas en tu zona dirigidas a viviendas y negocios con calefacción de gas o gasóleo, formularios que pregunten por el sistema actual y el plazo, contacto en minutos y una visita técnica agendada antes de que el cliente pida otro presupuesto.",
  },
  {
    q: "¿Se puede vender aerotermia junto con placas solares?",
    a: "Sí, y suele ser una buena propuesta: las placas producen electricidad durante el día y la aerotermia la consume para climatizar y calentar agua. Ofrecer ambas sube el valor de cada cliente.",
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
      crumb="Vender aerotermia"
      parent={{ name: "Blog", href: "/blog" }}
      eyebrow="Blog · Aerotermia"
      title={post.title}
      updated={post.updated ?? post.date}
      updatedLabel={post.updatedLabel ?? post.dateLabel}
      summary={
        <>
          para vender aerotermia hay que{" "}
          <strong>
            hablar del ahorro con el gasto real del cliente, resolver sus dudas
            en una visita técnica y hacer seguimiento del presupuesto
          </strong>
          . El cliente no compra una bomba de calor: compra pagar menos y estar
          a gusto en casa o en su negocio.
        </>
      }
      faqs={faqs}
      ctaTitle="¿Quieres más visitas técnicas de aerotermia?"
    >
      <h2 className={h2}>Qué compra de verdad el cliente de aerotermia</h2>
      <p className={p}>
        La aerotermia es una bomba de calor que toma energía del aire para dar
        calefacción, refrigeración y agua caliente. Pero el cliente no decide
        por la tecnología: decide porque su caldera está vieja, porque el gas o
        el gasóleo le sale caro o porque quiere un sistema más cómodo. Tu venta
        empieza por entender cuál de esos motivos tiene.
      </p>

      <h2 className={h2}>A quién dirigirse</h2>
      <Table
        head={["Perfil", "Por qué le interesa", "Qué preguntar"]}
        rows={[
          ["Vivienda con caldera de gas o gasóleo", "Gasto alto en calefacción y agua caliente", "Edad de la caldera y gasto anual"],
          ["Reforma u obra nueva", "Es el momento de elegir sistema", "Plazos de la obra y tipo de emisores"],
          ["Cliente con placas solares", "Aprovecha la electricidad que produce", "Potencia instalada y consumo"],
          ["Negocio (oficina, comercio, hotel)", "Reducir el gasto en climatización", "Quién decide y horario de uso"],
        ]}
      />

      <h2 className={h2}>Los argumentos que cierran</h2>
      <ul className="list-disc pl-6 space-y-3 mb-4">
        <li className={li}>
          <strong>Ahorro con sus números:</strong> pide su gasto actual y
          compáralo con el consumo estimado del equipo. Sin datos, el ahorro
          suena a promesa.
        </li>
        <li className={li}>
          <strong>Un solo equipo para todo:</strong> calefacción,
          refrigeración y agua caliente, sin depender del gas ni del gasóleo.
        </li>
        <li className={li}>
          <strong>Combinación con placas solares:</strong> si el cliente ya
          produce su electricidad, la aerotermia la aprovecha. Ver{" "}
          <Link href="/blog/vender-aerotermia-y-cargadores-a-clientes-de-placas-solares" className={a}>
            cómo vender aerotermia a tus clientes de placas solares
          </Link>
          .
        </li>
        <li className={li}>
          <strong>Ayudas disponibles:</strong> si hay ayudas o deducciones
          aplicables en su caso, explícalas con prudencia y sin prometer
          importes. Más en{" "}
          <Link href="/blog/ayudas-placas-solares-como-argumento-de-venta" className={a}>
            las ayudas como argumento de venta
          </Link>
          .
        </li>
      </ul>

      <h2 className={h2}>Objeciones habituales y cómo responderlas</h2>
      <Table
        head={["Objeción", "Respuesta"]}
        rows={[
          ["«Es muy cara»", "Compara la inversión con lo que gasta cada año en calefacción y agua caliente"],
          ["«¿Calentará bien en invierno?»", "Explica el dimensionado en la visita técnica y enseña instalaciones parecidas"],
          ["«Subirá mi factura de luz»", "Muestra el balance completo: sube la luz, pero desaparece el gas o el gasóleo"],
          ["«¿Hace ruido?»", "Explica dónde irá la unidad exterior y cómo se coloca"],
          ["«Me lo tengo que pensar»", "Agenda ya la siguiente llamada y envía el presupuesto por escrito"],
        ]}
      />
      <p className={p}>
        Muchas de estas objeciones son las mismas que en el autoconsumo. Más
        respuestas en{" "}
        <Link href="/blog/objeciones-cliente-placas-solares" className={a}>
          objeciones del cliente de placas solares
        </Link>
        .
      </p>

      <h2 className={h2}>La visita técnica: donde se gana la venta</h2>
      <ol className="list-decimal pl-6 space-y-3 mb-4">
        <li className={li}>
          <strong>Llega con los datos del formulario:</strong> sistema actual,
          superficie, plazo y si tiene placas solares.
        </li>
        <li className={li}>
          <strong>Revisa la vivienda o el local:</strong> emisores, espacio
          para el equipo y ubicación de la unidad exterior.
        </li>
        <li className={li}>
          <strong>Habla con quien decide:</strong> la familia completa o el
          gerente del negocio.
        </li>
        <li className={li}>
          <strong>Deja fecha para el presupuesto</strong> y para la llamada de
          repaso.
        </li>
      </ol>

      <h2 className={h2}>Seguimiento del presupuesto</h2>
      <p className={p}>
        La aerotermia es una decisión meditada: el cliente compara y consulta.
        Llama a los pocos días para resolver dudas, vuelve a contactar si no
        hay respuesta y ofrece una segunda visita si hace falta. Un buen{" "}
        <Link href="/blog/seguimiento-de-presupuestos-de-placas-solares" className={a}>
          seguimiento de presupuestos
        </Link>{" "}
        y un{" "}
        <Link href="/sistema-ia-contacto-leads" className={a}>
          sistema de IA de contacto de leads
        </Link>{" "}
        evitan que los presupuestos se queden en el cajón.
      </p>

      <h2 className={h2}>Cómo ayudamos en Monq Media</h2>
      <p className={p}>
        Captamos{" "}
        <Link href="/leads-aerotermia" className={a}>
          leads de aerotermia
        </Link>{" "}
        exclusivos, con tu marca, cualificados por sistema actual, plazo y tipo
        de vivienda o negocio, y con la visita técnica agendada. Si también
        instalas placas solares, mira nuestros{" "}
        <Link href="/leads-placas-solares" className={a}>
          leads de placas solares
        </Link>{" "}
        y nuestros{" "}
        <Link href="/casos-de-exito" className={a}>
          casos de éxito
        </Link>
        .
      </p>
      <RelatedPosts slug={post.slug} />
    </ContentPage>
  );
}
