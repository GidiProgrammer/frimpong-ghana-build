import { useState } from "react";
import { MapPin, Calendar, ArrowLeft, Filter } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { sanityClient, imgSrc } from "@/lib/sanity";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const ProjectsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const { data: projects, isLoading } = useQuery({
    queryKey: ["all-projects"],
    queryFn: async () => {
      return await sanityClient.fetch<any[]>(
        `*[_type == "project"] | order(displayOrder asc, _createdAt desc){
          _id, title, description, category, location, completionDate, mainImage
        }`
      );
    },
  });

  // Get unique categories
  const categories = ["All", ...new Set(projects?.map((p) => p.category).filter(Boolean) || [])];

  // Filter projects
  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects?.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-hero text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <Link
              to="/"
              className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors group"
            >
              <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="text-accent">Projects</span>
            </h1>
            <p className="text-xl text-white/80">
              Explore our portfolio of completed construction projects across Ghana
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-secondary border-b border-border sticky top-16 z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 overflow-x-auto pb-2">
            <Filter className="h-5 w-5 text-muted-foreground flex-shrink-0" />
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category as string)}
                className={`flex-shrink-0 transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-primary hover:bg-primary/90"
                    : "hover:border-primary hover:text-primary"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-card rounded-xl overflow-hidden animate-pulse">
                  <div className="h-56 bg-muted" />
                  <div className="p-6 space-y-3">
                    <div className="h-4 bg-muted rounded w-3/4" />
                    <div className="h-3 bg-muted rounded w-1/2" />
                    <div className="h-3 bg-muted rounded w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : !filteredProjects || filteredProjects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-muted-foreground text-lg">
                No projects found in this category.
              </p>
            </motion.div>
          ) : (
            <motion.div
              layout
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project: any, index: number) => (
                  <motion.div
                    key={project._id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Link
                      to={`/projects/${project._id}`}
                      className="group block bg-card rounded-xl overflow-hidden shadow-soft hover:shadow-construction transition-all duration-300 cursor-pointer"
                    >
                      <div className="relative h-56 overflow-hidden">
                        <motion.img
                          src={imgSrc(project.mainImage, 800, 600)}
                          alt={project.title}
                          className="w-full h-full object-cover"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.5 }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                          <div className="flex items-center text-white text-sm">
                            <MapPin className="h-4 w-4 mr-1" />
                            {project.location}
                          </div>
                          {project.completionDate && (
                            <div className="flex items-center text-white text-sm">
                              <Calendar className="h-4 w-4 mr-1" />
                              {new Date(project.completionDate).getFullYear()}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                          {project.title}
                        </h3>
                        {project.category && (
                          <span className="inline-block px-3 py-1 bg-secondary text-xs font-medium text-muted-foreground rounded-full mb-3">
                            {project.category}
                          </span>
                        )}
                        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
                          {project.description}
                        </p>
                        <span className="inline-flex items-center text-accent text-sm font-medium mt-4 group-hover:underline">
                          View Details →
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-primary mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss how we can bring your construction vision to life.
            </p>
            <Link to="/#contact">
              <Button size="lg" className="bg-gradient-gold hover:opacity-90">
                Get in Touch
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProjectsPage;
