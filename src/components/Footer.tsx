import { Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo-new.png";
import { useCompanyInfo } from "@/hooks/useCompanyInfo";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { getValue } = useCompanyInfo();

  const companyName = getValue('company_name', 'I.K. Frimpong Construction Company Limited');
  const tagline = getValue('tagline', 'Building with Integrity and Excellence');
  const establishedYear = getValue('established_year', '2005');
  const address = getValue('address', 'P.O. Box 7108, Accra – North, Ghana');
  const phonePrimary = getValue('phone_primary', '0244539635');
  const phoneSecondary = getValue('phone_secondary', '0208890901');
  const email = getValue('email', 'ikfrimpong123@yahoo.com');

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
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
              <p className="text-gray-400 dark:text-gray-500 text-sm">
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
                    href={`mailto:${email}`}
                    className="text-gray-300 dark:text-gray-400 hover:text-accent transition-colors text-sm"
                  >
                    {email}
                  </a>
                </li>
              </ul>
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
