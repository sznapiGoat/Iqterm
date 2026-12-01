'use client';

import * as React from 'react';
import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { site } from '@/lib/site';
import { cn } from '@/lib/utils';

/**
 * Lišta s telefonem u spodku obrazovky, jen na mobilu. Vyjede až pod hero,
 * kde už telefon v záběru není. Desktop má telefon v hlavičce.
 */
export function CallBar() {
  const [shown, setShown] = React.useState(false);

  React.useEffect(() => {
    const hero = document.querySelector('[data-hero]');
    if (!hero) return;
    const io = new IntersectionObserver(([entry]) => setShown(!entry.isIntersecting));
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 ease-standard motion-reduce:transition-none lg:hidden',
        shown ? 'translate-y-0' : 'translate-y-full',
      )}
      aria-hidden={!shown}
    >
      <Button asChild size="lg" variant="signal" className="w-full">
        <a href={`tel:${site.phoneHref}`} tabIndex={shown ? 0 : -1}>
          <Phone className="h-[18px] w-[18px]" aria-hidden />
          <span className="font-mono">{site.phone}</span>
        </a>
      </Button>
    </div>
  );
}
