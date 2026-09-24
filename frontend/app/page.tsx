import CategoriesSection from "@/components/home/CategoriesSection";
import CitiesSection from "@/components/home/CitiesSection";
import Footer from "@/components/home/Footer";
import HeroSection from "@/components/home/HeroSection";
import Navbar from "@/components/home/Navbar";
import PopularPlaces from "@/components/home/PopularPlaces";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf9f6] text-zinc-900">
      <Navbar />

      <HeroSection />
      <CitiesSection />
      <PopularPlaces />
      <CategoriesSection />

      <Footer />
    </main>
  );
}
