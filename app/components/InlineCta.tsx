import Link from "next/link";

// CTA breve a mitad de una página de servicio, con una pregunta adaptada a
// la vertical. Lleva a /estudio (ContactTracker lo cuenta como clic de CTA).
export default function InlineCta({ question }: { question: string }) {
  return (
    <div className="rounded-2xl bg-[#fdf2f6] border border-[#f4d4e1] px-6 py-5 my-8">
      <p className="text-[16px] sm:text-[17px] leading-[1.6] text-[#14161b] mb-4">
        <strong>{question}</strong> Te lo calculamos gratis y sin compromiso.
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
