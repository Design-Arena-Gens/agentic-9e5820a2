const voices = [
  {
    name: "Ava Lin",
    role: "Director, Parallax Films",
    quote:
      "We storyboarded a four-minute pitch mood reel in one afternoon. Veo let us experiment with dynamic camera swings before stepping on set."
  },
  {
    name: "Miguel Ortega",
    role: "Previz Supervisor, LumenFX",
    quote:
      "Continuity Guard is a game changer—no more mismatched props or lighting shifts when iterating across long sequences."
  },
  {
    name: "Sarah Holt",
    role: "Showrunner, Lumina Series",
    quote:
      "The real-time variant loop means the writing room can react instantly. We shape episodes visually before we lock scripts."
  }
];

export default function TestimonialMarquee() {
  return (
    <section className="bg-[#050714] py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <h2 className="text-3xl font-semibold">Trusted by creators pushing cinematic boundaries.</h2>
            <p className="mt-4 text-sm text-white/70">
              Teams across film, streaming, and experiential design rely on Veo 3 to ideate, iterate, and ship faster
              while maintaining a distinct creative voice.
            </p>
          </div>
          <div className="flex flex-1 flex-col gap-6">
            {voices.map((voice) => (
              <figure key={voice.name} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <blockquote className="text-base text-white/80">&ldquo;{voice.quote}&rdquo;</blockquote>
                <figcaption className="mt-4 text-xs uppercase tracking-[0.3em] text-white/50">
                  {voice.name} · {voice.role}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
