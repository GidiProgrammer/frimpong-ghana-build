import { Building2, Users, Trophy, Shield } from "lucide-react";

const About = () => {
  const stats = [
    { icon: Building2, label: "Projects", value: "100+" },
    { icon: Users, label: "Team Members", value: "50+" },
    { icon: Trophy, label: "Awards", value: "15+" },
    { icon: Shield, label: "Safety Record", value: "100%" },
  ];

  return (
    <section id="about" className="bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* About Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <div className="geometric-accent">
                <h2 className="text-primary mb-4">About Us</h2>
              </div>
              <h3 className="text-2xl text-muted-foreground">
                We build more than structures — we build trust, excellence, and
                lasting relationships.
              </h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2005, <strong>I.K. Frimpong Construction Company Limited</strong> has
                  grown to become one of Ghana's most trusted names in
                  construction and project management. We are a proudly
                  Ghanaian-owned firm committed to delivering exceptional
                  quality in every project we undertake.
                </p>
                <p>
                  Our journey began with a simple mission: to provide
                  construction services that exceed expectations while
                  maintaining the highest standards of integrity and
                  professionalism. Today, we continue to honor that commitment
                  through every building we construct and every client
                  relationship we nurture.
                </p>
                <p>
                  With over two decades of experience, we specialize in
                  residential construction, commercial buildings, project
                  management, and real estate development. Our portfolio spans
                  across Ghana, serving both corporate entities and private
                  clients who demand excellence.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="bg-card p-6 rounded-xl shadow-soft hover:shadow-construction transition-all duration-300 hover:-translate-y-1"
                  >
                    <Icon className="h-10 w-10 text-primary mb-3" />
                    <div className="text-3xl font-bold text-primary mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Vision, Mission & Values */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Vision */}
            <div className="bg-card p-8 rounded-xl shadow-soft">
              <div className="w-12 h-1 bg-gradient-gold mb-4" />
              <h3 className="text-xl font-bold text-primary mb-4">
                Our Vision
              </h3>
              <p className="text-muted-foreground">
                To be a leading force in Ghana's construction industry
                recognized for quality, trust, and innovation.
              </p>
            </div>

            {/* Mission */}
            <div className="bg-card p-8 rounded-xl shadow-soft">
              <div className="w-12 h-1 bg-gradient-gold mb-4" />
              <h3 className="text-xl font-bold text-primary mb-4">
                Our Mission
              </h3>
              <p className="text-muted-foreground">
                To deliver high-quality, cost-effective, and sustainable
                construction services that exceed client expectations.
              </p>
            </div>

            {/* Core Values */}
            <div className="bg-gradient-hero text-white p-8 rounded-xl shadow-construction">
              <div className="w-12 h-1 bg-accent mb-4" />
              <h3 className="text-xl font-bold mb-4">Core Values</h3>
              <ul className="space-y-2 text-sm">
                <li>• Integrity</li>
                <li>• Quality Excellence</li>
                <li>• Customer Commitment</li>
                <li>• Innovation</li>
                <li>• Teamwork</li>
                <li>• Safety First</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
