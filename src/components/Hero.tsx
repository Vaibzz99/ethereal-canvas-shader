import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";
import { ShaderAnimation } from "@/components/ui/shader-animation";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Shader Animation Background */}
      <div className="absolute inset-0 z-0">
        <ShaderAnimation />
      </div>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-background/95 via-background/80 to-background/95"></div>

      {/* Content */}
      <div className="container mx-auto px-4 z-20 relative">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 backdrop-blur-sm border border-primary/20 mb-8 animate-scale-in">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">
              Empowering Innovation Since 2024
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Welcome to{" "}
            <span className="text-gradient">IEEE Student Branch</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            The IEEE Student Branch is a pioneering club providing a platform for students to engage with technology, 
            network with professionals, and stay updated on the latest developments in technical and research fields.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="glow-effect group">
              Explore Societies
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="outline" className="border-primary/20 hover:bg-primary/10">
              View Events
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
            <div className="text-center">
              <h3 className="text-3xl md:text-4xl font-bold text-gradient mb-2">7+</h3>
              <p className="text-sm text-muted-foreground">Societies</p>
            </div>
            <div className="text-center">
              <h3 className="text-3xl md:text-4xl font-bold text-gradient mb-2">500+</h3>
              <p className="text-sm text-muted-foreground">Members</p>
            </div>
            <div className="text-center">
              <h3 className="text-3xl md:text-4xl font-bold text-gradient mb-2">50+</h3>
              <p className="text-sm text-muted-foreground">Events</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary rounded-full"></div>
        </div>
      </div>
    </section>
  );
};
