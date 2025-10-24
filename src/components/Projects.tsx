import { MapPin } from "lucide-react";
import residentialImage from "@/assets/project-residential.jpg";
import commercialImage from "@/assets/project-commercial.jpg";

const Projects = () => {
  const projects = [
    {
      name: "5-Bedroom Luxury Residence",
      location: "Shiashi, Accra",
      client: "Main Investment Ltd.",
      description: "Modern luxury home with premium finishes and landscaping",
      image: residentialImage,
    },
    {
      name: "7-Bedroom Executive Apartment",
      location: "East Legon, Accra",
      client: "Rev. Fitzgerald Odonkor",
      description: "Elegant residential complex with contemporary design",
      image: commercialImage,
    },
    {
      name: "Executive Residence",
      location: "Tantra Hills, Accra",
      client: "Mr. Bossman Ampadu",
      description: "Custom-built family home with spacious interiors",
      image: residentialImage,
    },
    {
      name: "6-Bedroom Family Home",
      location: "Shama Junction",
      client: "Rev. Amo-Addai & Dr. Maame Amo-Addai",
      description: "Traditional meets modern in this beautiful residence",
      image: commercialImage,
    },
    {
      name: "Multi-Unit Apartments",
      location: "Asofan, Accra",
      client: "Mrs. Dorcas Appiah",
      description: "Modern apartment complex with quality amenities",
      image: residentialImage,
    },
  ];

  return (
    <section id="projects" className="bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="geometric-accent inline-block mb-4">
              <h2 className="text-primary">Featured Projects</h2>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A showcase of our commitment to excellence and attention to detail
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-card rounded-xl overflow-hidden shadow-soft hover:shadow-construction transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center text-white text-sm">
                      <MapPin className="h-4 w-4 mr-1" />
                      {project.location}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Client: {project.client}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-16 text-center">
            <p className="text-muted-foreground mb-4">
              These are just a few examples of our completed projects.
            </p>
            <button
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="text-primary font-semibold hover:text-accent transition-colors inline-flex items-center"
            >
              Contact us to see our full portfolio
              <span className="ml-2">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
