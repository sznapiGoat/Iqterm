/**
 * Jediný zdroj pravdy pro obsah webu. Komponenty nikdy nemají text natvrdo,
 * berou ho odsud, aby se dal upravit na jednom místě.
 *
 * TODO od klienta (dokud tam nebude, drží to zástupné hodnoty):
 *   - IČO, DIČ, sídlo firmy
 *   - rok založení / kolik let v oboru
 *   - značky, se kterými dělá (Daikin, Vaillant, Zehnder…)
 *   - osvědčení: certifikát na F-plyny, plynařské oprávnění, revize
 *   - fotky z realizací do public/fotky/
 *   - ceny, i orientační
 */
export const site = {
  name: 'IQ Termo mountings s.r.o.',
  short: 'IQ Termo',
  tagline: 'Vytápění, chlazení a rekuperace v Ostravě',
  phone: '703 316 853',
  phoneHref: '+420703316853',
  email: 'iqtermomontaze@gmail.com',
  url: 'https://iqterm.cz',
  city: 'Ostrava',
  area: 'Ostrava a Moravskoslezský kraj',
  facebook: 'https://www.facebook.com/profile.php?id=61576195150253',
  instagram: 'https://www.instagram.com/iqtermomountings/',
} as const;

/** Údaje, které web dokládá. Prázdná hodnota se vypíše jako „doplnit“. */
export const identity: Array<{ label: string; value: string }> = [
  { label: 'Právní forma', value: 'společnost s ručením omezeným' },
  { label: 'IČO', value: '' },
  { label: 'Sídlo', value: 'Moravská Ostrava a Přívoz' },
  { label: 'Působnost', value: 'Ostrava a okolí do 50 km' },
  { label: 'Záruka na montáž', value: '' },
];

/** Dvě větve, na kterých stojí celý web: co hřeje a co žene vzduch. */
export type Branch = 'teplo' | 'vzduch';

export const branches: Array<{
  id: Branch;
  label: string;
  title: string;
  lead: string;
}> = [
  {
    id: 'teplo',
    label: 'Větev 01: teplo',
    title: 'Otopná soustava od zdroje po poslední smyčku',
    lead: 'Zdroj tepla, rozvody, podlahovka i radiátory. Děláme celek, ne jen výměnu kotle. Proto sedí teplotní spád a soustava nepřetápí.',
  },
  {
    id: 'vzduch',
    label: 'Větev 02: vzduch',
    title: 'Chlazení a řízené větrání s rekuperací',
    lead: 'Klimatizace a rekuperace se plánují spolu s topením, ne dodatečně. Rozvody se pak vejdou do podhledu a jednotka není slyšet v ložnici.',
  },
];

export type Service = {
  id: string;
  branch: Branch;
  title: string;
  lead: string;
  points: string[];
  photo: string;
  photoAlt: string;
  /** Co má být na fotce, dokud fotka není. Slouží i jako soupis pro klienta. */
  shot: string;
};

