import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { Services } from '@/components/services';
import { Realizace } from '@/components/realizace';
import { Postup } from '@/components/postup';
import { Servis } from '@/components/servis';
import { Cenik } from '@/components/cenik';
import { Firma } from '@/components/firma';
import { Kontakt } from '@/components/kontakt';
import { Footer } from '@/components/footer';
import { CallBar } from '@/components/call-bar';

export default function Page() {
  return (
    <>
      <Header />
      <main id="obsah">
        <Hero />
        <Services />
        <Realizace />
        <Postup />
        <Servis />
        <Cenik />
        <Firma />
        <Kontakt />
      </main>
      <Footer />
      <CallBar />
    </>
  );
}
