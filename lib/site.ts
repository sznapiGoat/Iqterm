/**
 * Jediný zdroj pravdy pro obsah webu. Komponenty nikdy nemají text natvrdo,
 * berou ho odsud, aby se dal upravit na jednom místě.
 *
 * TODO od klienta (dokud tam nebude, drží to zástupné hodnoty):
 *   - IČO, DIČ, přesné sídlo firmy
 *   - do jaké vzdálenosti jezdí (pole „Působnost" v identity)
 *   - provozní doba a jestli je prohlídka na místě zdarma
 *   - jestli platí cenová nabídka po nějakou dobu
 *   - rok založení / kolik let v oboru
 *   - značky, se kterými dělá (Daikin, Vaillant, Zehnder…)
 *   - osvědčení: certifikát na F-plyny, plynařské oprávnění, revize
 *   - fotky v plném rozlišení (současné jsou stažené z Facebooku, max. 960 px)
 *   - fotky podlahovky a radiátorů
 *   - ceny, i orientační
 *   - logo a barvy firmy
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
  area: 'Ostrava a okolí',
  facebook: 'https://www.facebook.com/profile.php?id=61576195150253',
  instagram: 'https://www.instagram.com/iqtermomountings/',
} as const;

/** Údaje, které web dokládá. Prázdná hodnota se nevypisuje. */
export const identity: Array<{ label: string; value: string }> = [
  { label: 'Právní forma', value: 'společnost s ručením omezeným' },
  { label: 'IČO', value: '' },
  { label: 'Sídlo', value: 'Moravská Ostrava a Přívoz' },
  { label: 'Působnost', value: '' },
  { label: 'Záruka na montáž', value: '' },
];

/** Dvě větve, na kterých stojí celý web: co hřeje a co žene vzduch. */
export type Branch = 'teplo' | 'vzduch';

export const branches: Array<{
  id: Branch;
  title: string;
  lead: string;
}> = [
  {
    id: 'teplo',
    title: 'Otopná soustava od zdroje po poslední smyčku',
    lead: 'Zdroj tepla, rozvody, podlahovka i radiátory. Když navrhujeme celou soustavu, sedí teplotní spád a dům se nepřetápí.',
  },
  {
    id: 'vzduch',
    title: 'Chlazení a řízené větrání s rekuperací',
    lead: 'Klimatizaci a rekuperaci plánujeme spolu s topením. Rozvody se pak vejdou do podhledu a jednotka není slyšet v ložnici.',
  },
];

export type Service = {
  id: string;
  branch: Branch;
  title: string;
  lead: string;
  points: string[];
  /** Cesta k fotce z `photos`. Fotka se pak v galerii neopakuje. */
  photo?: string;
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
    photo: '/fotky/plynovy-kotel-rozvody.webp',
    shot: 'Kotelna po dokončení: kotel, čerpadlová skupina, srovnané rozvody.',
  },
  {
    id: 'tepelna-cerpadla',
    branch: 'vzduch',
    title: 'Tepelná čerpadla',
    lead: 'Vzduch-voda pro rodinné domy. Výkon navrhujeme podle tepelné ztráty domu.',
    points: [
      'venkovní jednotka mimo okna ložnic',
      'napojení na stávající soustavu i na novou podlahovku',
      'doladění ekvitermní křivky po prvním topném období',
    ],
    photo: '/fotky/venkovni-jednotka-na-ramu.webp',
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
    photo: '/fotky/venkovni-jednotka-konzole.webp',
    shot: 'Vnitřní jednotka na stěně v hotovém interiéru.',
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
    photo: '/fotky/rozvody-vzt-dve-vetve.webp',
    shot: 'Rozvody rekuperace v podhledu před zaklopením, nejvíc vypovídající záběr.',
  },
];

/** Servis je samostatná sekce, ne služba mezi ostatními. */
export const servis = {
  title: 'Servis a povinné prohlídky',
  lead: 'Co namontujeme, to i servisujeme. Klimatizace a tepelná čerpadla navíc potřebují pravidelnou prohlídku, aby držely výkon.',
  cols: { what: 'Co', often: 'Jak často', why: 'Co se dělá' },
  items: [
    {
      title: 'Záruční a pozáruční servis',
      often: 'když je potřeba',
      text: 'Na to, co jsme montovali, jezdíme i po záruce.',
    },
    {
      title: 'Servisní prohlídka klimatizace',
      often: '1× ročně',
      text: 'Vyčištění výparníku a filtrů, kontrola množství chladiva, odtok kondenzátu. Bez toho klesá výkon a roste spotřeba.',
    },
    {
      title: 'Prohlídka tepelného čerpadla',
      often: 'před topnou sezónou',
      text: 'Kontrola chladivového okruhu, tlaků, expanzní nádoby a nastavení regulace.',
    },
    {
      title: 'Kontrola těsnosti chladiva',
      often: 'podle náplně, ze zákona',
      text: 'U zařízení nad zákonnou hranicí náplně chladiva je pravidelná kontrola těsnosti povinná.',
    },
  ],
};

