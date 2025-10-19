import { Card, CardContent } from "@/components/ui/card";
import { Users, Lightbulb, Award, Rocket } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Community",
    description: "Join a vibrant community of tech enthusiasts and professionals",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Engage with cutting-edge technology and research",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Strive for excellence in technical and professional development",
  },
  {
    icon: Rocket,
    title: "Growth",
    description: "Accelerate your career with networking and skill development",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="text-gradient">IEEE</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Building the future of technology, one innovation at a time
            </p>
          </div>

          {/* Main Content */}
          <Card className="bg-card/50 backdrop-blur-sm border-border card-shadow mb-12 animate-scale-in">
            <CardContent className="p-8 md:p-12">
              <p className="text-muted-foreground leading-relaxed text-lg mb-6">
                The IEEE Student Branch at our institute is a pioneering club and student branch affiliated with IEEE. 
                It provides a platform for students to engage with technology, conducts events, seminars, and webinars, 
                and network with professionals.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                The club hosts events like Robovanza, Masterclasses, Membership Drives and many more every year. 
                Being part of this club allows students to stay updated on the latest developments in the technical 
                and research fields. Led by a passionate student team and supported by faculty advisors, we offer a 
                stimulating environment to explore interests, hone skills, and prepare for a successful tech career.
              </p>
            </CardContent>
          </Card>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 group animate-fade-in card-shadow"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors group-hover:glow-effect">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
