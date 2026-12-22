import { profile } from "../data";

const QUICK_LINKS = [
  { label: "Email", href: `mailto:${profile.email}` },
  { label: "Phone", href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
];

export default function Footer() {
  return (
    <footer className="relative bg-bg pb-8 md:pb-12 overflow-hidden">
      <div className="absolute inset-0 footer-art" aria-hidden="true" />

      <div className="relative z-10">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 pt-12 md:pt-16 pb-10 text-center">
          <span className="text-xs text-muted uppercase tracking-[0.3em] mb-6 block">
            Let's talk
          </span>
          <h2 className="text-4xl md:text-6xl font-display italic text-text-primary mb-10">
            Got a project in mind?
          </h2>
          <a
            href={`mailto:${profile.email}`}
            className="group relative inline-flex rounded-full text-sm"
          >
            <span className="absolute -inset-[2px] rounded-full opacity-0 group-hover:opacity-100 accent-gradient transition-opacity duration-300" />
            <span className="relative flex items-center gap-2 rounded-full px-8 py-4 bg-text-primary text-bg">
              {profile.email}
            </span>
          </a>
        </div>

        <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10">
          <div className="flex items-center gap-6">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="text-sm text-muted hover:text-text-primary transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            <span className="text-sm text-muted">Available for projects</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
