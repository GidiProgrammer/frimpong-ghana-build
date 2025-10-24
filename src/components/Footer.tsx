import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Company Info */}
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center font-bold text-xl">
                  IK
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
              <p className="text-white/80 text-sm leading-relaxed mb-4">
                Building with Integrity and Excellence since 2005.
              </p>
              <p className="text-white/60 text-sm">
                Your trusted partner for construction and project management in Ghana.
              </p>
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
                        className="text-white/80 hover:text-accent transition-colors text-sm"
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
                  <span className="text-white/80 text-sm">
                    P.O. Box 7108, Accra – North, Ghana
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <Phone className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                  <div className="text-white/80 text-sm">
                    <div>0244539635</div>
                    <div>0208890901</div>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <Mail className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                  <a
                    href="mailto:ikfrimpong123@yahoo.com"
                    className="text-white/80 hover:text-accent transition-colors text-sm"
                  >
                    ikfrimpong123@yahoo.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-white/60 text-sm text-center md:text-left">
                © {currentYear} I.K. Frimpong Construction Co. Ltd. All Rights
                Reserved.
              </p>
              <div className="flex items-center space-x-6 text-sm text-white/60">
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
