import { User } from "lucide-react";

const Team = () => {
  const teamMembers = [
    {
      name: "Mr. I.K. Frimpong",
      position: "Managing Director",
      qualification: "B.Sc. Construction Management",
    },
    {
      name: "Mr. Isaac Appiah",
      position: "Assistant Director",
      qualification: "B.Sc. Civil Engineering",
    },
    {
      name: "Christian Telfer",
      position: "Quantity Surveyor",
      qualification: "B.Sc. Quantity Surveying",
    },
    {
      name: "Steven Nkrumah",
      position: "Accountant",
      qualification: "ACCA Certified",
    },
    {
      name: "Addie Sarpong",
      position: "Civil Engineer",
      qualification: "B.Eng. Civil Engineering",
    },
    {
      name: "Eric Owusu",
      position: "Site Supervisor",
      qualification: "HND Construction Technology",
    },
  ];

  return (
    <section id="team" className="bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="geometric-accent inline-block mb-4">
              <h2 className="text-primary">Our Team</h2>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Meet the experienced professionals behind our success
            </p>
          </div>

          {/* Team Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-xl shadow-soft hover:shadow-construction transition-all duration-300 hover:-translate-y-2 text-center group"
              >
                <div className="w-24 h-24 bg-construction-teal-light rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <User className="h-12 w-12 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                  {member.name}
                </h3>
                <p className="text-accent font-semibold mb-3">
                  {member.position}
                </p>
                <p className="text-sm text-muted-foreground">
                  {member.qualification}
                </p>
              </div>
            ))}
          </div>

          {/* Safety & Partnerships */}
          <div className="mt-20 grid md:grid-cols-2 gap-8">
            <div className="bg-primary text-white p-10 rounded-xl shadow-construction">
              <h3 className="text-2xl font-bold mb-4">
                Health & Safety First
              </h3>
              <p className="leading-relaxed opacity-90">
                Safety is paramount in everything we do. Our team maintains the
                highest safety standards on every project, ensuring the
                well-being of our workers, clients, and the community. We
                implement comprehensive safety protocols and provide ongoing
                training to maintain our perfect safety record.
              </p>
            </div>

            <div className="bg-secondary p-10 rounded-xl shadow-soft">
              <h3 className="text-2xl font-bold text-primary mb-4">
                Strategic Partnerships
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                We collaborate with leading construction firms and industry
                partners to deliver exceptional results. Our partnerships with
                companies like <strong>Zakhem Construction Ltd.</strong> enable
                us to take on larger projects and bring diverse expertise to
                every job.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