export const services: Service[] = [
  {
    id: 'podlahove-vytapeni',
    branch: 'teplo',
    title: 'Teplovodní podlahové vytápění',
    lead: 'Smyčky, rozdělovač, zálivka. Nízkoteplotní soustava, která se hodí k tepelnému čerpadlu i ke kondenzačnímu kotli.',
    points: [
      'rozteč smyček podle tepelné ztráty místnosti',
      'rozdělovač s průtokoměry a hlavicemi po místnostech',
      'tlaková zkouška před zalitím, protokol k předání',
    ],
    photo: '',
    photoAlt: '',
    shot: 'Natažené smyčky podlahovky před zálivkou, ideálně s rozdělovačem v záběru.',
  },
  {
    id: 'radiatory',
    branch: 'teplo',
    title: 'Radiátory a rozvody topení',
    lead: 'Nové rozvody i výměna v obydleném bytě. Měď, plast i ocel podle toho, co dává v daném domě smysl.',
    points: [
      'výměna kus za kus bez bourání, včetně přepočtu výkonu',
      'rozvody v drážkách nebo v podlaze, po dohodě s ostatními profesemi',
      'napuštění, odvzdušnění a zaregulování soustavy',
    ],
    photo: '',
    photoAlt: '',
    shot: 'Hotový radiátor s čistým napojením, nebo rozvody v drážce před zazděním.',
  },
  {
    id: 'zdroje-tepla',
    branch: 'teplo',
    title: 'Zdroje tepla a kotle',
    lead: 'Kondenzační plynové, elektrokotle i kotle na tuhá paliva. Včetně odtahu spalin, zabezpečovacího zařízení a uvedení do provozu.',
    points: [
      'kondenzační plynový kotel s ekvitermní regulací',
      'elektrokotel jako záloha nebo hlavní zdroj v úsporném domě',
      'kotel na tuhá paliva včetně akumulační nádoby',
    ],
    photo: '',
    photoAlt: '',
    shot: 'Kotelna po dokončení: kotel, čerpadlová skupina, srovnané rozvody.',
  },
  {
    id: 'tepelna-cerpadla',
    branch: 'vzduch',
    title: 'Tepelná čerpadla',
    lead: 'Vzduch-voda pro rodinné domy. Návrh podle skutečné tepelné ztráty, ne podle katalogového čísla.',
    points: [
      'venkovní jednotka na tichém místě, ne pod okno ložnice',
      'napojení na stávající soustavu i na novou podlahovku',
      'doladění ekvitermní křivky po prvním topném období',
    ],
    photo: '',
    photoAlt: '',
    shot: 'Venkovní jednotka na konzole s čistě vedeným potrubím a odvodem kondenzátu.',
  },
  {
    id: 'klimatizace',
    branch: 'vzduch',
    title: 'Klimatizace',
    lead: 'Split i multisplit pro byty, domy a provozovny. Chlazení v létě, přitápění v přechodném období.',
    points: [
      'výkon podle orientace a prosklení místnosti',
      'trasy chladiva v liště nebo skrytě ve stěně',
      'vakuování, tlaková zkouška a protokol o uvedení do provozu',
    ],
    photo: '',
    photoAlt: '',
    shot: 'Vnitřní jednotka na stěně v hotovém interiéru, ne v rozestavěném prostoru.',
  },
  {
    id: 'rekuperace',
    branch: 'vzduch',
    title: 'Řízené větrání s rekuperací',
    lead: 'Čerstvý vzduch bez otevírání oken a bez tepelných ztrát. Nejlépe se řeší v hrubé stavbě, doplnit jde ale i později.',
    points: [
      'rozvrh potrubí do podhledu nebo podlahy, přívod a odtah po místnostech',
      'jednotka v technické místnosti, s odvodem kondenzátu',
      'zaregulování průtoků a měření po dokončení',
    ],
    photo: '',
    photoAlt: '',
    shot: 'Rozvody rekuperace v podhledu před zaklopením, nejvíc vypovídající záběr.',
  },
];

/** Servis je samostatná sekce, ne služba mezi ostatními. */
export const servis = {
  label: 'Po montáži',
  title: 'Servis a povinné prohlídky',
  lead: 'Co namontujeme, to i servisujeme. A hlídáme lhůty, na které se běžně zapomíná.',
  items: [
    {
      title: 'Záruční a pozáruční servis',
      text: 'Na to, co jsme montovali, jezdíme i po záruce. Náhradní díly řešíme přímo s dodavatelem.',
    },
    {
      title: 'Servisní prohlídka klimatizace',
      text: 'Jednou ročně: vyčištění výparníku a filtrů, kontrola množství chladiva, odtok kondenzátu. Bez toho klesá výkon a roste spotřeba.',
    },
    {
      title: 'Prohlídka tepelného čerpadla',
      text: 'Kontrola chladivového okruhu, tlaků, expanzní nádoby a nastavení regulace před topnou sezónou.',
    },
    {
      title: 'Kontrola těsnosti chladiva',
      text: 'U zařízení nad zákonnou hranicí náplně je pravidelná kontrola těsnosti povinná. Vedeme k ní záznamy.',
    },
  ],
};

export const process: Array<{ step: string; title: string; text: string }> = [
  {
    step: '01',
    title: 'Telefon nebo zpráva',
    text: 'Řeknete, o jaký dům jde a co potřebujete. Většina se dá odhadnout hned po telefonu.',
  },
  {
    step: '02',
    title: 'Prohlídka na místě',
    text: 'Přijedeme se podívat, změříme, co je potřeba, a probereme varianty. V Ostravě a okolí bez poplatku.',
  },
  {
    step: '03',
    title: 'Nabídka po položkách',
    text: 'Písemná nabídka rozepsaná na materiál, práci a termín. Platí, dokud ji nezměníte vy.',
  },
  {
    step: '04',
    title: 'Montáž',
    text: 'Domluvený termín, po sobě se uklízí. U rozestavěných domů se koordinujeme s ostatními řemesly.',
  },
  {
    step: '05',
    title: 'Zkoušky a předání',
    text: 'Tlaková zkouška, zaregulování, zaškolení obsluhy a papíry: protokoly, záruční listy, revize.',
  },
  {
    step: '06',
    title: 'Servis',
    text: 'Ozveme se před další sezónou. Prohlídky a lhůty si hlídáme za vás.',
  },
];

export type Photo = {
  src: string;
  alt: string;
  caption: string;
  group: string;
  w: number;
  h: number;
};

