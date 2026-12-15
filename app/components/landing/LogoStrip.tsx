import Image from "next/image";

// Logos reales de clientes (los mismos que en la home).
const LOGOS = [
  { name: "Vira Energy", src: "/logos/vira.png" },
  { name: "Efistar", src: "/logos/efistar.png" },
  { name: "Subvenziona", src: "/logos/subvenziona.png" },
  { name: "Nerosolar", src: "/logos/nerosolar.png" },
  { name: "Elektrosol", src: "/logos/elektrosol.png" },
  { name: "Eres Energía", src: "/logos/eres.png" },
  { name: "Arelis Energía Solar", src: "/logos/arelis.png" },
  { name: "iSolar", src: "/logos/isolar.png" },
];

export default function LogoStrip() {
  return (
    <section aria-label="Empresas que trabajan con Monq Media" className="my-10">
      <p className="text-center text-[12px] font-bold tracking-[0.16em] uppercase text-[#9aa0aa] mb-5">
        Instaladoras y empresas de energía que confían en nosotros
      </p>
      <div className="grid grid-cols-4 gap-x-4 gap-y-5 items-center">
        {LOGOS.map((l) => (
          <div key={l.name} className="relative h-9 sm:h-11 opacity-70 grayscale hover:opacity-100 hover:grayscale-0 transition">
            <Image src={l.src} alt={l.name} fill sizes="120px" className="object-contain" />
          </div>
        ))}
      </div>
    </section>
  );
}
