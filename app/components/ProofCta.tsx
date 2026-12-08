import Link from "next/link";

// CTA intermedio con prueba social real (cita de Vira Energy, la misma de la
// home). Se coloca a mitad de las páginas largas, antes de las FAQ.
export default function ProofCta() {
  return (
    <div className="rounded-2xl border border-[#f0f0f2] bg-[#fafafb] px-6 py-6 my-10">
      <p className="text-[18px] sm:text-[20px] font-extrabold text-[#14161b] mb-2">
        «El 40 % de nuestras instalaciones vienen de Monq Media»
      </p>
      <p className="text-[15px] text-[#5b5f6b] mb-5">
        Vira Energy, instaladora de placas solares en Cataluña, Comunidad
        Valenciana y Madrid.{" "}
        <Link
          href="/casos-de-exito/vira-energy"
          className="text-[#EB0A5C] font-semibold hover:underline"
        >
          Ver el caso
        </Link>
      </p>
      <Link
        href="/estudio"
        className="inline-flex items-center px-[22px] py-[12px] rounded-full bg-[#EB0A5C] text-white text-[15px] font-bold hover:bg-[#c40a4d] transition-colors"
      >
        Pide tu estudio gratuito
      </Link>
    </div>
  );
}
