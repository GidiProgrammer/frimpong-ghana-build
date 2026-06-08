import { Building2, Users, Trophy, Shield } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { useCompanyInfo } from "@/hooks/useCompanyInfo";

const About = () => {
  const { getValue, loading } = useCompanyInfo();

  const stats = [
    { icon: Building2, label: "Projects", value: "100+" },
    { icon: Users, label: "Team Members", value: "50+" },
    { icon: Trophy, label: "Awards", value: "15+" },
    { icon: Shield, label: "Safety Record", value: "100%" },
  ];

  const companyName = getValue('company_name', 'I.K. Frimpong Construction Company Limited');
  const establishedYear = getValue('established_year', '2005');
  const aboutIntro = getValue('about_intro', `Founded in ${establishedYear}, ${companyName} has grown to become one of Ghana's most trusted names in construction and project management.`);
  const aboutDescription = getValue('about_description', 'With a commitment to excellence and integrity, we have successfully delivered numerous residential, commercial, and infrastructure projects across Ghana.');
  const mission = getValue('mission', 'To deliver high-quality, cost-effective, and sustainable construction services that exceed client expectations.');
  const vision = getValue('vision', 'To be a leading force in Ghana\'s construction industry recognized for quality, trust, and innovation.');

  return (
    <section id="about" className="bg-secondary h-screen flex items-center overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* About Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <AnimatedSection className="space-y-6">
              <span className="eyebrow">About the firm</span>
              <h2 className="text-primary">
                Two decades of building Ghana, brick by deliberate brick.
              </h2>
              <h3 className="text-xl text-muted-foreground font-body font-light leading-relaxed">
                We build more than structures — we build trust, excellence and
                lasting relationships.
              </h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>{aboutIntro}</p>
                <p>{aboutDescription}</p>
                <p>
                  With over two decades of experience, we specialize in
                  residential construction, commercial buildings, project
                  management, and real estate development. Our portfolio spans
                  across Ghana, serving both corporate entities and private
                  clients who demand excellence.
                </p>
              </div>
            </AnimatedSection>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ y: -4, scale: 1.02 }}
                    className="bg-card p-6 rounded-xl shadow-soft hover:shadow-construction transition-shadow duration-300"
                  >
                    <Icon className="h-10 w-10 text-primary mb-3" />
                    <div className="text-3xl font-bold text-primary mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Vision, Mission & Values */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Our Vision",
                content: vision,
                isAccent: false,
              },
              {
                title: "Our Mission",
                content: mission,
                isAccent: false,
              },
              {
                title: "Core Values",
                content: null,
                isAccent: true,
                values: ["Integrity", "Quality Excellence", "Customer Commitment", "Innovation", "Teamwork", "Safety First"],
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className={`p-8 rounded-xl ${
                  item.isAccent
                    ? "bg-gradient-hero text-white shadow-construction"
                    : "bg-card shadow-soft"
                }`}
              >
                <div className={`w-12 h-1 ${item.isAccent ? "bg-accent" : "bg-gradient-gold"} mb-4`} />
                <h3 className={`text-xl font-bold mb-4 ${item.isAccent ? "" : "text-primary"}`}>
                  {item.title}
                </h3>
                {item.content ? (
                  <p className={item.isAccent ? "" : "text-muted-foreground"}>
                    {item.content}
                  </p>
                ) : (
                  <ul className="space-y-2 text-sm">
                    {item.values?.map((value) => (
                      <li key={value}>• {value}</li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