/** w/h jsou povinné, drží layout bez skoků. Zjisti je skriptem, ne odhadem. */
export const photos: Photo[] = [
  {
    src: '/fotky/venkovni-jednotka-konzole.webp',
    alt: 'Venkovní jednotka Ariston na ocelové konzoli u staré cihlové stěny, izolované potrubí svedené obloukem do zdi.',
    caption: 'Venkovní jednotka na konzoli',
    group: 'vse',
    w: 446,
    h: 700,
  },
  {
    src: '/fotky/venkovni-jednotka-na-ramu.webp',
    alt: 'Venkovní jednotka postavená na pozinkovaném rámu u hrubé stavby z cihelných bloků, potrubí vedené k základu.',
    caption: 'Venkovní jednotka na rámu',
    group: 'vse',
    w: 384,
    h: 384,
  },
  {
    src: '/fotky/plynovy-kotel-rozvody.webp',
    alt: 'Nástěnný plynový kotel v rozestavěném domě s napojenými měděnými rozvody a uzávěry pod ním.',
    caption: 'Nástěnný plynový kotel',
    group: 'vse',
    w: 450,
    h: 450,
  },
  {
    src: '/fotky/kotelna-zasobnik-akumulace.webp',
    alt: 'Technická místnost se zásobníkovým ohřívačem, dvěma expanzními nádobami a černou akumulační nádrží.',
    caption: 'Zásobník a akumulace',
    group: 'vse',
    w: 450,
    h: 420,
  },
  {
    src: '/fotky/rozvody-vzt-dve-vetve.webp',
    alt: 'Dvě větve ohebného hliníkového potrubí vedené od jednotky pod stropem technické místnosti, vedle modrá hadice.',
    caption: 'Rozvody větrání, dvě větve',
    group: 'vse',
    w: 523,
    h: 700,
  },
  {
    src: '/fotky/vzt-potrubi-jednotka.webp',
    alt: 'Ohebné vzduchotechnické potrubí svedené ke stěnové jednotce s ovládacím panelem.',
    caption: 'Potrubí u jednotky',
    group: 'vse',
    w: 450,
    h: 450,
  },
  {
    src: '/fotky/stoupacka-vzt-v-rohu.webp',
    alt: 'Svislá stoupačka vzduchotechnického potrubí vedená v rohu místnosti od podlahy ke stropu.',
    caption: 'Stoupačka v rohu místnosti',
    group: 'vse',
    w: 523,
    h: 700,
  },
  {
    src: '/fotky/odtah-v-podkrovi.webp',
    alt: 'Bílé plastové potrubí odtahu vedené mezi krokvemi v zatepleném podkroví, s revizním kusem a objímkou.',
    caption: 'Odtah vedený podkrovím',
    group: 'vse',
    w: 960,
    h: 960,
  },
  {
    src: '/fotky/vyusteni-nad-strechou.webp',
    alt: 'Vyústění odtahu s hlavicí vedle zděného komína nad pálenou střešní krytinou.',
    caption: 'Vyústění nad střechou',
    group: 'vse',
    w: 450,
    h: 450,
  },
];

/** Filtr má smysl teprve zhruba od dvanácti fotek, do té doby jen překáží. */
export const photoGroups: Array<{ id: string; label: string }> = [
  { id: 'vse', label: 'Vše' },
];

export type PriceGroup = {
  title: string;
  lead: { label: string; price: string; unit: string };
  note: string;
  rows: Array<{ label: string; value: string }>;
};

/** Zatím prázdné. Dokud nejsou reálná čísla, ceník ukazuje, z čeho se cena skládá. */
export const priceGroups: PriceGroup[] = [];

export const priceFactors: Array<{ title: string; text: string }> = [
  {
    title: 'Velikost a stav domu',
    text: 'Novostavba v hrubé stavbě je jiná zakázka než výměna zdroje v obydleném bytě. Rozhoduje přístup a kolik se musí obcházet.',
  },
  {
    title: 'Zvolená technologie',
    text: 'Elektrokotel, kondenzační kotel a tepelné čerpadlo se v pořizovací ceně liší násobně. V provozních nákladech se to obrací.',
  },
  {
    title: 'Trasy rozvodů',
    text: 'Skrytě ve stěně a v podhledu je dražší než v liště. Nejlevnější je rozhodnout o tom před omítkami.',
  },
  {
    title: 'Termín',
    text: 'Klimatizace montovaná v květnu je levnější a rychlejší než ta v půlce července.',
  },
];

/** Texty hero sekce. */
export const hero = {
  label: 'Ostrava a okolí · od zdroje po výdech',
  titleA: 'Teplo a čerstvý vzduch',
  titleB: 'v jednom domě',
  lead: 'Montujeme vytápění, klimatizace, tepelná čerpadla a řízené větrání s rekuperací pro rodinné a bytové domy i pro provozovny. Jeden dodavatel na topení i vzduch znamená, že se systémy neperou mezi sebou.',
  ctaSecondary: 'Co montujeme',
  notes: ['Prohlídka na místě bez poplatku'],
};

