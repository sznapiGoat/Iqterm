# DESIGN.md: IQ Termo mountings s.r.o.

Styl: Řemeslo (web-starter/design/styly/remeslo.md)
Cíl webu: aby volali
Hlavní CTA: „703 316 853“ → tel:+420703316853 (hlavička, hero, ceník, kontakt, mobilní lišta)
Pro koho: majitel rodinného domu nebo stavebník v Ostravě, na mobilu. Do 10 s chce vědět:
dělají topení i klimu/rekuperaci, jezdí ke mně, kam zavolat.

## Jedna věta o vzhledu
Projektová dokumentace topenáře: řez domem jako ve výkresu, červená a modrá jako
přívod a zpátečka ve schématu otopné soustavy, ostré hrany a hairline linky jako
v protokolu, fotky z montáží místo stocku.

## Barvy (tailwind.config.ts)
- paper: #F4F3F0: pozadí
- paper.deep: #E8E7E1: střídání sekcí
- ink: #0E1216: text (16.95:1 na paper)
- ink.muted: #5A6169: popisky (5.65:1 na paper, 5.06:1 na paper.deep). Původní #69717A měl 4.46:1, neprošel.
- steel: #215C7B: větev vzduch, odkazy (6.57:1)
- signal: #C4421F: větev teplo + hlavní CTA (bílý text na signal 5.06:1)
- line: rgba(14,18,22,0.12): hairline linky
Odkud barvy jsou: konvence schémat vytápění (červená přívod / teplá, modrá zpátečka / studená).
Logo ani barvy firmy zatím nemáme. Až dodají, signal se přizpůsobí.

## Písmo (app/layout.tsx, vždy latin-ext)
- Display: Archivo 600/700 (zůstává): technický grotesk, sedí k výkresu.
- Text: Public Sans (místo Inter Tight; Inter a jeho varianty jsou v pravidla.md na černé listině).
- Mono: JetBrains Mono: čísla kroků, telefon, popisky fotek, legenda schématu.

## Tvary
- Zaoblení: 0 všude.
- Stíny: žádné.
- Linky: hairline 1 px, token line. Gradient `branch-rule` (červená → modrá) pryč.

## Hero
- Obsah: řez domem (SVG, podpis webu) + H1 s oborem a místem + telefon.
- Médium: žádná fotka, žádné video. Fotky mají 450–960 px, přes celou šířku by byly rozmazané.

## Sekce (pořadí a layout každé)
1. Hero: text vlevo, řez domem vpravo. Čísla v legendě jsou odkazy na řádky služeb.
2. Co montujeme: rejstřík po řádcích (název | popis + odrážky | fotka, pokud je), rozdělený
   na Teplo a Vzduch. Žádné karty.
3. Realizace: kontaktní arch (4 sloupce desktop, 2 mobil) z fotek, které nejsou v hero ani u služeb. Max. nativní velikost, lightbox nezvětšuje nad originál.
4. Jak to probíhá: vodorovná časová osa (desktop) / svislá (mobil). Čísla kroků jsou skutečné pořadí.
5. Servis (tmavá 1/2): tabulka co | jak často | proč.
6. Ceník: vlevo nadpis + telefon (sticky), vpravo „z čeho se skládá cena“ jako mřížka 2 × 2.
7. Kdo montuje: jeden „dokladový list“ (údaje o firmě) + odškrtávací seznam bez linek, co dostanete na papíře.
8. Kontakt (tmavá 2/2): velký telefon, e-mail, formulář.
Každá sekce jiný layout. Mřížka hairline karet maximálně jednou na stránce (kontakt).
Hlavička sekce vždy nadpis a pod ním text, nikdy nadpis vlevo a odstavec vpravo.

## Pohyb (design/motion.md)
- Wow efekt: žádný (Řemeslo).
- Nástup hero: nadpis → text → CTA, řez domem se dokreslí za 0.7 s (zpoždění 0.1–0.4 s).
- Reveal sekce jako celku, hover na odkazech, zvýraznění systému ve schématu při hover/focus legendy.
- Mobil: sticky lišta dole s telefonem, vyjede až pod hero (IntersectionObserver, ne scroll listener).

## Podpis (jedna věc, kterou si člověk zapamatuje)
Řez domem se čtyřmi systémy. Číslo v legendě ukáže systém ve výkresu a vede na jeho řádek ve službách.

## Zakázáno navíc pro tento projekt
- Stock video i stock fotky (Pexels nemá nic z Ostravy ani od této firmy).
- Konstrukce „X, ne Y“ v textech.
- Štítek (eyebrow) nad nadpisem, ani jednou. Impeccable ho bere jako zákaz.
- Různé popisky u tlačítek se stejnou akcí. Volání je všude ikona + číslo.
