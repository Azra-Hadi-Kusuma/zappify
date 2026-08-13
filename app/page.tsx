import GlassNavbar from "@/components/GlassNavbar";
import HeroSection from "@/components/HeroSection";
import LogoMarquee from "@/components/LogoMarquee";
import BentoFeatures from "@/components/BentoFeatures";
import StatsBand from "@/components/StatsBand";
import InteractiveTour from "@/components/InteractiveTour";
import FrictionlessWaitlist from "@/components/FrictionlessWaitlist";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <GlassNavbar />
      <main id="main">
        <HeroSection />
        <LogoMarquee />
        <BentoFeatures />
        <StatsBand />
        <InteractiveTour />
        <FrictionlessWaitlist />
      </main>
      <Footer />
    </>
  );
}