export const process: Array<{ step: string; title: string; text: string }> = [
  {
    step: '01',
    title: 'Telefon nebo zpráva',
    text: 'Řeknete, o jaký dům jde a co potřebujete.',
  },
  {
    step: '02',
    title: 'Prohlídka na místě',
    text: 'Přijedeme se podívat, změříme, co je potřeba, a probereme varianty.',
  },
  {
    step: '03',
    title: 'Nabídka po položkách',
    text: 'Písemná nabídka rozepsaná na materiál, práci a termín.',
  },
  {
    step: '04',
    title: 'Montáž',
    text: 'U rozestavěných domů se montáž koordinuje s ostatními řemesly.',
  },
  {
    step: '05',
    title: 'Zkoušky a předání',
    text: 'Tlaková zkouška, zaregulování a předání dokladů: protokoly, záruční listy, revize.',
  },
  {
    step: '06',
    title: 'Servis',
    text: 'Záruční i pozáruční servis a pravidelné prohlídky.',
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
    src: '/fotky/odtah-v-podkrovi.webp',
    alt: 'Bílé plastové potrubí odtahu vedené mezi krokvemi v zatepleném podkroví, s revizním kusem a objímkou.',
    caption: 'Odtah spalin vedený podkrovím',
    group: 'vse',
    w: 960,
    h: 960,
  },
  {
    src: '/fotky/vyusteni-nad-strechou.webp',
    alt: 'Vyústění odtahu s hlavicí vedle zděného komína nad pálenou střešní krytinou.',
    caption: 'Vyústění odtahu nad střechou',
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
    src: '/fotky/stoupacka-vzt-v-rohu.webp',
    alt: 'Svislá stoupačka vzduchotechnického potrubí vedená v rohu místnosti od podlahy ke stropu.',
    caption: 'Stoupačka větrání v rohu místnosti',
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
];

/** Fotka v hero. Jediná ve větším rozlišení (960 px), proto ona. */
const heroPhotoSrc = '/fotky/odtah-v-podkrovi.webp';

/** Fotky, které nejsou v hero ani u žádné služby. Jinak by se v galerii opakovaly. */
export const galleryPhotos = photos.filter(
  (p) => p.src !== heroPhotoSrc && !services.some((s) => s.photo === p.src),
);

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
    title: 'Rozsah dodávky',
    text: 'Jiná částka je za samotnou montáž, když si techniku pořídíte sami, a jiná za dodávku i s montáží.',
  },
];

/** Texty hero sekce. H1 nese obor a místo, kvůli lidem i vyhledávání. */
export const hero = {
  title: 'Topení, klimatizace a rekuperace v Ostravě',
  lead: 'Podlahovka, kotle, tepelná čerpadla, klimatizace a rekuperace. Topení i vzduchotechniku navrhujeme naráz, aby si rozvody v domě nepřekážely.',
  ctaSecondary: 'Co montujeme',
  photo: heroPhotoSrc,
};

/** Legenda k řezu domem v hero sekci. Čísla odpovídají kresbě, `service` je kotva řádku služby. */
export const schemaLegend: Array<{
  n: string;
  label: string;
  branch: Branch;
  service: string;
}> = [
  { n: '1', label: 'Podlahovka', branch: 'teplo', service: 'podlahove-vytapeni' },
  { n: '2', label: 'Zdroj tepla', branch: 'teplo', service: 'zdroje-tepla' },
  { n: '3', label: 'Klimatizace', branch: 'vzduch', service: 'klimatizace' },
  { n: '4', label: 'Rekuperace', branch: 'vzduch', service: 'rekuperace' },
];

