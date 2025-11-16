const sequences = [
  {
    name: "Neon Rain",
    summary: "Cyberpunk chase through rain-lashed streets with volumetric light beams and reflective puddles.",
    stats: ["45s runtime", "Cinematic LUT: Sakura Noir", "Stabilized drone cam"],
    accent: "from-[#6E3FFA] to-[#09C6F9]"
  },
  {
    name: "Astral Bloom",
    summary: "Macro timelapse of alien florals opening within zero-gravity, rendered with 8K macro focus falloff.",
    stats: ["18 shots", "Depth-synced particles", "Micro-dolly path"],
    accent: "from-[#09C6F9] to-[#F9C80E]"
  },
  {
    name: "Tidal Rise",
    summary: "Slow-motion shoreline reveal blending live-action plates with generated tide simulations and fog layers.",
    stats: ["4 minute suite", "HDR10 master", "Continuity guard engaged"],
    accent: "from-[#F9C80E] to-[#6E3FFA]"
  }
];

export default function Showcase() {
  return (
    <section className="relative overflow-hidden bg-midnight pb-28 pt-24">
      <div className="absolute left-1/2 top-0 h-1/3 w-[120%] -translate-x-1/2 bg-gradient-radial opacity-40" />
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-start gap-4 text-left">
          <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.35em] text-white/50">
            Galleries
          </span>
          <h2 className="text-4xl font-semibold">Standout sequences crafted with Veo Studio.</h2>
          <p className="max-w-2xl text-base text-white/70">
            Directors and studios leverage Veo 3 to ideate pitching material, previz complex shots, and deliver final
            grade outputs. Explore recent sequences generated inside Veo Studio.
          </p>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {sequences.map((sequence) => (
            <article key={sequence.name} className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
              <div className={`h-48 w-full bg-gradient-to-br ${sequence.accent} opacity-90 transition group-hover:opacity-100`} />
              <div className="flex flex-1 flex-col gap-6 p-8">
                <div>
                  <h3 className="text-2xl font-semibold">{sequence.name}</h3>
                  <p className="mt-3 text-sm text-white/70">{sequence.summary}</p>
                </div>
                <ul className="grid gap-3 text-xs uppercase tracking-[0.25em] text-white/50">
                  {sequence.stats.map((stat) => (
                    <li key={stat} className="rounded-full border border-white/10 px-3 py-2 text-center text-[0.68rem]">
                      {stat}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
