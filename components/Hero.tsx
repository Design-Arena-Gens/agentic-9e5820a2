import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-midnight pb-24 pt-32">
      <div className="absolute inset-0 -z-10 bg-gradient-radial opacity-90" />
      <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-gradient-ring blur-3xl" />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 text-center">
        <span className="rounded-full border border-white/20 px-4 py-1 text-sm font-medium uppercase tracking-[0.3em] text-white/70">
          Introducing Veo 3
        </span>
        <h1 className="text-balance text-5xl font-semibold leading-tight sm:text-6xl">
          AI video, reimagined for directors who demand more than a prompt.
        </h1>
        <p className="max-w-3xl text-lg text-white/70 sm:text-xl">
          Veo 3 combines cinematic intelligence with real-time iteration so you can storyboard, refine, and render
          production-ready sequences in minutes. Craft sweeping shots, dynamic lighting, and narrative continuity with
          an interface made for storytellers.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Link
            href="#studio"
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-primary px-8 py-3 text-base font-semibold transition hover:bg-primary/90"
          >
            Launch Veo Studio
            <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <Link
            href="#features"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-3 text-base font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
          >
            Watch a live breakdown
          </Link>
        </div>
        <div className="mt-16 grid w-full gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:grid-cols-3 sm:p-8">
          {[
            { label: "Cinestep cadence", value: "24 fps native" },
            { label: "Scene length", value: "Up to 4 minutes" },
            { label: "Resolution ceiling", value: "8K HDR" }
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-1">
              <span className="text-xs uppercase tracking-[0.3em] text-white/50">{item.label}</span>
              <span className="text-lg font-semibold">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
