import Image from "next/image";
import { h2 } from "@/app/components/ContentPage";

// Capturas reales de agendas, CRM y conversaciones de instaladoras clientes.
// Los datos personales (nombres, teléfonos, URL y logos) están ocultos.
const SHOTS = [
  {
    src: "/pruebas/agenda-visitas-semana.webp",
    w: 2000,
    h: 1272,
    alt: "Agenda semanal de una instaladora cliente con 17 visitas fotovoltaicas",
    caption: "Una semana de agenda de una instaladora cliente: 17 visitas fotovoltaicas.",
    wide: true,
  },
  {
    src: "/pruebas/crm-cifras-instaladora.webp",
    w: 930,
    h: 708,
    alt: "Panel del CRM de una instaladora cliente con 30 instalaciones cerradas y 314.647 euros facturados",
    caption: "El CRM de una instaladora cliente, enviado por WhatsApp: 30 instalaciones cerradas y 314.647 € facturados.",
    wide: true,
  },
  {
    src: "/pruebas/agenda-mensual-instaladora.webp",
    w: 782,
    h: 1668,
    alt: "Calendario mensual de visitas y ventas de una instaladora cliente",
    caption: "«Esas son las visitas cerradas y ventas. Todo está muy filtrado.»",
  },
  {
    src: "/pruebas/crm-visitas-agendadas.webp",
    w: 616,
    h: 1432,
    alt: "Panel de visitas agendadas con estado y confirmación",
    caption: "Visitas agendadas con su estado y la confirmación enviada al cliente.",
  },
];

export default function RealProof() {
  return (
    <section aria-label="Pruebas reales" className="my-10">
      <h2 className={h2}>Pruebas reales, no promesas</h2>
      <p className="text-[16px] leading-[1.7] text-[#3a3d47] mb-6">
        Capturas de agendas, CRM y conversaciones de instaladoras que trabajan
        con nosotros. Hemos ocultado los datos personales de sus clientes.
      </p>
      <div className="grid grid-cols-2 gap-4">
        {SHOTS.map((s) => (
          <figure key={s.src} className={s.wide ? "col-span-2" : ""}>
            <a
              href={s.src}
              target="_blank"
              rel="noopener"
              className={`block relative overflow-hidden rounded-2xl border border-[#ececf0] bg-[#fafafb] ${
                s.wide ? "" : "aspect-[3/4]"
              }`}
            >
              <Image
                src={s.src}
                alt={s.alt}
                width={s.w}
                height={s.h}
                sizes="(max-width: 760px) 100vw, 700px"
                className={s.wide ? "w-full h-auto" : "absolute inset-0 w-full h-full object-cover object-top"}
              />
            </a>
            <figcaption className="text-[14px] text-[#5b5f6b] mt-2 leading-snug">{s.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
