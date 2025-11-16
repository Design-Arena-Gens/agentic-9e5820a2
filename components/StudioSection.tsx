import Link from "next/link";

const controls = [
  {
    label: "Prompt Canvas",
    description: "Sketch beats, attach references, and annotate frames. Studio interprets your canvas—not just text."
  },
  {
    label: "Camera Suite",
    description: "Set lens, rig, motion curves, and focus pulls with analog controls honed with DPs."
  },
  {
    label: "Continuity Map",
    description: "Track wardrobe, lighting, and subject posture across shots with AI assisted checks."
  }
];

export default function StudioSection() {
  return (
    <section id="studio" className="relative bg-[#060817] py-24">
      <div className="absolute inset-0 bg-gradient-radial opacity-40" />
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 lg:flex-row lg:items-center">
        <div className="relative flex-1 rounded-3xl border border-primary/40 bg-gradient-to-br from-primary/10 via-white/[0.06] to-transparent p-10 shadow-panel backdrop-blur">
          <div className="absolute left-1/2 top-[-4rem] h-28 w-28 -translate-x-1/2 rounded-full border border-white/10 bg-primary/30 blur-2xl" />
          <h2 className="text-3xl font-semibold">
            Meet Veo Studio—an adaptive workspace tuned for motion-first storytelling.
          </h2>
          <p className="mt-4 text-sm text-white/70">
            Every control is touch-ready and mapped for dual monitor setups. Snap to beat markers, live compare variants,
            and export edit-ready timelines with motion data intact.
          </p>
          <div className="mt-8 space-y-6">
            {controls.map((control) => (
              <div key={control.label} className="rounded-2xl border border-white/10 bg-black/20 p-6 transition hover:border-primary/40">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">{control.label}</h3>
                  <span className="text-xs uppercase tracking-[0.25em] text-primary">live</span>
                </div>
                <p className="mt-3 text-sm text-white/70">{control.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-8">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
            <h3 className="text-2xl font-semibold">Adaptive rendering intelligence</h3>
            <p className="mt-3 text-sm text-white/70">
              Veo 3 learns your directing style. Save custom looks, motion motifs, and story bibles. Studio auto-suggests
              shots that align with your creative signature every time you iterate.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                { label: "Latency", value: "3.6s first frame" },
                { label: "Iteration loop", value: "≤ 12s per variant" },
                { label: "Look library", value: "220 + film profiles" },
                { label: "Collaborators", value: "Realtime multi-seat" }
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-[0.65rem] uppercase tracking-[0.3em] text-white/50">{item.label}</p>
                  <p className="mt-2 text-lg font-semibold">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.02] p-8">
            <p className="text-sm text-white/70">
              Integrate with Unreal Engine, Blender, Houdini, or Resolve. Veo Studio syncs metadata, motion paths, and
              color-managed LUTs so your pipeline stays intact.
            </p>
            <Link
              href="#pricing"
              className="inline-flex items-center justify-center rounded-full bg-secondary/90 px-6 py-3 text-sm font-semibold text-black transition hover:bg-secondary"
            >
              Explore access tiers
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
