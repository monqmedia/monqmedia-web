// Cifras reales de Monq Media (las mismas de la home y del caso Vira Energy).
const STATS = [
  { value: "+9 M€", label: "facturación generada para nuestros clientes" },
  { value: "+2.000", label: "clientes potenciales generados al mes" },
  { value: "x3,2", label: "instalaciones de Vira Energy con Monq Media" },
  { value: "7-10", label: "instalaciones extra al mes de media en 60 días" },
];

export default function KeyStats() {
  return (
    <section aria-label="Resultados de Monq Media" className="grid grid-cols-2 gap-3 my-10">
      {STATS.map((s, i) => (
        <div
          key={s.label}
          className={
            i === 0
              ? "rounded-2xl px-5 py-5 text-white bg-[linear-gradient(160deg,#f0246e_0%,#EB0A5C_46%,#7c0533_100%)]"
              : "rounded-2xl px-5 py-5 bg-[linear-gradient(100deg,#f7c4d9_0%,#fce0eb_38%,#fdf2f7_68%,#ffffff_100%)]"
          }
        >
          <p className={`text-[30px] sm:text-[36px] font-extrabold tracking-tight leading-none ${i === 0 ? "" : "text-[#EB0A5C]"}`}>
            {s.value}
          </p>
          <p className={`text-[13px] sm:text-[14px] font-semibold mt-2 leading-snug ${i === 0 ? "text-[#ffd9e6]" : "text-[#3a2731]"}`}>
            {s.label}
          </p>
        </div>
      ))}
    </section>
  );
}
