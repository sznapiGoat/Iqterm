import type { Metadata, Viewport } from 'next';
import { Archivo, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import { site } from '@/lib/site';
import './globals.css';

// Tři řezy: display na nadpisy, sans na text, mono na štítky. Vždy latin-ext kvůli češtině.
const display = Archivo({
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const sans = Inter_Tight({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-sans',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const description =
  'Montáže vytápění, klimatizací, tepelných čerpadel a rekuperace v Ostravě. Podlahovka, kotle, servis i povinné prohlídky. IQ Termo mountings s.r.o., tel. 703 316 853.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Vytápění, klimatizace a rekuperace Ostrava | IQ Termo mountings',
    template: `%s | ${site.name}`,
  },
  description,
  keywords: [
    'vytápění Ostrava',
    'podlahové vytápění',
    'klimatizace Ostrava',
    'tepelná čerpadla',
    'rekuperace',
    'montáž kotle',
    'servis klimatizace',
  ],
  openGraph: {
    title: site.name,
    description,
    url: site.url,
    siteName: site.name,
    locale: 'cs_CZ',
    type: 'website',
  },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = {
  themeColor: '#0E1216',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HVACBusiness',
  name: site.name,
  telephone: site.phoneHref,
  email: site.email,
  url: site.url,
  description,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Ostrava',
    addressCountry: 'CZ',
  },
  areaServed: site.area,
  sameAs: [site.facebook, site.instagram],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="cs"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body>
        <a
          href="#obsah"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
        >
          Přeskočit na obsah
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
