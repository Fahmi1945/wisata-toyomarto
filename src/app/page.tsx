import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import TourismGrid from '@/components/sections/TourismGrid';
import DestinationSpotlight from '@/components/sections/DestinationSpotlight';
import TourItinerary from '@/components/sections/TourItinerary';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TourismGrid />
      <DestinationSpotlight /> {/* Candi & Sumber Air */}
      <TourItinerary />        {/* Rute Tour Baru */}
      <Footer />
    </main>
  );
}