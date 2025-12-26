import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter, Send } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/logo-new.png";
import { useCompanyInfo } from "@/hooks/useCompanyInfo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { getValue } = useCompanyInfo();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const companyName = getValue('company_name', 'I.K. Frimpong Construction Company Limited');
  const tagline = getValue('tagline', 'Building with Integrity and Excellence');
  const establishedYear = getValue('established_year', '2005');
  const address = getValue('address', 'P.O. Box 7108, Accra – North, Ghana');
  const phonePrimary = getValue('phone_primary', '0244539635');
  const phoneSecondary = getValue('phone_secondary', '0208890901');
  const contactEmail = getValue('email', 'ikfrimpong123@yahoo.com');

  // Social media links
  const facebookUrl = getValue('social_facebook', '');
  const instagramUrl = getValue('social_instagram', '');
  const linkedinUrl = getValue('social_linkedin', '');
  const twitterUrl = getValue('social_twitter', '');

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    
    try {
      const { error } = await supabase
        .from('newsletter_subscribers')
        .insert({ email: email.trim().toLowerCase() });

      if (error) {
        if (error.code === '23505') {
          // Duplicate email
          toast({
            title: "Already subscribed",
            description: "This email is already on our newsletter list.",
          });
        } else {
          throw error;
        }
      } else {
        toast({
          title: "Subscribed!",
          description: "Thank you for subscribing to our newsletter.",
        });
        setEmail("");
      }
    } catch (error: any) {
      console.error("Newsletter subscription error:", error);
      toast({
        title: "Error",
        description: "Failed to subscribe. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    { url: facebookUrl, icon: Facebook, label: "Facebook" },
    { url: instagramUrl, icon: Instagram, label: "Instagram" },
    { url: linkedinUrl, icon: Linkedin, label: "LinkedIn" },
    { url: twitterUrl, icon: Twitter, label: "Twitter" },
  ].filter(link => link.url);

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Company Info */}
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 rounded-lg overflow-hidden">
                  <img 
                    src={logo} 
                    alt="I.K. Frimpong Construction" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-lg leading-tight">
                    I.K. Frimpong
                  </span>
                  <span className="text-xs text-white/80">
                    Construction Co. Ltd.
                  </span>
                </div>
              </div>
              <p className="text-gray-300 dark:text-gray-400 text-sm leading-relaxed mb-4">
                {tagline} since {establishedYear}.
              </p>
              
              {/* Social Media Links */}
              {socialLinks.length > 0 && (
                <div className="flex items-center space-x-3 mt-4">
                  {socialLinks.map(({ url, icon: Icon, label }) => (
                    <a
                      key={label}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full bg-white/10 hover:bg-accent flex items-center justify-center transition-colors"
                      aria-label={label}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {["Home", "About", "Services", "Projects", "Team", "Contact"].map(
                  (link) => (
                    <li key={link}>
                      <button
                        onClick={() =>
                          document
                            .querySelector(`#${link.toLowerCase()}`)
                            ?.scrollIntoView({ behavior: "smooth" })
                        }
                        className="text-gray-300 dark:text-gray-400 hover:text-accent transition-colors text-sm"
                      >
                        {link}
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold text-lg mb-6">Contact Us</h4>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300 dark:text-gray-400 text-sm">
                    {address}
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <Phone className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                  <div className="text-gray-300 dark:text-gray-400 text-sm space-y-1">
                    <a href={`tel:+233${phonePrimary.replace(/^0/, '')}`} className="block hover:text-accent transition-colors">
                      {phonePrimary}
                    </a>
                    <a href={`tel:+233${phoneSecondary.replace(/^0/, '')}`} className="block hover:text-accent transition-colors">
                      {phoneSecondary}
                    </a>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <Mail className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                  <a
                    href={`mailto:${contactEmail}`}
                    className="text-gray-300 dark:text-gray-400 hover:text-accent transition-colors text-sm"
                  >
                    {contactEmail}
                  </a>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-bold text-lg mb-6">Newsletter</h4>
              <p className="text-gray-300 dark:text-gray-400 text-sm mb-4">
                Subscribe for project updates and construction insights.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                <Input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-accent"
                  required
                />
                <Button 
                  type="submit" 
                  className="w-full bg-accent hover:bg-accent/90"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    "Subscribing..."
                  ) : (
                    <>
                      Subscribe <Send className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-700 dark:border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-gray-400 dark:text-gray-500 text-sm text-center md:text-left">
                © {currentYear} I.K. Frimpong Construction Co. Ltd. All Rights
                Reserved.
              </p>
              <div className="flex items-center space-x-6 text-sm text-gray-400 dark:text-gray-500">
                <button className="hover:text-accent transition-colors">
                  Privacy Policy
                </button>
                <button className="hover:text-accent transition-colors">
                  Terms of Service
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
