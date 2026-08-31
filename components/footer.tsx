import { footerLead, nav, site } from '@/lib/site';

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper py-12">
      <div className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <span className="font-display text-[19px] font-bold tracking-tightest">
              IQ TERMO
            </span>
            <p className="mt-3 max-w-[38ch] text-[14px] leading-relaxed text-ink-muted text-pretty">
              {site.name} — {footerLead}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[12px]">
              <a href={`tel:${site.phoneHref}`} className="text-ink hover:text-signal">
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="text-ink hover:text-signal">
                {site.email}
              </a>
            </div>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[14px] text-ink-muted transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-[11px] uppercase tracking-rail text-ink-muted">
            © {new Date().getFullYear()} {site.name}
          </span>
          <div className="flex gap-5 font-mono text-[11px] uppercase tracking-rail">
            <a
              href={site.facebook}
              target="_blank"
              rel="noreferrer"
              className="text-ink-muted transition-colors hover:text-ink"
            >
              Facebook
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="text-ink-muted transition-colors hover:text-ink"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
