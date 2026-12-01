import { footerLead, nav, navLabels, site } from '@/lib/site';

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper pb-[calc(6rem+env(safe-area-inset-bottom))] pt-12 lg:pb-12">
      <div className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <span className="font-display text-[19px] font-bold tracking-tightest">
              IQ TERMO
            </span>
            <p className="mt-3 max-w-[38ch] text-[15px] leading-relaxed text-ink-muted text-pretty">
              {site.name}, {footerLead}
            </p>
            <div className="mt-2 flex flex-wrap gap-x-5 font-mono text-[13px]">
              <a
                href={`tel:${site.phoneHref}`}
                className="inline-flex min-h-11 items-center text-ink hover:text-signal"
              >
                {site.phone}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex min-h-11 items-center text-ink hover:text-signal"
              >
                {site.email}
              </a>
            </div>
          </div>

          <nav
            aria-label={navLabels.paticka}
            className="flex flex-wrap gap-x-6"
          >
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center text-[15px] text-ink-muted transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-[12px] text-ink-muted">
            © {new Date().getFullYear()} {site.name}
          </span>
          <div className="flex gap-5 font-mono text-[12px]">
            <a
              href={site.facebook}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center text-ink-muted transition-colors hover:text-ink"
            >
              Facebook
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center text-ink-muted transition-colors hover:text-ink"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
