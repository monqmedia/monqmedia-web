import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CaseVideo from "@/app/components/casos/CaseVideo";
import { CaseCard, ReviewCard } from "@/app/components/casos/CaseCard";
import { REVIEWS, VIDEO_CASES, VIRA_CASE } from "@/app/components/casos/data";
import MetaPixel from "@/app/estudio/MetaPixel";

export const metadata: Metadata = {
  title: "Entrevista a Vira Energy: el 40% de sus instalaciones vienen de Monq Media",
  description:
    "Toni, de Vira Energy, cuenta en primera persona cómo Monq Media le ayuda a conseguir clientes interesados en instalar placas solares.",
  alternates: { canonical: "/entrevista" },
  robots: { index: false, follow: true },
};

const VIRA_STATS = [
  { value: "x3,2", label: "más instalaciones cerradas", bg: "#437EEF", valueColor: "#fff", labelColor: "#DCE8FF" },
  { value: "+400", label: "leads cualificados al mes", bg: "rgba(67,126,239,.6)", valueColor: "#fff", labelColor: "#F2F6FF" },
  { value: "‑41%", label: "coste por cliente captado", bg: "rgba(67,126,239,.22)", valueColor: "#2F66D6", labelColor: "#3B4A66" },
  { value: "x11", label: "retorno por cada € invertido", bg: "rgba(67,126,239,.1)", valueColor: "#2F66D6", labelColor: "#52607a" },
];

function CtaButton({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/estudio"
      className={`inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#437EEF] px-8 py-4 text-[16px] font-bold text-white shadow-[0_14px_32px_-12px_rgba(67,126,239,.75)] hover:bg-[#2F66D6] transition-colors ${className}`}
    >
      Recibe tu estudio online gratuito
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h13" /><path d="M12 5l7 7-7 7" /></svg>
    </Link>
  );
}

