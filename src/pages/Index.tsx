import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import TheStory from "@/components/TheStory";
import Spaces from "@/components/Spaces";
import DishShowcase from "@/components/DishShowcase";
import MenuSection from "@/components/MenuSection";
import ReelsSection from "@/components/ReelsSection";
import Reserve from "@/components/Reserve";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";

const Index = () => (
  <div className="noise-grain">
    <Navbar />
    <Hero />
    <Marquee />
    <TheStory />
    <Spaces />
    <DishShowcase />
    <MenuSection />
    <ReelsSection />
    <Reserve />
    <Footer />
    <MobileBar />
    {/* Bottom padding for mobile bar */}
    <div className="lg:hidden h-[60px]" />
  </div>
);

export default Index;
