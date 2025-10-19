import { Card, CardContent } from "@/components/ui/card";
import { Cpu, Code, GraduationCap, Zap, Bot, Radio, Users2 } from "lucide-react";

const societies = [
  {
    icon: Cpu,
    name: "Circuits and Systems Society",
    description: "Exploring the world of circuits, systems, and signal processing",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Code,
    name: "Computer Society",
    description: "Advancing computing technology and software innovation",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: GraduationCap,
    name: "Education Society",
    description: "Promoting excellence in education and learning methodologies",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Zap,
    name: "Power and Energy Society",
    description: "Powering the future with sustainable energy solutions",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Bot,
    name: "Robotics and Automation",
    description: "Building intelligent systems and autonomous technologies",
    color: "from-red-500 to-rose-500",
  },
  {
    icon: Radio,
    name: "Signal Processing Society",
    description: "Processing and analyzing signals for modern applications",
    color: "from-indigo-500 to-violet-500",
  },
  {
    icon: Users2,
    name: "Women in Engineering",
    description: "Empowering women to excel in engineering and technology",
    color: "from-pink-500 to-purple-500",
  },
];

export const Societies = () => {
  return (
    <section id="societies" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="text-gradient">Societies</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              IEEE comprises seven specialized societies, each focused on specific areas of engineering and technology
            </p>
          </div>

          {/* Societies Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {societies.map((society, index) => (
              <Card
                key={index}
                className="bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 group cursor-pointer animate-fade-in card-shadow overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 relative">
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${society.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                  
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-all duration-300 group-hover:glow-effect">
                      <society.icon className="w-7 h-7 text-primary group-hover:scale-110 transition-transform" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                      {society.name}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {society.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
