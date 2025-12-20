import { ArrowLeft, MapPin, Calendar, Building2, Clock } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link, useParams, useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProjectImageGallery from "@/components/ProjectImageGallery";

const ProjectDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: project, isLoading } = useQuery({
    queryKey: ["project", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("id", id)
        .single();

      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });

  const { data: galleryImages = [] } = useQuery({
    queryKey: ["project-images", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("project_images")
        .select("*")
        .eq("project_id", id)
        .order("display_order");

      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });

  const { data: relatedProjects } = useQuery({
    queryKey: ["related-projects", project?.category, id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("category", project?.category)
        .neq("id", id)
        .limit(3);

      if (error) throw error;
      return data;
    },
    enabled: !!project?.category,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="pt-32 pb-16">
          <div className="container mx-auto px-4">
            <div className="animate-pulse space-y-8">
              <div className="h-8 bg-muted rounded w-48" />
              <div className="h-[500px] bg-muted rounded-2xl" />
              <div className="space-y-4">
                <div className="h-10 bg-muted rounded w-2/3" />
                <div className="h-4 bg-muted rounded w-1/3" />
                <div className="h-32 bg-muted rounded" />
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="pt-32 pb-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl font-bold text-primary mb-4">Project Not Found</h1>
            <p className="text-muted-foreground mb-8">
              The project you're looking for doesn't exist or has been removed.
            </p>
            <Button onClick={() => navigate("/projects")}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Projects
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Back Button */}
      <div className="fixed top-24 left-4 md:left-8 z-20">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => navigate("/projects")}
          className="backdrop-blur-md bg-background/90 hover:bg-background shadow-lg border border-border/50"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          All Projects
        </Button>
      </div>

      {/* Image Gallery Section */}
      <section className="pt-20">
        <ProjectImageGallery
          mainImage={project.image_url}
          galleryImages={galleryImages}
          projectTitle={project.title}
        />
      </section>

      {/* Project Details */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Category Badge */}
              {project.category && (
                <span className="inline-block px-4 py-1.5 bg-accent/10 text-accent text-sm font-semibold rounded-full mb-6">
                  {project.category}
                </span>
              )}

              {/* Title */}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-8 leading-tight">
                {project.title}
              </h1>

              {/* Meta Info Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                {project.location && (
                  <div className="flex items-center gap-3 p-4 bg-card rounded-xl border border-border/50 shadow-soft">
                    <div className="p-2.5 bg-accent/10 rounded-lg">
                      <MapPin className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">Location</p>
                      <p className="font-medium text-foreground">{project.location}</p>
                    </div>
                  </div>
                )}
                {project.completion_date && (
                  <div className="flex items-center gap-3 p-4 bg-card rounded-xl border border-border/50 shadow-soft">
                    <div className="p-2.5 bg-accent/10 rounded-lg">
                      <Calendar className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">Completed</p>
                      <p className="font-medium text-foreground">
                        {new Date(project.completion_date).toLocaleDateString('en-US', { 
                          month: 'long', 
                          year: 'numeric' 
                        })}
                      </p>
                    </div>
                  </div>
                )}
                {project.category && (
                  <div className="flex items-center gap-3 p-4 bg-card rounded-xl border border-border/50 shadow-soft">
                    <div className="p-2.5 bg-accent/10 rounded-lg">
                      <Building2 className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">Category</p>
                      <p className="font-medium text-foreground">{project.category}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Description */}
              <div className="bg-card rounded-2xl border border-border/50 p-8 md:p-10 shadow-soft">
                <h2 className="text-xl font-semibold text-primary mb-5 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-accent" />
                  About This Project
                </h2>
                <p className="text-muted-foreground leading-relaxed text-lg whitespace-pre-wrap">
                  {project.description || "No description available for this project."}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects && relatedProjects.length > 0 && (
        <section className="py-16 bg-secondary/50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-8">
                Related Projects
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProjects.map((relatedProject, index) => (
                  <motion.div
                    key={relatedProject.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Link
                      to={`/projects/${relatedProject.id}`}
                      className="group block bg-card rounded-xl overflow-hidden shadow-soft hover:shadow-construction transition-all duration-300 border border-border/50"
                    >
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={relatedProject.image_url || "/placeholder.svg"}
                          alt={relatedProject.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-60" />
                      </div>
                      <div className="p-5">
                        <h3 className="font-bold text-primary group-hover:text-accent transition-colors">
                          {relatedProject.title}
                        </h3>
                        {relatedProject.location && (
                          <p className="text-sm text-muted-foreground flex items-center gap-1 mt-2">
                            <MapPin className="h-3 w-3" />
                            {relatedProject.location}
                          </p>
                        )}
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-primary mb-4">
              Interested in a Similar Project?
            </h2>
            <p className="text-muted-foreground mb-8">
              Let's discuss how we can bring your construction vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/#contact">
                <Button size="lg" className="bg-gradient-gold hover:opacity-90">
                  Get in Touch
                </Button>
              </Link>
              <Link to="/projects">
                <Button size="lg" variant="outline">
                  View All Projects
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProjectDetailPage;
