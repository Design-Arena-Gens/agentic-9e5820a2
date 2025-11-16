const plans = [
  {
    name: "Indie",
    price: "$49",
    cadence: "per director / month",
    highlights: ["Up to 3-minute sequences", "1080p renders", "Continuity Guard Lite", "10 variant slots"]
  },
  {
    name: "Studio",
    price: "$189",
    cadence: "per director / month",
    highlights: ["Full 4-minute sequences", "4K HDR output", "Unlimited variants", "Pipeline integrations"]
  },
  {
    name: "Enterprise",
    price: "Let’s talk",
    cadence: "custom partnership",
    highlights: ["8K delivery", "Dedicated model fine-tuning", "On-prem or private cloud", "Cinematic dataset curation"]
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative bg-[#070a1c] py-24">
      <div className="absolute inset-0 bg-gradient-radial opacity-30" />
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <h2 className="text-4xl font-semibold">Choose a launchpad built for your production cadence.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/70">
            Every tier includes Veo Studio, realtime collaboration, and access to our cinematic LUT stacks. Scale with
            flexible seats and secure render credits.
          </p>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className="flex h-full flex-col gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition hover:-translate-y-1 hover:border-secondary/50"
            >
              <div>
                <h3 className="text-2xl font-semibold">{plan.name}</h3>
                <p className="mt-2 text-sm text-white/60">
                  {plan.price} <span className="text-xs uppercase tracking-[0.3em] text-white/40">{plan.cadence}</span>
                </p>
              </div>
              <ul className="grid gap-3 text-sm text-white/70">
                {plan.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 block h-1.5 w-1.5 rounded-full bg-secondary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button className="mt-auto inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-secondary hover:text-secondary">
                {plan.name === "Enterprise" ? "Schedule a strategy call" : "Begin free trial"}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
