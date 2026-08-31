import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { Services } from '@/components/services';
import { Servis } from '@/components/servis';
import { Postup } from '@/components/postup';
import { Realizace } from '@/components/realizace';
import { Cenik } from '@/components/cenik';
import { Firma } from '@/components/firma';
import { Kontakt } from '@/components/kontakt';
import { Footer } from '@/components/footer';

export default function Page() {
  return (
    <>
      <Header />
      <main id="obsah">
        <Hero />
        <Services />
        <Servis />
        <Postup />
        <Realizace />
        <Cenik />
        <Firma />
        <Kontakt />
      </main>
      <Footer />
    </>
  );
}
