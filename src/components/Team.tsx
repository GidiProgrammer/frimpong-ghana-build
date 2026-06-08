import { User } from "lucide-react";
import { useEffect, useState } from "react";
import { sanityClient, imgSrc } from "@/lib/sanity";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

interface TeamMember {
  _id: string;
  name: string;
  position: string;
  qualification: string | null;
  photo?: any;
}

const Team = () => {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchTeamMembers = async () => {
      try {
        const data = await sanityClient.fetch<TeamMember[]>(
          `*[_type == "teamMember" && active == true] | order(displayOrder asc){
            _id, name, position, qualification, photo
          }`
        );
        setTeamMembers(data || []);
      } catch (error: any) {
        console.error('Error fetching team members:', error);
        toast({
          title: "Error",
          description: "Failed to load team members",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchTeamMembers();
  }, [toast]);

  return (
    <section id="team" className="bg-background h-screen flex items-center overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <AnimatedSection className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-border pb-10">
            <div className="max-w-xl">
              <span className="eyebrow mb-4">The People</span>
              <h2 className="text-primary mt-4">Engineers, project managers, craftspeople.</h2>
            </div>
            <p className="text-base text-muted-foreground max-w-md md:text-right">
              A multidisciplinary team led by seasoned professionals with decades
              of cumulative experience in Ghana&apos;s construction sector.
            </p>
          </AnimatedSection>

          {/* Team Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isLoading ? (
              // Loading skeleton
              Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="bg-card p-8 rounded-xl shadow-soft animate-pulse"
                >
                  <div className="w-24 h-24 bg-muted rounded-full mx-auto mb-6" />
                  <div className="h-6 bg-muted rounded w-3/4 mx-auto mb-2" />
                  <div className="h-4 bg-muted rounded w-1/2 mx-auto mb-3" />
                  <div className="h-4 bg-muted rounded w-2/3 mx-auto" />
                </div>
              ))
            ) : teamMembers.length > 0 ? (
              teamMembers.map((member, index) => (
                <motion.div
                  key={member._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="bg-card p-8 rounded-xl shadow-soft hover:shadow-construction transition-shadow duration-300 text-center group"
                >
                  <motion.div
                    className="w-24 h-24 bg-construction-teal-light rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-colors duration-300 overflow-hidden"
                    whileHover={{ scale: 1.1 }}
                  >
                    {member.photo ? (
                      <img
                        src={imgSrc(member.photo, 200, 200)}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="h-12 w-12 text-primary group-hover:text-white transition-colors" />
                    )}
                  </motion.div>
                  <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-accent font-semibold mb-3">
                    {member.position}
                  </p>
                  {member.qualification && (
                    <p className="text-sm text-muted-foreground">
                      {member.qualification}
                    </p>
                  )}
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-muted-foreground">No team members found</p>
              </div>
            )}
          </div>

          {/* Safety & Partnerships */}
          <div className="mt-20 grid md:grid-cols-2 gap-8">
            <motion.div 
              className="bg-primary text-white p-10 rounded-xl shadow-construction"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -4 }}
            >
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
            </motion.div>

            <motion.div 
              className="bg-secondary p-10 rounded-xl shadow-soft"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -4 }}
            >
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
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
