// Flechas que invitan a bajar: 3 chevrons grises que se encienden en negro uno detrás de otro.
// Al pulsarlas, lleva a la sección indicada.
export default function ScrollCue({ href, label = "Seguir bajando", className = "" }: { href: string; label?: string; className?: string }) {
  return (
    <a href={href} aria-label={label} className={`group mx-auto flex w-fit flex-col items-center p-2 ${className}`}>
      {[0, 1, 2].map((i) => (
        <svg
          key={i}
          width="26"
          height="14"
          viewBox="0 0 26 14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="-mt-0.5 first:mt-0 text-[#C9CDD4] motion-safe:animate-[chevron-step_1.8s_ease-in-out_infinite] group-hover:text-[#14161b]"
          style={{ animationDelay: `${i * 0.22}s` }}
          aria-hidden="true"
        >
          <path d="M3 3l10 8 10-8" />
        </svg>
      ))}
    </a>
  );
}
