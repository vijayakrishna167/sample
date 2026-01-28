import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import UploadSection from "@/components/UploadSection";
import SampleFootprintsSection from "@/components/SampleFootprintsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <HowItWorksSection />
        <UploadSection />
        <SampleFootprintsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
