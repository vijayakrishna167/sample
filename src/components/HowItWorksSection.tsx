import { Image, Cpu, Brain } from "lucide-react";

const HowItWorksSection = () => {
  const steps = [
    {
      icon: Image,
      title: "Image Processing",
      description: "Upload footprint images to preprocess and detect key patterns.",
    },
    {
      icon: Cpu,
      title: "Feature Extraction",
      description: "CNN-based feature extraction to analyze footprint structure.",
    },
    {
      icon: Brain,
      title: "CNN Classification",
      description: "Deep learning model classifies the animal species accurately.",
    },
  ];

  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our advanced AI system uses state-of-the-art deep learning to identify animals from their footprints.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="feature-card group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <step.icon className="w-7 h-7 text-primary" />
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {step.title}
              </h3>
              
              <p className="text-muted-foreground">
                {step.description}
              </p>

              {/* Step number */}
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-sm font-bold text-primary">{index + 1}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
