import { MapPin, ArrowRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { sanityClient, imgSrc } from "@/lib/sanity";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const Projects = () => {
  const { data: projects, isLoading } = useQuery({
    queryKey: ["featured-projects"],
    queryFn: async () => {
      return await sanityClient.fetch<any[]>(
        `*[_type == "project" && featured == true] | order(displayOrder asc, _createdAt desc){
          _id, title, description, category, location, mainImage
        }`
      );
    },
  });

  const featured = projects?.[0];
  const rest = projects?.slice(1) ?? [];

  return (
    <section id="projects" className="bg-secondary h-screen flex items-center overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Editorial header */}
          <AnimatedSection className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-border pb-10">
            <div className="max-w-xl">
              <span className="eyebrow mb-4">Featured Work — Issue No. 01</span>
              <h2 className="text-primary mt-4">Projects engineered to last.</h2>
            </div>
            <p className="text-base text-muted-foreground max-w-md md:text-right">
              A curated selection of residential, commercial and infrastructure
              work delivered across Ghana since 2005.
            </p>
          </AnimatedSection>

          {isLoading && (
            <div className="text-center py-16 text-muted-foreground">Loading projects...</div>
          )}

          {!isLoading && featured && (
            <motion.article
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="grid lg:grid-cols-12 gap-8 mb-20 group"
            >
              <div className="lg:col-span-8 relative overflow-hidden bg-card shadow-editorial">
                <motion.img
                  src={imgSrc(featured.mainImage, 1400, 900)}
                  alt={featured.title}
                  className="w-full h-[420px] md:h-[520px] object-cover"
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
                <div className="absolute top-6 left-6 bg-accent text-accent-foreground px-3 py-1 text-xs uppercase tracking-widest font-semibold">
                  Cover Story
                </div>
              </div>
              <div className="lg:col-span-4 flex flex-col justify-end space-y-5 lg:pb-4">
                {featured.category && (
                  <span className="text-xs uppercase tracking-[0.25em] text-accent font-semibold">
                    {featured.category}
                  </span>
                )}
                <h3 className="text-3xl md:text-4xl text-primary leading-tight">
                  {featured.title}
                </h3>
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-2 text-accent" />
                  {featured.location}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {featured.description}
                </p>
              </div>
            </motion.article>
          )}

          {/* Secondary grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {isLoading ? (
              null
            ) : !projects || projects.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <p className="text-muted-foreground">No featured projects available yet.</p>
              </div>
            ) : (
              rest.map((project: any, index: number) => (
                <motion.div
                  key={project._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="group flex flex-col"
                >
                  <div className="relative h-64 overflow-hidden bg-card mb-5">
                    <motion.img
                      src={imgSrc(project.mainImage, 800, 600)}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                  {project.category && (
                    <span className="text-[10px] uppercase tracking-[0.25em] text-accent font-semibold mb-2">
                      {project.category}
                    </span>
                  )}
                  <h3 className="text-xl text-primary mb-2 group-hover:text-accent transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <div className="flex items-center text-xs text-muted-foreground mb-3">
                    <MapPin className="h-3 w-3 mr-1.5" />
                    {project.location}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </motion.div>
              ))
            )}
          </div>

          {/* Additional Info */}
          <AnimatedSection className="mt-16 text-center" delay={0.3}>
            <p className="text-muted-foreground mb-4">
              These are just a few examples of our completed projects.
            </p>
            <Link
              to="/projects"
              className="inline-flex items-center text-primary font-semibold hover:text-accent transition-colors group"
            >
              View All Projects
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default Projects;
