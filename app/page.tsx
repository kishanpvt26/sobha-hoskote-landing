import Hero from "@/sections/Hero";
import ProjectHighlights from "@/sections/ProjectHighlights";
import PricingDetails from "@/sections/PricingDetails";
import WhySobha from "@/sections/WhySobha";
import MasterPlan from "@/sections/MasterPlan";
import Amenities from "@/sections/Amenities";
import FloorPlans from "@/sections/FloorPlans";
import Gallery from "@/sections/Gallery";
import LocationAdvantages from "@/sections/LocationAdvantages";
import AboutSobha from "@/sections/AboutSobha";
import FAQs from "@/sections/FAQs";
import FinalCTA from "@/sections/FinalCTA";
import Footer from "@/sections/Footer";
import Popup from "@/components/Popup";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <ProjectHighlights />
      <PricingDetails />
      <WhySobha />
      <MasterPlan />
      <Amenities />
      <FloorPlans />
      <Gallery />
      <LocationAdvantages />
      <AboutSobha />
      <FAQs />
      <FinalCTA />
      <Footer />
      <Popup />
    </main>
  );
}