/** Legenda k řezu domem v hero sekci. Čísla odpovídají kresbě. */
export const schemaLegend: Array<{ n: string; label: string; branch: Branch }> = [
  { n: '1', label: 'Podlahovka', branch: 'teplo' },
  { n: '2', label: 'Zdroj tepla', branch: 'teplo' },
  { n: '3', label: 'Klimatizace', branch: 'vzduch' },
  { n: '4', label: 'Rekuperace', branch: 'vzduch' },
];

/** Hlavičky sekcí: štítek, nadpis, lead. */
export const sections = {
  sluzby: {
    label: 'Co montujeme',
    title: 'Dvě větve, které se v domě potkávají',
    lead: 'Topení a vzduchotechnika se obvykle dělají zvlášť a pak se hádají o místo v podhledu. Děláme obojí, takže se rozvody rozvrhnou naráz.',
  },
  postup: {
    label: 'Jak to probíhá',
    title: 'Od telefonu po první topnou sezónu',
    lead: 'Šest kroků, které u každé zakázky proběhnou stejně. Vždycky víte, co bude dál a kdy.',
  },
  realizace: {
    label: 'Realizace',
    title: 'Hotové zakázky z Ostravy a okolí',
    lead: 'Snímky z montáží: venkovní jednotky, kotelny a rozvody větrání. Fotíme je průběžně na stavbě, ne v ateliéru.',
    leadPrazdno: 'Fotky z dokončených montáží doplňujeme. Zatím je tady vidět, co na nich bude.',
    prazdnyRamecek: 'Místo pro fotku',
  },
  cenik: {
    label: 'Ceník',
    title: 'Cena se počítá z domu, ne z ceníku',
    lead: 'Paušální ceny za montáž topení nebo klimatizace jsou vždycky buď nadsazené, nebo se pak doúčtovávají. Nabídku děláme na konkrétní dům a rozepisujeme ji po položkách.',
    vyzva: 'Zavolejte a řekněte, o jaký dům jde. Orientační rozpětí uslyšíte rovnou po telefonu, přesnou nabídku pošleme po prohlídce.',
  },
  firma: {
    label: 'Kdo montuje',
    udajeLabel: 'Údaje o firmě',
    nazevLabel: 'Název',
    siteLabel: 'Průběžně z montáží',
    title: 'Než někoho pustíte do domu, chcete vědět, kdo to je',
    lead: 'Proto je tady na jednom místě všechno, co si jde ověřit: údaje o firmě i to, co po montáži zůstane na papíře.',
  },
  kontakt: {
    label: 'Kontakt',
    title: 'Nejrychlejší je telefon',
    lead: 'Bereme ho i z lešení. Když se nedovoláte, jsme v hluku a voláme zpátky.',
    formLabel: 'Nebo napište',
    formLead: 'Vyplňte, co potřebujete, a odešlete. Otevře se vám e-mail s předvyplněnou zprávou, nic se nikam neukládá.',
    kdeLabel: 'Kde jezdíme',
    kde: 'Ostrava a Moravskoslezský kraj. Dál po domluvě, u větších zakázek bez problému.',
    kdyLabel: 'Kdy volat',
    kdy: 'Po–Pá 7:00–18:00. O víkendu pište, ozveme se v pondělí.',
  },
};

/** Co zákazník dostane na papíře. Ikona se páruje v components/firma.tsx. */
export const footerLead =
  'montáže vytápění, chlazení a řízeného větrání v Ostravě a okolí.';

export const doklady: Array<{ id: string; title: string; text: string }> = [
  {
    id: 'nabidka',
    title: 'Nabídka po položkách',
    text: 'Materiál a práce rozepsané zvlášť. Vidíte, za co platíte, a dá se to porovnat s konkurencí.',
  },
  {
    id: 'protokoly',
    title: 'Protokoly ze zkoušek',
    text: 'Tlaková zkouška topení, vakuování a tlaková zkouška chladivového okruhu, zaregulování průtoků.',
  },
  {
    id: 'zaruka',
    title: 'Záruční list a návody',
    text: 'Papíry od výrobce i od nás, zaškolení obsluhy na místě. Ne odkaz na PDF někde na webu.',
  },
  {
    id: 'faktura',
    title: 'Faktura od firmy',
    text: 'Fakturuje s.r.o. se sídlem v Ostravě, ne anonymní parta. Doklad je součástí předání.',
  },
];

export const nav = [
  { href: '#sluzby', label: 'Služby' },
  { href: '#servis', label: 'Servis' },
  { href: '#postup', label: 'Jak to probíhá' },
  { href: '#realizace', label: 'Realizace' },
  { href: '#cenik', label: 'Ceník' },
  { href: '#kontakt', label: 'Kontakt' },
];
