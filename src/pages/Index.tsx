import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Societies } from "@/components/Societies";
import { Events } from "@/components/Events";
import { Team } from "@/components/Team";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ShaderAnimation } from "@/components/ui/shader-animation";

const Index = () => {
  return (
    <div className="min-h-screen relative">
      {/* Global Shader Animation Background */}
      <div className="fixed inset-0 z-0">
        <ShaderAnimation />
      </div>
      
      {/* Stronger Gradient Overlay */}
      <div className="fixed inset-0 z-10 bg-gradient-to-b from-background/98 via-background/96 to-background/98"></div>
      
      {/* All Content */}
      <div className="relative z-20">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Societies />
          <Events />
          <Team />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
