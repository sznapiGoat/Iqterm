# Konvence projektu

Web pro řemeslníka / malou firmu. Next.js App Router, Tailwind, framer-motion.
Jedna stránka s kotvami, žádný CMS, žádný backend. Statický export na Vercel.

## Struktura

- `lib/site.ts` — **veškerý obsah**: kontakty, služby, fotky, ceny, navigace.
  Komponenty nemají text natvrdo. Když se mění obsah, mění se jen tento soubor.
- `components/*.tsx` — jedna sekce = jeden soubor, pojmenovaný podle sekce.
- `components/ui/` — jen primitiva (`button`, `reveal`). Nic z konkrétního webu.
- `components/section.tsx` — `SectionHead` (štítek + nadpis + lead). Používej ho
  v každé sekci, ať mají stejný rytmus.
- `app/page.tsx` — jen skládá sekce za sebe.

## Design systém

Barvy jsou pojmenované rolí, ne odstínem: `paper` (podklad), `ink` (text),
`steel` (klidná akce), `signal` (jediná výrazná barva, drž ji vzácnou).
Nikdy nepiš hex do komponent — přidej token do `tailwind.config.ts`.

- Obal sekce: `.shell` (max-width + padding). Nepoužívej vlastní containery.
- Štítek nad nadpisem: `.rail-label` (mono, uppercase, tracking-rail).
- Nadpisy: `font-display`, `tracking-tightest`, `leading-[1.02]`,
  velikost přes `clamp()`, ne breakpointy.
- Čísla, telefon, technické popisky: `font-mono`.
- **Bez zaoblení** (`rounded-none`) a bez stínů. Ostré hrany, hairline linky
  (`border-line`, `bg-line-strong` jako 1px gap v gridech).
- Oddělovače sekcí: `border-t border-line`, střídej `bg-paper` / `bg-paper-deep/50`
  / `bg-ink` (tmavá sekce jako předěl, ne víc než dvě na stránku).

## Pohyb

- Jediný easing: `const EASE = [0.22, 1, 0.36, 1] as const`.
- Vstup do viewportu vždy přes `Reveal` / `RevealGroup` z `components/ui/reveal.tsx`,
  ne vlastní `whileInView`. `viewport={{ once: true }}` — nic se nepřehrává podruhé.
- **Každá animace musí respektovat `useReducedMotion()`** — při redukci je prvek
  rovnou viditelný, ne skrytý.
- Délky: vstup 0.6–0.8 s, stagger 0.07–0.12 s. Parallax max ±5 %.

## Obsah a texty

- Česky, tykání zákazníkovi ne — mluv věcně a v první osobě za majitele.
- Žádné marketingové vaty („špičkové řešení", „profesionální přístup").
  Konkrétní věci: rozsah, ceny, doba výjezdu, čísla norem.
- Nadpisy krátké, `max-w-[16ch]` … `[18ch]`, `text-balance`.
- Odstavce `max-w-[46ch]`, `text-pretty`.

## Fotky

- `next/image` vždy, `fill` + `sizes`, `priority` jen pro hero.
- `alt` popisuje **co je na fotce**, ne klíčová slova.
- Rozměry `w`/`h` v `lib/site.ts` musí sedět — zjisti je skriptem
  (`node scripts/photo-dims.mjs`), nikdy neodhaduj.
- Fotky patří do `public/fotky/` s popisnými názvy (`rozvadec-bytovy-dum.jpg`).

## Přístupnost

- Skip link, `:focus-visible` outline, `aria-label` u ikonových tlačítek.
- Kontrast textu na fotce řeší gradient clona, ne ztmavení celé fotky.
- Lightbox: Radix Dialog, šipky na klávesnici, Esc zavírá.

## Hotovo znamená

`npx tsc --noEmit` a `npx next build` projdou bez chyb. Teprve pak commit.
Commit message česky, jedna věta o tom, co se změnilo.
