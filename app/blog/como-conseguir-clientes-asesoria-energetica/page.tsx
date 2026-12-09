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

const post = getPost("como-conseguir-clientes-asesoria-energetica");
const URL = postUrl(post);

export const metadata: Metadata = postMetadata(post);

const faqs: Faq[] = [
  {
    q: "¿Cómo consigue clientes una asesoría energética?",
    a: "Con campañas dirigidas a empresas de su zona y sector, un formulario que pida la factura o el gasto eléctrico, contacto rápido para revisar esa factura y una propuesta que muestre el ahorro con los datos del propio cliente.",
  },
  {
    q: "¿Qué empresas necesitan una asesoría energética?",
    a: "Sobre todo las que tienen un gasto eléctrico relevante: industria, hostelería, comercios, oficinas, explotaciones agrícolas o comunidades de propietarios. Cuanto más alta la factura, más fácil es demostrar el valor de la revisión.",
  },
  {
    q: "¿Qué debe pedir el formulario a una empresa?",
    a: "Actividad, gasto mensual aproximado o la factura, comercializadora actual, número de suministros y quién decide. Con eso el asesor llega a la llamada con una primera idea del ahorro.",
  },
  {
    q: "¿Qué argumento convence más a una empresa?",
    a: "Un ahorro calculado sobre su factura real: potencia contratada, tarifa, excesos y penalizaciones. Una cifra concreta sobre sus datos genera más confianza que cualquier promesa genérica.",
  },
  {
    q: "¿Se puede ofrecer algo más después de optimizar la tarifa?",
    a: "Sí. Tras revisar la factura, muchas empresas se interesan por el autoconsumo con placas solares, el renting fotovoltaico o la mejora de la climatización. La asesoría abre la puerta a esos proyectos.",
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
      crumb="Clientes de asesoría energética"
      parent={{ name: "Blog", href: "/blog" }}
      eyebrow="Blog · Ahorro energético"
      title={post.title}
      updated={post.updated ?? post.date}
      updatedLabel={post.updatedLabel ?? post.dateLabel}
      summary={
        <>
          una asesoría energética consigue clientes empresa cuando{" "}
          <strong>
            llega al decisor, pide la factura desde el primer contacto y
            enseña el ahorro con sus propios datos
          </strong>
          . La revisión de la factura es la puerta de entrada; el contrato
          llega con una propuesta concreta y un buen seguimiento.
        </>
      }
      faqs={faqs}
      ctaTitle="¿Quieres más empresas que quieren bajar su factura de luz?"
    >
      <h2 className={h2}>Qué vende de verdad una asesoría energética</h2>
      <p className={p}>
        Una empresa no contrata «asesoría»: contrata pagar menos luz sin
        perder tiempo en entender su factura. Tu oferta debe resumirse en una
        frase: revisamos tu factura y te decimos cuánto puedes ahorrar, sin
        compromiso. Todo lo demás (potencia, tarifa, excesos, contratos) es
        cómo lo consigues.
      </p>

      <h2 className={h2}>A qué empresas dirigirse</h2>
      <Table
        head={["Tipo de empresa", "Por qué le interesa", "Qué preguntar"]}
        rows={[
          ["Industria y talleres", "Factura alta y potencia mal ajustada", "Gasto mensual y horario de trabajo"],
          ["Hostelería y alojamientos", "Consumo alto todo el año", "Número de locales y suministros"],
          ["Comercios y supermercados", "Frío y climatización en horario comercial", "Potencia contratada y tarifa"],
          ["Oficinas y despachos", "Ahorro sencillo y rápido de explicar", "Quién paga la factura y quién decide"],
          ["Explotaciones agrícolas", "Bombeos y consumos estacionales", "Meses de mayor consumo"],
        ]}
      />

      <h2 className={h2}>De la factura a la propuesta</h2>
      <ol className="list-decimal pl-6 space-y-3 mb-4">
        <li className={li}>
          <strong>Pide la factura en el formulario</strong> o en el primer
          contacto: es la mejor señal de intención.
        </li>
        <li className={li}>
          <strong>Contacta en minutos:</strong> la empresa tiene la factura
          delante y el problema en la cabeza. Ver{" "}
          <Link href="/blog/por-que-se-enfrian-los-leads-de-placas-solares" className={a}>
            por qué se enfrían los leads
          </Link>
          .
        </li>
        <li className={li}>
          <strong>Analiza potencia, tarifa y penalizaciones</strong> antes de
          la reunión.
        </li>
        <li className={li}>
          <strong>Presenta el ahorro con sus datos</strong> al decisor, por
          escrito.
        </li>
        <li className={li}>
          <strong>Haz seguimiento</strong> hasta la firma y ofrece revisiones
          periódicas.
        </li>
      </ol>

      <h2 className={h2}>Canales para captar empresas</h2>
      <Table
        head={["Canal", "Qué aporta", "A qué prestar atención"]}
        rows={[
          ["Google", "Empresas que ya buscan ahorrar en su factura", "Separar búsquedas de hogares y de empresas"],
          ["Facebook, Instagram y LinkedIn", "Llegar a gerentes y autónomos de tu zona", "Formulario con preguntas para empresas"],
          ["Clientes actuales", "Recomendaciones de otras empresas", "Pedir referencias tras el primer ahorro"],
          ["Instaladoras y gestorías", "Acuerdos de colaboración", "Reparto claro de clientes y comisiones"],
        ]}
      />

      <h2 className={h2}>Más allá de la tarifa: autoconsumo y renting</h2>
      <p className={p}>
        Una asesoría que ya conoce el consumo de la empresa está en la mejor
        posición para proponer placas solares. Si la empresa no quiere
        invertir, el renting encaja. Lo explicamos en{" "}
        <Link href="/blog/como-vender-autoconsumo-a-empresas" className={a}>
          cómo vender autoconsumo a empresas
        </Link>{" "}
        y{" "}
        <Link href="/blog/como-vender-renting-fotovoltaico-a-empresas" className={a}>
          cómo vender renting fotovoltaico
        </Link>
        .
      </p>

      <h2 className={h2}>Cómo ayudamos en Monq Media</h2>
      <p className={p}>
        Captamos{" "}
        <Link href="/leads-ahorro-factura-luz" className={a}>
          leads de ahorro en factura de luz
        </Link>{" "}
        para asesorías energéticas, comercializadoras y comparadores:
        campañas con tu marca, empresas cualificadas con su factura y
        contactadas al momento. Si tu cliente es sobre todo el hogar, mira
        también{" "}
        <Link href="/blog/como-captar-clientes-comercializadora-de-luz" className={a}>
          cómo captar clientes para una comercializadora de luz
        </Link>
        .
      </p>
      <RelatedPosts slug={post.slug} />
    </ContentPage>
  );
}
