import { Home, Building, ClipboardCheck, Wrench, PenTool } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: Home,
      title: "Residential Construction",
      description:
        "Custom-built homes designed to your specifications, from luxury estates to family residences.",
    },
    {
      icon: Building,
      title: "Commercial Buildings",
      description:
        "Modern commercial spaces including offices, retail centers, and mixed-use developments.",
    },
    {
      icon: ClipboardCheck,
      title: "Project Management",
      description:
        "End-to-end project oversight ensuring timelines, budgets, and quality standards are met.",
    },
    {
      icon: Wrench,
      title: "Renovation & Remodeling",
      description:
        "Transform existing spaces with expert renovation and modernization services.",
    },
    {
      icon: PenTool,
      title: "Consultancy & Design",
      description:
        "Professional architectural consultation and design support for your construction needs.",
    },
  ];

  return (
    <section id="services" className="bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="geometric-accent inline-block mb-4">
              <h2 className="text-primary">Our Services</h2>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive construction solutions tailored to meet your unique
              requirements
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card
                  key={index}
                  className="group hover:shadow-construction transition-all duration-300 hover:-translate-y-2 border-border overflow-hidden"
                >
                  <CardContent className="p-8">
                    <div className="mb-6">
                      <div className="w-16 h-16 bg-construction-teal-light rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                        <Icon className="h-8 w-8 text-primary group-hover:text-white transition-colors" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center bg-secondary p-12 rounded-2xl">
            <h3 className="text-2xl font-bold text-primary mb-4">
              Need a Custom Solution?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Every project is unique. Contact us to discuss your specific
              requirements and let us create a tailored solution for you.
            </p>
            <button
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="bg-gradient-gold text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity shadow-soft"
            >
              Discuss Your Project
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
