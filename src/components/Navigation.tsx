import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Moon, Sun, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import { useAuth } from "@/hooks/useAuth";
import logo from "@/assets/logo-new.png";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { isAdmin } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects", isPage: true },
    { name: "Team", href: "#team" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)] ${
        isScrolled
          ? "bg-background/25 backdrop-blur-2xl py-1"
          : "bg-background/15 backdrop-blur-2xl py-2"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className={`flex items-center justify-between transition-all duration-500 ${
          isScrolled ? "h-12" : "h-14"
        }`}>
          {/* Logo */}
          <button 
            onClick={() => scrollToSection("#home")}
            className="flex items-center space-x-3 group"
          >
            <div className={`transition-all duration-500 ease-in-out overflow-hidden rounded-lg ${
              isScrolled ? "w-10 h-10" : "w-14 h-14"
            }`}>
              <img 
                src={logo} 
                alt="I.K. Frimpong Construction" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="flex flex-col">
              <span className={`font-bold leading-tight text-primary transition-all duration-500 ${
                isScrolled ? "text-base" : "text-lg"
              }`}>
                I.K. Frimpong
              </span>
              <span className={`text-muted-foreground transition-all duration-500 ${
                isScrolled ? "text-[10px]" : "text-xs"
              }`}>
                Construction Co. Ltd.
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="relative text-sm text-foreground hover:text-primary transition-colors font-medium group py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-gold transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
            <Link
              to="/blog"
              className="relative text-sm text-foreground hover:text-primary transition-colors font-medium group py-2"
            >
              Blog
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-gold transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Button
              onClick={() => scrollToSection("#contact")}
              className="bg-gradient-gold hover:opacity-90 transition-all duration-300 hover:scale-105"
            >
              Request Quote
            </Button>
            {isAdmin && (
              <Link to="/admin">
                <Button variant="outline" size="icon" title="Admin Dashboard">
                  <Settings className="h-4 w-4" />
                </Button>
              </Link>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="ml-2"
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
            <button
              className="p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 bg-background/70 backdrop-blur-2xl border border-white/10 rounded-xl mt-2 animate-fade-in">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="block w-full text-left py-3 px-4 hover:bg-secondary transition-colors rounded-md"
              >
                {link.name}
              </button>
            ))}
            <Link
              to="/blog"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full text-left py-3 px-4 hover:bg-secondary transition-colors rounded-md"
            >
              Blog
            </Link>
            <div className="px-4 pt-2 space-y-2">
              <Button
                onClick={() => scrollToSection("#contact")}
                className="w-full bg-gradient-gold hover:opacity-90"
              >
                Request Quote
              </Button>
              {isAdmin && (
                <Link to="/admin" className="block">
                  <Button variant="outline" className="w-full">
                    <Settings className="mr-2 h-4 w-4" />
                    Admin Dashboard
                  </Button>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
