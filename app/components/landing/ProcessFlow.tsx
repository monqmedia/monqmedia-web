// Esquema visual del proceso: del anuncio a la visita o reunión agendada.
export type FlowStep = { title: string; text: React.ReactNode };

const ICONS = [
  // anuncio
  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1Zm13.5 1a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4Z",
  // filtro
  "M3 5h18l-7 8v5l-4 2v-7L3 5Z",
  // mensaje
  "M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H8l-4 3V5a1 1 0 0 1 1-1Z",
  // calendario
  "M7 2v3M17 2v3M3 8h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm4 9 2 2 4-4",
  // gráfica
  "M4 20V10M10 20V4M16 20v-7M22 20H2",
];

export default function ProcessFlow({ title, steps }: { title?: string; steps: FlowStep[] }) {
  return (
    <section aria-label={title ?? "Cómo funciona"} className="my-10 rounded-[24px] bg-[#0f1015] text-white px-5 py-7 sm:px-8 sm:py-9">
      {title && (
        <>
          <p className="text-[12px] font-bold tracking-[0.16em] uppercase text-[#ff8fbb] mb-2">Cómo funciona</p>
          <p className="text-[22px] sm:text-[26px] font-extrabold leading-tight mb-7">{title}</p>
        </>
      )}
      <ol className="relative space-y-6">
        {steps.map((s, i) => (
          <li key={s.title} className="relative flex gap-4">
            {i < steps.length - 1 && (
              <span aria-hidden className="absolute left-[21px] top-12 bottom-[-20px] w-px bg-[#3a3d47]" />
            )}
            <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EB0A5C]">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d={ICONS[i % ICONS.length]} />
              </svg>
            </span>
            <span className="pt-1">
              <span className="block text-[13px] font-bold text-[#ff8fbb]">Paso {i + 1}</span>
              <span className="block text-[17px] font-bold leading-snug">{s.title}</span>
              <span className="block text-[15px] text-[#c9ccd3] leading-relaxed mt-1 [&_a]:text-[#ff8fbb] [&_a]:underline">{s.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
