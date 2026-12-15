import VideoCard from "@/app/components/VideoCard";
import { h2 } from "@/app/components/ContentPage";

// Testimonios en vídeo de clientes reales (los mismos que en la home).
const VIDEOS = [
  {
    company: "Solar Clic",
    headline: "10-12 instalaciones mensuales de forma estable",
    quote: <>&ldquo;Desde que colaboramos con Monq Media, gracias a sus campañas de leads en redes sociales, hemos pasado <strong>de 6-8 instalaciones mensuales a una media de 10-12 de manera constante</strong>. Recomendamos sus servicios.&rdquo;</>,
    person: "Antonio — CEO de Solarclic.es",
    initials: "A",
    cover: "/duo-solarclic.png",
    videoId: "1wIVs2OCoBc",
    videoSrc: "/videos/solarclic.mp4",
  },
  {
    company: "Vadesol Insular",
    headline: "De la incertidumbre a proyectos constantes",
    quote: <>&ldquo;Antes tenía mucha incertidumbre porque me llegaban pocos clientes, desde que trabajo con ellos me va muy bien, sé que todos los meses voy a tener bastantes clientes potenciales y <strong>he crecido en las instalaciones un 60%.</strong>&rdquo;</>,
    person: "Sergio — CEO de Vadesolinsular.es",
    initials: "S",
    cover: "/duo-vadesol.png",
    videoId: "LEpVk_4VwG8",
    videoSrc: "/videos/vadesol.mp4",
  },
];

export default function VideoTestimonials() {
  return (
    <section aria-label="Testimonios en vídeo">
      <h2 className={h2}>Lo que dicen nuestros clientes</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
        {VIDEOS.map((v) => (
          <VideoCard key={v.company} {...v} playRight />
        ))}
      </div>
    </section>
  );
}
