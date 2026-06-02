import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowDown } from "lucide-react";
import heroImage from "@/assets/hero-construction.jpg";

const Hero = () => {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-end overflow-hidden -mt-24 bg-primary text-primary-foreground"
    >
      {/* Background image with deep navy editorial overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="I.K. Frimpong Construction site in Ghana"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[hsl(215_68%_8%)]/95 via-[hsl(215_68%_12%)]/85 to-[hsl(189_56%_25%)]/70" />
        <div className="absolute inset-0 blueprint-pattern opacity-30 mix-blend-overlay" />
      </div>

      {/* Decorative editorial grid lines */}
      <div className="absolute inset-0 z-0 pointer-events-none hidden lg:block">
        <div className="absolute top-0 bottom-0 left-1/2 w-px bg-white/10" />
        <div className="absolute top-0 bottom-0 left-[16.6%] w-px bg-white/5" />
        <div className="absolute top-0 bottom-0 right-[16.6%] w-px bg-white/5" />
      </div>

      <div className="container mx-auto px-4 relative z-10 pb-16 pt-40 md:pt-48">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          {/* Left: editorial headline */}
          <div className="lg:col-span-8 space-y-8 animate-fade-up">
            <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.28em] text-accent">
              <span className="h-px w-10 bg-accent" />
              <span>Est. 2005 — Accra, Ghana</span>
            </div>

            <h1 className="font-heading font-semibold text-white leading-[0.95] text-[2.75rem] sm:text-6xl lg:text-7xl xl:text-[5.5rem] tracking-tight">
              Building the
              <br />
              <span className="italic font-light text-accent">infrastructure</span>
              <br />
              of modern Ghana.
            </h1>

            <p className="text-base md:text-lg text-white/75 max-w-xl leading-relaxed font-light">
              I.K. Frimpong Construction Company Limited delivers residential,
              commercial and infrastructure projects engineered for permanence —
              with integrity, safety and excellence at every layer.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button
                size="lg"
                onClick={scrollToContact}
                className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-6 text-sm uppercase tracking-wider font-semibold rounded-none shadow-construction group"
              >
                Request a Proposal
                <ArrowRight className="ml-3 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() =>
                  document
                    .querySelector("#projects")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="bg-transparent border-white/30 text-white hover:bg-white/10 hover:text-white px-8 py-6 text-sm uppercase tracking-wider font-semibold rounded-none"
              >
                View Our Portfolio
              </Button>
            </div>
          </div>

          {/* Right: editorial stats column */}
          <div className="lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-8 space-y-8 animate-fade-up">
            {[
              { value: "20+", label: "Years of operation", note: "Since 2005" },
              { value: "100+", label: "Projects delivered", note: "Across Ghana" },
              { value: "100%", label: "Safety record", note: "Zero major incidents" },
            ].map((stat) => (
              <div key={stat.label} className="border-b border-white/10 pb-6 last:border-0">
                <div className="font-heading text-4xl md:text-5xl font-semibold text-white">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm uppercase tracking-widest text-white/70">
                  {stat.label}
                </div>
                <div className="text-xs text-white/50 mt-1">{stat.note}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll cue */}
        <div className="mt-16 flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-white/50">
          <ArrowDown className="h-3 w-3 animate-bounce" />
          Scroll to explore
        </div>
      </div>
    </section>
  );
};

export default Hero;
