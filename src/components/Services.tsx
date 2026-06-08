import { Home, Building, ClipboardCheck, Wrench, PenTool } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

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
    <section id="services" className="bg-background h-screen flex items-center overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <AnimatedSection className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-border pb-10">
            <div className="max-w-xl">
              <span className="eyebrow mb-4">What we do</span>
              <h2 className="text-primary mt-4">Services built on engineering rigor.</h2>
            </div>
            <p className="text-base text-muted-foreground max-w-md md:text-right">
              From single-family homes to commercial infrastructure — every
              engagement is planned, costed and supervised in-house.
            </p>
          </AnimatedSection>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="group hover:shadow-editorial transition-all duration-300 border-border bg-card rounded-none overflow-hidden h-full">
                    <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }}>
                      <CardContent className="p-8">
                        <div className="mb-6">
                          <motion.div 
                            className="w-16 h-16 bg-construction-teal-light rounded-xl flex items-center justify-center group-hover:bg-primary transition-colors duration-300"
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            transition={{ duration: 0.3 }}
                          >
                            <Icon className="h-8 w-8 text-primary group-hover:text-white transition-colors" />
                          </motion.div>
                        </div>
                        <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {service.description}
                        </p>
                      </CardContent>
                    </motion.div>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* CTA */}
          <AnimatedSection className="mt-16 text-center bg-secondary p-12 rounded-2xl" delay={0.2}>
            <h3 className="text-2xl font-bold text-primary mb-4">
              Need a Custom Solution?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Every project is unique. Contact us to discuss your specific
              requirements and let us create a tailored solution for you.
            </p>
            <motion.button
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="bg-gradient-gold text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity shadow-soft"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Discuss Your Project
            </motion.button>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default Services;
