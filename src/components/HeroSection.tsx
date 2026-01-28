import { ArrowRight, Sparkles, PawPrint } from "lucide-react";

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-16">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">AI-Powered Wildlife Identification</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Identify Animals by Their{" "}
              <span className="text-gradient">Footprints</span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              Advanced computer vision technology powered by CNNs to classify wildlife from footprint images. 
              Discover the animals around you with just a photo.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a href="#identify" className="btn-primary-glow inline-flex items-center gap-2">
                Start Identifying
                <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#about" className="btn-secondary-glow inline-flex items-center gap-2">
                Learn More
              </a>
            </div>
          </div>

          {/* Right Content - Paw Icon Card */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Glow Background */}
              <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-3xl animate-pulse-glow" />
              
              {/* Card */}
              <div className="relative glass-card glow-border p-12 lg:p-16 animate-float">
                <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-2xl bg-gradient-to-br from-primary/30 to-glow-secondary/20 flex items-center justify-center">
                  <PawPrint className="w-16 h-16 lg:w-20 lg:h-20 text-primary" />
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 rounded-full bg-primary/30 blur-sm" />
              <div className="absolute -bottom-6 -left-6 w-12 h-12 rounded-full bg-glow-secondary/20 blur-md" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
