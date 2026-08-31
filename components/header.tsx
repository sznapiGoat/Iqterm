'use client';

import * as React from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { nav, site } from '@/lib/site';
import { cn } from '@/lib/utils';

export function Header() {
  const [open, setOpen] = React.useState(false);
  const [lifted, setLifted] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-colors duration-300',
        lifted || open
          ? 'border-line bg-paper/95 backdrop-blur'
          : 'border-transparent bg-paper',
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-6 lg:h-20">
        <a href="#obsah" className="flex items-baseline gap-2.5">
          <span className="font-display text-[19px] font-bold tracking-tightest">
            IQ TERMO
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-rail text-ink-muted sm:block">
            mountings
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-[14px] text-ink-soft transition-colors hover:text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-signal after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="signal" size="md" className="px-4 sm:px-5">
            <a href={`tel:${site.phoneHref}`} aria-label={`Zavolat na ${site.phone}`}>
              <Phone className="h-4 w-4" aria-hidden />
              <span className="hidden sm:inline">{site.phone}</span>
            </a>
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Zavřít menu' : 'Otevřít menu'}
            aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center border border-line-strong text-ink transition-colors hover:bg-ink hover:text-paper lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-line bg-paper lg:hidden">
          <nav className="shell flex flex-col py-2">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-3.5 text-[15px] text-ink-soft last:border-b-0"
              >
                {item.label}
              </a>
            ))}
            <a
              href={`tel:${site.phoneHref}`}
              className="py-3.5 font-mono text-[15px] text-signal"
            >
              {site.phone}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
