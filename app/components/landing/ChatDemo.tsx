// Ejemplo ilustrativo de cómo la IA contacta a un lead por WhatsApp.
export type ChatMsg = { from: "ia" | "cliente"; text: string };

export default function ChatDemo({ caption, messages }: { caption: string; messages: ChatMsg[] }) {
  return (
    <figure className="my-10 grid sm:grid-cols-[1fr_300px] gap-6 items-center">
      <figcaption>
        <p className="text-[12px] font-bold tracking-[0.16em] uppercase text-[#EB0A5C] mb-2">Contacto inmediato con IA</p>
        <p className="text-[22px] sm:text-[26px] font-extrabold leading-tight text-[#14161b] mb-3">
          El lead recibe respuesta en minutos, también de noche y en fin de semana
        </p>
        <p className="text-[16px] leading-[1.7] text-[#3a3d47]">{caption}</p>
        <p className="text-[13px] text-[#9aa0aa] mt-3">Conversación de ejemplo.</p>
      </figcaption>
      <div className="mx-auto w-full max-w-[300px] rounded-[32px] border-[6px] border-[#14161b] bg-[#efe7de] overflow-hidden shadow-[0_30px_60px_-30px_rgba(20,22,27,.5)]">
        <div className="bg-[#075e54] text-white px-4 py-3 flex items-center gap-3">
          <span className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center text-[13px] font-bold">TU</span>
          <span>
            <span className="block text-[14px] font-semibold leading-tight">Tu empresa</span>
            <span className="block text-[11px] opacity-80">en línea</span>
          </span>
        </div>
        <div className="px-3 py-4 space-y-2 min-h-[300px]">
          {messages.map((m, i) => (
            <p
              key={i}
              className={`max-w-[85%] rounded-xl px-3 py-2 text-[13px] leading-snug shadow-sm ${
                m.from === "ia" ? "bg-white text-[#14161b]" : "ml-auto bg-[#d9fdd3] text-[#14161b]"
              }`}
            >
              {m.text}
            </p>
          ))}
        </div>
      </div>
    </figure>
  );
}
