import CaseVideo from "./CaseVideo";
import type { Review, VideoCase } from "./data";

/** Tarjeta de testimonio en vídeo (empresa, vídeo, cifra destacada y cita). */
export function CaseCard({ c }: { c: VideoCase }) {
  return (
    <article className="w-full rounded-[26px] border border-[#ececf0] bg-white p-4 sm:p-7 shadow-[0_24px_60px_-40px_rgba(20,22,27,.4)]">
      <div className="text-center mb-4 sm:mb-6">
        <h3 className="text-[15px] sm:text-[16px] font-extrabold tracking-[0.12em] uppercase text-[#14161b]">{c.company}</h3>
        <div className="text-[13px] text-[#8a8f99] mt-0.5">{c.person}</div>
      </div>
      <CaseVideo src={c.src} cover={c.cover} title={`${c.company}: testimonio`} />
      <div className="mt-6 text-center px-1 sm:px-6">
        <div className="text-[23px] sm:text-[30px] leading-[1.1] tracking-[-0.03em] font-extrabold uppercase text-[#14161b]">
          <span className="text-[#437EEF]">{c.stat}</span> {c.statRest}
        </div>
        <p className="mt-3 text-[17px] sm:text-[18.5px] leading-relaxed font-medium text-[#52575f]">&ldquo;{c.quote}&rdquo;</p>
      </div>
    </article>
  );
}

/** Reseña escrita (tarjeta oscura con cifra destacada). */
export function ReviewCard({ r, className = "" }: { r: Review; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[22px] bg-[#14161b] p-6 sm:p-7 text-white ${className}`}>
      <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(67,126,239,.35), transparent 70%)" }} />
      <div className="relative">
        <div className="text-[44px] font-extrabold tracking-[-0.04em] leading-none text-[#437EEF]">{r.stat}</div>
        <div className="mt-1 text-[13px] font-semibold text-[#CFE0FF]">{r.statLabel}</div>
        <p className="mt-5 text-[16.5px] sm:text-[17px] leading-relaxed font-medium text-[#e7e9ef]">
          {r.quoted ? <>&ldquo;{r.text}&rdquo;</> : r.text}
        </p>
        <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
          <span className="flex-none grid place-items-center w-10 h-10 rounded-full bg-[#437EEF] text-[14px] font-extrabold">{r.initials}</span>
          <div>
            <div className="text-[13.5px] font-extrabold tracking-[0.04em] uppercase">{r.name}</div>
            <div className="text-[12.5px] text-[#9aa0aa]">{r.role}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
