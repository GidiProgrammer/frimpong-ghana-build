import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-construction.jpg";

const Hero = () => {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden -mt-24"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Construction site"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/85 to-slate-900/75 dark:from-slate-950/95 dark:via-slate-950/85 dark:to-slate-950/75 blueprint-pattern" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 text-center text-white dark:text-gray-50">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-up">
          <div className="space-y-4">
            <div className="inline-block px-4 py-2 bg-accent/20 backdrop-blur-sm rounded-full text-accent font-semibold text-sm animate-delay-100 animate-fade-up">
              Established 2005 • Ghanaian Excellence
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-delay-200 animate-fade-up">
              Building with Integrity
              <br />
              and <span className="text-accent">Excellence</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 dark:text-gray-100 max-w-2xl mx-auto animate-delay-300 animate-fade-up">
              Leading construction and project management services across Ghana,
              delivering quality that stands the test of time.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-delay-400 animate-fade-up">
            <Button
              size="lg"
              onClick={scrollToContact}
              className="bg-accent hover:bg-accent/90 text-white px-8 py-6 text-lg shadow-construction group"
            >
              Request a Quote
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() =>
                document
                  .querySelector("#projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 px-8 py-6 text-lg"
            >
              View Our Work
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto pt-12 animate-delay-400 animate-fade-up">
            <div className="text-center">
              <div className="text-4xl font-bold text-accent">20+</div>
              <div className="text-white/80 dark:text-gray-200 mt-1">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent">100+</div>
              <div className="text-white/80 dark:text-gray-200 mt-1">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent">100%</div>
              <div className="text-white/80 dark:text-gray-200 mt-1">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/70 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
