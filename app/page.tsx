import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import RokaMethod from '@/components/RokaMethod';
import MenuSection from '@/components/MenuSection';
import BuildBowl from '@/components/BuildBowl';
import SidesDesserts from '@/components/SidesDesserts';
import Gallery from '@/components/Gallery';
import Testimonials from '@/components/Testimonials';
import Location from '@/components/Location';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <RokaMethod />
      <MenuSection />
      <BuildBowl />
      <SidesDesserts />
      <Gallery />
      <Testimonials />
      <Location />
      <Footer />
    </main>
  );
}
