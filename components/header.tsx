'use client';

import * as React from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { nav, navLabels, site } from '@/lib/site';
import { cn } from '@/lib/utils';

export function Header() {
  const [open, setOpen] = React.useState(false);
  const [lifted, setLifted] = React.useState(false);
  const sentinel = React.useRef<HTMLDivElement>(null);

  // Proužek 16 px na začátku stránky: jakmile odjede z obrazovky, hlavička dostane linku.
  React.useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) =>
      setLifted(!entry.isIntersecting),
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Esc zavře mobilní menu.
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <div
        ref={sentinel}
        className="pointer-events-none absolute left-0 top-0 h-4 w-px"
        aria-hidden
      />
      <header
        className={cn(
          'sticky top-0 z-50 border-b transition-colors duration-300',
          lifted || open
            ? 'border-line bg-paper/95 backdrop-blur'
            : 'border-transparent bg-paper',
        )}
      >
        <div className="shell flex h-16 items-center justify-between gap-6 lg:h-20">
          <a href="#obsah" className="flex min-h-11 items-center gap-2.5">
            <span className="font-display text-[19px] font-bold tracking-tightest">
              IQ TERMO
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-rail text-ink-muted sm:block">
              mountings
            </span>
          </a>

          <nav
            aria-label={navLabels.hlavni}
            className="hidden items-center gap-7 lg:flex"
          >
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative inline-flex min-h-11 items-center text-[14px] text-ink-soft transition-colors hover:text-ink after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-signal after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              asChild
              variant="signal"
              size="md"
              className="hidden px-5 lg:inline-flex"
            >
              <a
                href={`tel:${site.phoneHref}`}
                aria-label={`Zavolat na ${site.phone}`}
              >
                <Phone className="h-4 w-4" aria-hidden />
                <span className="hidden font-mono sm:inline">{site.phone}</span>
              </a>
            </Button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Zavřít menu' : 'Otevřít menu'}
              aria-expanded={open}
              aria-controls="mobilni-menu"
              className="flex h-11 w-11 items-center justify-center border border-line-strong text-ink transition-colors hover:bg-ink hover:text-paper lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open ? (
          <div
            id="mobilni-menu"
            className="border-t border-line bg-paper lg:hidden"
          >
            <nav
              aria-label={navLabels.mobil}
              className="shell flex flex-col py-2"
            >
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-line py-3.5 text-[16px] text-ink-soft"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={`tel:${site.phoneHref}`}
                className="py-3.5 font-mono text-[16px] text-ink underline underline-offset-4"
              >
                {site.phone}
              </a>
            </nav>
          </div>
        ) : null}
      </header>
    </>
  );
}
