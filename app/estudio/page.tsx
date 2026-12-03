import type { Metadata } from "next";
import Image from "next/image";
import FormSection from "./FormSection";
import { CaseCard, ReviewCard } from "@/app/components/casos/CaseCard";
import { REVIEWS, VIDEO_CASES, VIRA_CASE } from "@/app/components/casos/data";
import MetaPixel from "./MetaPixel";


export const metadata: Metadata = {
  title: "Estudio gratuito para tu instaladora",
  description:
    "Recibe un estudio gratuito de captación de clientes para tu empresa de placas solares y energías renovables. Elige día y hora en un minuto.",
  alternates: { canonical: "/estudio" },
  robots: { index: false, follow: true },
};

const CASES = [VIRA_CASE, ...VIDEO_CASES];

function CtaButton({ className = "" }: { className?: string }) {
  return (
    <a
      href="#formulario"
      className={`inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#437EEF] px-8 py-4 text-[16px] font-bold text-white shadow-[0_14px_32px_-12px_rgba(67,126,239,.75)] hover:bg-[#2F66D6] transition-colors ${className}`}
    >
      Recibe tu estudio online gratuito
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h13" /><path d="M12 5l7 7-7 7" /></svg>
    </a>
  );
}

export default function EstudioPage() {
  return (
    <div className="bg-white">
      <MetaPixel />
      <main>
        {/* ===== HERO ===== */}
        <section className="relative overflow-hidden px-4 sm:px-8 pt-8 sm:pt-10 pb-2 sm:pb-4">
          <div
            className="absolute pointer-events-none"
            style={{ top: "-160px", left: "50%", transform: "translateX(-50%)", width: "820px", height: "520px", borderRadius: "50%", background: "radial-gradient(circle, rgba(67,126,239,.09), transparent 70%)" }}
          />
          <div className="relative max-w-[760px] mx-auto text-center">
            <div className="flex justify-center items-center gap-2.5">
              <Image src="/monq-icon-black.png" alt="" width={30} height={30} />
              <span className="text-[17px] font-extrabold tracking-[0.04em] uppercase">monq media</span>
            </div>

            <div className="mt-8 inline-block max-w-full rounded-2xl sm:rounded-full border border-[#C9DAFC] bg-[#F2F6FF] px-3.5 sm:px-4 py-1.5 sm:py-2">
              <span className="text-[11.5px] sm:text-[13px] leading-[1.55] font-bold tracking-[0.02em] sm:tracking-[0.06em] uppercase text-[#2F66D6]">
                {/* punto en línea con el texto: queda junto a la primera palabra y centrado en la línea */}
                <span className="relative inline-flex w-2 h-2 mr-2 align-middle -translate-y-px">
                  <span className="absolute inset-0 rounded-full bg-[#437EEF] animate-ping opacity-60" />
                  <span className="relative w-2 h-2 rounded-full bg-[#437EEF] animate-pulse" />
                </span>
                Para empresas de fotovoltaica ☀️
              </span>
            </div>

            <h1 className="mt-5 text-[32px] sm:text-[46px] lg:text-[54px] leading-[1.04] tracking-[-0.035em] font-extrabold text-[#14161b] text-balance">
              Te ayudamos a <span className="text-[#437EEF]">duplicar tus instalaciones</span> en menos de 60 días
            </h1>

            <div className="mt-5 flex items-center justify-center gap-2 text-[14px] text-[#52575f]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#437EEF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 17l6-6 4 4 6-7M14 8h6v6" /></svg>
              <span><strong className="text-[#14161b]">+9M€</strong> facturados para nuestros clientes</span>
            </div>
          </div>
        </section>

        {/* ===== FORMULARIO + CASO DE ÉXITO ===== */}
        <section id="formulario" className="scroll-mt-6 px-4 sm:px-8 py-10 sm:py-14">
          <div className="max-w-[1080px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 lg:gap-14 items-start">
            <FormSection />

            <aside className="lg:pt-2 flex flex-col">
              <div className="text-[12px] font-bold tracking-[0.16em] uppercase text-[#8a8f99] mb-3 text-center lg:text-left">Casos de éxito</div>
              {REVIEWS.map((r, i) => (
                <ReviewCard key={r.name} r={r} className={i < REVIEWS.length - 1 ? "mb-4" : ""} />
              ))}
            </aside>
          </div>
        </section>

        {/* ===== TESTIMONIOS EN VÍDEO ===== */}
        <section className="px-4 sm:px-8 py-12 sm:py-16 bg-[#fbfbfc] border-t border-[#f0f0f2]">
          <div className="max-w-[720px] mx-auto text-center">
            <div className="text-[12px] font-bold tracking-[0.16em] uppercase text-[#8a8f99]">Testimonios reales</div>
            <h2 className="mt-3 text-[30px] sm:text-[40px] leading-[1.08] tracking-[-0.03em] font-extrabold text-[#14161b]">
              Resultados reales. <span className="font-normal text-[#6b7079]">No promesas vacías.</span>
            </h2>
            <p className="mt-2 text-[14px] text-[#8a8f99]">Pulsa cualquier vídeo para verlo completo</p>
          </div>

          <div className="max-w-[720px] mx-auto mt-10 flex flex-col gap-12 sm:gap-14">
            {CASES.map((c) => (
              <div key={c.company} className="flex flex-col items-center">
                <CaseCard c={c} />
                <CtaButton className="mt-7 w-full sm:w-auto" />
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-[#0f1015] px-4 py-8 text-center text-[13px] text-[#9aa0aa]">
        © {new Date().getFullYear()} Monq Media. Todos los derechos reservados.
      </footer>
    </div>
  );
}
