import Link from "next/link";

const links = [
  { href: "#features", label: "Features" },
  { href: "#studio", label: "Studio" },
  { href: "#pricing", label: "Pricing" },
  { href: "#", label: "Docs", disabled: true }
];

export default function NavigationBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#050714]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-semibold text-white">
          Veo<span className="text-secondary">3</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-white/70 md:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`transition hover:text-white ${link.disabled ? "cursor-not-allowed text-white/30" : ""}`}
              aria-disabled={link.disabled}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="#studio"
          className="hidden rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white shadow-glow transition hover:bg-primary/90 md:inline-flex"
        >
          Request access
        </Link>
      </div>
    </header>
  );
}
