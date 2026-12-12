import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Advantages from "@/components/Advantages";
import Menu from "@/components/Menu";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Contacts from "@/components/Contacts";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";
import ParallaxDecor from "@/components/ParallaxDecor";
import SeasonalPopup from "@/components/SeasonalPopup";

export default function Home() {
  return (
    <div className="min-h-screen bg-cream text-coffee">
      <ParallaxDecor />
      <Header />
      <main>
        <Hero />
        <Advantages />
        <Menu />
        <About />
        <Gallery />
        <Reviews />
        <Contacts />
        <BookingForm />
      </main>
      <Footer />
      <SeasonalPopup />
    </div>
  );
}
