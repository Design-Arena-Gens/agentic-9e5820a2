export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#050714] py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold text-white">Veo 3</p>
          <p className="mt-2 text-xs text-white/50">
            Built for filmmakers who see beyond the frame. © {new Date().getFullYear()} Veo Labs.
          </p>
        </div>
        <div className="flex gap-6 text-xs uppercase tracking-[0.3em] text-white/50">
          <a href="#features" className="transition hover:text-white">
            Features
          </a>
          <a href="#studio" className="transition hover:text-white">
            Studio
          </a>
          <a href="#pricing" className="transition hover:text-white">
            Pricing
          </a>
          <a href="mailto:hello@veo3.studio" className="transition hover:text-white">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
