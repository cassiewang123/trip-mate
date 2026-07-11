import Hero from '@/components/Hero';
import DestinationInspiration from '@/components/DestinationInspiration';
import GuideGenerator from '@/components/GuideGenerator';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Hero />
      <DestinationInspiration />
      <GuideGenerator />
      <Footer />
    </main>
  );
}