/** Hlavičky sekcí. Štítky nad nadpisy nejsou schválně, nadpis stačí. */
export const sections = {
  sluzby: {
    title: 'Topení, chlazení a větrání od jedné firmy',
    lead: 'Topení a vzduchotechnika se obvykle dělají zvlášť a pak se hádají o místo v podhledu. Děláme obojí, takže se rozvody rozvrhnou naráz.',
  },
  postup: {
    title: 'Od telefonu po první topnou sezónu',
    lead: 'Šest kroků, které u každé zakázky proběhnou stejně. Vždycky víte, co bude dál a kdy.',
  },
  realizace: {
    title: 'Další zakázky z Ostravy a okolí',
    lead: 'Vyústění odtahu, kotelna a rozvody větrání. Fotky ke kotli, jednotkám a rekuperaci jsou u služeb výš.',
    leadPrazdno: 'Fotky z dokončených montáží doplňujeme. Zatím je tady vidět, co na nich bude.',
    prazdnyRamecek: 'Místo pro fotku',
    zavrit: 'Zavřít',
    predchozi: 'Předchozí fotka',
    dalsi: 'Další fotka',
  },
  cenik: {
    title: 'Cenu počítáme pro konkrétní dům',
    lead: 'Paušální cenu za montáž topení nebo klimatizace bez prohlídky neřekneme. Nabídku připravíme pro váš dům a rozepíšeme ji po položkách.',
    vyzva: 'Zavolejte a řekněte, o jaký dům jde. Orientační rozpětí uslyšíte rovnou po telefonu, přesnou nabídku pošleme po prohlídce.',
    faktoryTitle: 'Z čeho se cena skládá',
  },
  firma: {
    udajeLabel: 'Údaje o firmě',
    nazevLabel: 'Název',
    siteLabel: 'Průběžně z montáží',
    dokladyTitle: 'Co dostanete na papíře',
    title: 'Než někoho pustíte do domu, chcete vědět, kdo to je',
    lead: 'Údaje o firmě na jednom místě a přehled dokladů, které ke správně odvedené montáži patří.',
  },
  kontakt: {
    title: 'Nejrychlejší je telefon',
    lead: 'Když se nedovoláte, jsme na montáži v hluku. Zkuste to za chvíli nebo napište.',
    telefonLabel: 'Telefon',
    emailLabel: 'E-mail',
    formLabel: 'Nebo napište',
    formLead: 'Vyplňte, co potřebujete, a odešlete. Otevře se vám e-mail s předvyplněnou zprávou, nic se nikam neukládá.',
    pole: {
      jmeno: 'Jméno',
      kontakt: 'Telefon nebo e-mail',
      zprava: 'O jaký dům jde a co potřebujete',
    },
    odeslat: 'Odeslat poptávku',
    povinne: 'Všechna tři pole jsou povinná.',
    odeslano: 'Otevřel se vám e-mailový program s předvyplněnou zprávou. Když se neotevřel, napište přímo na',
    predmet: 'Poptávka z webu',
    kdeLabel: 'Kde jezdíme',
    kde: 'Ostrava a okolí.',
  },
};

export const footerLead =
  'montáže vytápění, chlazení a řízeného větrání v Ostravě a okolí.';

/** Co zákazník dostane na papíře. */
export const doklady: Array<{ id: string; title: string; text: string }> = [
  {
    id: 'nabidka',
    title: 'Nabídka po položkách',
    text: 'Materiál a práce rozepsané zvlášť, aby se nabídka dala porovnat s konkurencí.',
  },
  {
    id: 'protokoly',
    title: 'Protokoly ze zkoušek',
    text: 'Tlaková zkouška topení, vakuování a tlaková zkouška chladivového okruhu, zaregulování průtoků.',
  },
  {
    id: 'zaruka',
    title: 'Záruční list a návody',
    text: 'Záruční list a návody od výrobce dostanete na papíře při předání.',
  },
  {
    id: 'faktura',
    title: 'Faktura od firmy',
    text: 'Fakturuje společnost s ručením omezeným se sídlem v Ostravě.',
  },
];

/** Popisky navigací pro čtečky obrazovky, ať se dají rozlišit. */
export const navLabels = {
  hlavni: 'Hlavní navigace',
  mobil: 'Menu',
  paticka: 'Odkazy v patičce',
};

/** Pořadí odpovídá pořadí sekcí na stránce. */
export const nav = [
  { href: '#sluzby', label: 'Služby' },
  { href: '#realizace', label: 'Realizace' },
  { href: '#postup', label: 'Jak to probíhá' },
  { href: '#servis', label: 'Servis' },
  { href: '#cenik', label: 'Ceník' },
  { href: '#kontakt', label: 'Kontakt' },
];