export default function EntrevistaPage() {
  return (
    <div className="bg-white">
      <MetaPixel />
      <main>
        {/* ===== HERO: logo, título, subtítulo y entrevista ===== */}
        <section className="relative overflow-hidden px-4 sm:px-8 pt-7 sm:pt-10 pb-12 sm:pb-16">
          <div
            className="absolute pointer-events-none"
            style={{ top: "-160px", left: "50%", transform: "translateX(-50%)", width: "900px", height: "560px", borderRadius: "50%", background: "radial-gradient(circle, rgba(67,126,239,.10), transparent 70%)" }}
          />
          <div className="relative max-w-[900px] mx-auto text-center">
            <div className="flex justify-center items-center gap-2.5">
              <Image src="/monq-icon-black.png" alt="" width={30} height={30} />
              <span className="text-[17px] font-extrabold tracking-[0.04em] uppercase">monq media</span>
            </div>

            <div className="mt-6 sm:mt-8 inline-flex items-center rounded-full border border-[#C9DAFC] bg-[#F2F6FF] px-4 py-1.5 sm:py-2">
              <span className="text-[11.5px] sm:text-[13px] leading-[1.55] font-bold tracking-[0.04em] sm:tracking-[0.06em] uppercase text-[#2F66D6]">
                <span className="relative inline-flex w-2 h-2 mr-2 align-middle -translate-y-px">
                  <span className="absolute inset-0 rounded-full bg-[#437EEF] animate-ping opacity-60" />
                  <span className="relative w-2 h-2 rounded-full bg-[#437EEF] animate-pulse" />
                </span>
                Entrevista · Caso de éxito
              </span>
            </div>

            <h1 className="mt-4 sm:mt-5 text-[30px] sm:text-[44px] lg:text-[52px] leading-[1.05] tracking-[-0.035em] font-extrabold text-[#14161b] text-balance">
              El <span className="text-[#437EEF]">40% de las instalaciones</span> de Vira Energy vienen de Monq Media
            </h1>
            <p className="mt-3 sm:mt-4 text-[16.5px] sm:text-[19px] leading-relaxed text-[#52575f] max-w-[640px] mx-auto text-pretty">
              Toni, de Vira Energy, cuenta en primera persona cómo lo conseguimos.
            </p>

            <div className="relative mt-6 sm:mt-9 text-left">
              <div
                className="absolute pointer-events-none"
                style={{ inset: "-6% -5% -8% -5%", borderRadius: "40px", background: "radial-gradient(ellipse at 50% 60%, rgba(20,22,27,.20), rgba(20,22,27,.06) 45%, transparent 72%)", filter: "blur(30px)" }}
              />
              <div className="relative rounded-[22px] shadow-[0_28px_60px_-26px_rgba(20,22,27,.45)]">
                <CaseVideo src={VIRA_CASE.src} cover={VIRA_CASE.cover} title="Entrevista a Toni, de Vira Energy" />
              </div>
            </div>
          </div>
        </section>

        {/* ===== CONTEXTO: VIRA ENERGY ===== */}
        <section className="px-4 sm:px-8 py-12 sm:py-16 bg-[#fbfbfc] border-t border-[#f0f0f2]">
          <div className="max-w-[1000px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8 md:gap-14 items-start">
              <div>
                <div className="text-[12px] font-bold tracking-[0.16em] uppercase text-[#8a8f99] mb-4">Sobre el cliente</div>
                <Image src="/vira-logo-color.png" alt="Vira Energy" width={1481} height={560} className="h-[58px] sm:h-[66px] w-auto" sizes="180px" />
              </div>
              <div className="flex flex-col gap-4 text-[16.5px] sm:text-[17.5px] leading-relaxed text-[#52575f]">
                <p>
                  <strong className="font-bold text-[#14161b]">Vira Energy</strong> es una empresa de autoconsumo solar y eficiencia energética para viviendas y empresas, con sedes en Cataluña, Comunidad Valenciana y Madrid.
                </p>
                <p>
                  Querían llenar la agenda de su equipo con solicitudes de estudio energético gratuito, sin depender de plataformas de leads compartidos ni de la captación a puerta fría. Necesitaban un canal propio, predecible y rentable.
                </p>
                <p>
                  Con Monq Media construimos un{" "}
                  <strong className="font-bold text-[#14161b]">sistema de captación recurrente de clientes interesados de verdad</strong>, que filtra a los curiosos y entrega solo solicitudes con intención real de agendar una visita técnica e instalar. Su equipo dejó de perder tiempo en llamadas que no llevaban a ningún sitio.
                </p>
              </div>
            </div>

            <div className="mt-12 sm:mt-14">
              <h2 className="text-center text-[22px] sm:text-[28px] font-extrabold tracking-[-0.02em] text-[#14161b] mb-7 sm:mb-8 text-balance">
                Lo que logramos y sostenemos para <span className="text-[#437EEF]">Vira Energy</span>
              </h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
                {VIRA_STATS.map((s) => (
                  <div key={s.label} className="rounded-[22px] px-5 py-7 sm:px-[26px] sm:py-[30px] min-h-[136px] sm:min-h-[168px] flex flex-col" style={{ background: s.bg }}>
                    <div className="text-[30px] sm:text-[38px] font-extrabold tracking-[-0.03em] leading-none" style={{ color: s.valueColor }}>{s.value}</div>
                    <div className="mt-auto pt-4 text-[13.5px] sm:text-[14.5px] font-semibold leading-snug" style={{ color: s.labelColor }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 sm:mt-12 text-center">
              <p className="text-[17px] sm:text-[19px] font-bold text-[#14161b]">¿Quieres resultados como los de Vira Energy en tu empresa?</p>
              <CtaButton className="mt-5 w-full sm:w-auto" />
            </div>
          </div>
        </section>

        {/* ===== QUÉ DICEN NUESTROS CLIENTES ===== */}
        <section className="px-4 sm:px-8 py-12 sm:py-16 border-t border-[#f0f0f2]">
          <div className="max-w-[720px] mx-auto text-center">
            <h2 className="text-[13px] sm:text-[14px] font-bold tracking-[0.16em] uppercase text-[#437EEF]">Qué dicen nuestros clientes</h2>
            <p className="mt-3 text-[28px] sm:text-[38px] leading-[1.08] tracking-[-0.03em] font-extrabold text-[#14161b]">
              Resultados reales. <span className="font-normal text-[#6b7079]">No promesas vacías.</span>
            </p>
            <p className="mt-2 text-[14px] text-[#8a8f99]">Pulsa cualquier vídeo para verlo completo</p>
          </div>

          <div className="max-w-[720px] mx-auto mt-10 flex flex-col gap-10 sm:gap-12">
            {VIDEO_CASES.map((c) => (
              <CaseCard key={c.company} c={c} />
            ))}
          </div>

          <div className="max-w-[1000px] mx-auto mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {REVIEWS.map((r) => (
              <ReviewCard key={r.name} r={r} />
            ))}
          </div>

          <div className="mt-10 sm:mt-12 text-center">
            <CtaButton className="w-full sm:w-auto" />
          </div>
        </section>
      </main>

      <footer className="bg-[#0f1015] px-4 py-8 text-center text-[13px] text-[#9aa0aa]">
        © {new Date().getFullYear()} Monq Media. Todos los derechos reservados.
      </footer>
    </div>
  );
}
