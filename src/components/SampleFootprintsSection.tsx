import { PawPrint } from "lucide-react";

const SampleFootprintsSection = () => {
  const animals = [
    { name: "Tiger", icon: "🐅" },
    { name: "Lion", icon: "🦁" },
    { name: "Wolf", icon: "🐺" },
    { name: "Bear", icon: "🐻" },
    { name: "Elephant", icon: "🐘" },
  ];

  return (
    <section id="gallery" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Sample <span className="text-gradient">Footprints</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our database of animal footprints to learn more about wildlife identification.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {animals.map((animal, index) => (
            <div
              key={animal.name}
              className="sample-card group cursor-pointer"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Footprint placeholder */}
              <div className="aspect-square bg-gradient-to-br from-secondary to-muted flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                
                {/* Paw pattern */}
                <div className="relative">
                  <PawPrint className="w-16 h-16 text-primary/40 group-hover:text-primary/60 transition-colors" />
                  <div className="absolute -top-2 -right-2 text-2xl">{animal.icon}</div>
                </div>
              </div>
              
              {/* Animal name */}
              <div className="p-4 text-center">
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {animal.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SampleFootprintsSection;
