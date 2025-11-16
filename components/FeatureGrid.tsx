const features = [
  {
    title: "Director Timeline",
    description:
      "Storyboard within Veo using magnetic scenes, beat markers, and adaptive shot suggestions that respond as you sketch the narrative.",
    pill: "Scenecraft"
  },
  {
    title: "Camera Brain",
    description:
      "Dial-in cinematic moves with analog film presets, from suspended dolly arcs to drone rushes rendered with precise depth cues.",
    pill: "Motion"
  },
  {
    title: "Continuity Guard",
    description:
      "Maintain character, wardrobe, and lighting coherence across multi-minute sequences through our multi-agent prompt resolver.",
    pill: "Continuity"
  },
  {
    title: "Real-time Variant Loop",
    description:
      "Spin up high-fidelity alternates without leaving the canvas. Pin what you love, branch what you want to explore further.",
    pill: "Iteration"
  },
  {
    title: "Soundstage Sync",
    description:
      "Auto-align ambient sound beds and scored stems to visual pacing. Export layered stems ready for your DAW of choice.",
    pill: "Audio"
  },
  {
    title: "Production Pipeline",
    description:
      "Export edit-ready files, layered EXR passes, and motion data for UE, Blender, or Resolve—all with metadata preserved.",
    pill: "Delivery"
  }
];

export default function FeatureGrid() {
  return (
    <section id="features" className="bg-[#070a1c] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 text-left md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-4xl font-semibold">From idea to final cut without leaving the director&apos;s chair.</h2>
            <p className="mt-4 text-base text-white/70">
              Veo 3 elevates AI-assisted filmmaking with controls designed around how directors think. No prompt roulette—
              just intuitive tools that bring cinematic language to life.
            </p>
          </div>
          <div className="text-sm text-white/50">
            Precision tuned models trained on licensed cinematic datasets, backed by deterministic control loops and
            handcrafted LUT stacks per genre.
          </div>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="group relative overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-8 transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05]"
            >
              <div className="absolute right-10 top-10 rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-white/50">
                {feature.pill}
              </div>
              <h3 className="text-2xl font-semibold">{feature.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-white/70">{feature.description}</p>
              <div className="mt-6 h-px w-full bg-gradient-to-r from-primary/0 via-primary/40 to-primary/0" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
