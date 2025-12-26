import { useState } from "react";
import { Phone, X, MessageCircle } from "lucide-react";
import { useCompanyInfo } from "@/hooks/useCompanyInfo";
import { motion, AnimatePresence } from "framer-motion";

const FloatingContact = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { getValue } = useCompanyInfo();

  const phonePrimary = getValue('phone_primary', '0244539635');
  const phoneSecondary = getValue('phone_secondary', '0208890901');

  // Format phone for WhatsApp (Ghana country code +233)
  const formatWhatsApp = (phone: string) => {
    const cleaned = phone.replace(/\D/g, '').replace(/^0/, '');
    return `233${cleaned}`;
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent("Hello, I'm interested in your construction services.");

    // Avoid api.whatsapp.com (often blocked). Use wa.me and deep-link into the app on mobile.
    const waMeUrl = `https://wa.me/${formatWhatsApp(phonePrimary)}?text=${message}`;
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isMobile) {
      // Try opening the native app; if it fails, wa.me will still work in most browsers.
      window.location.href = `whatsapp://send?phone=${formatWhatsApp(phonePrimary)}&text=${message}`;
      setTimeout(() => window.open(waMeUrl, "_blank"), 400);
      return;
    }

    window.open(waMeUrl, "_blank");
  };

  const handleCall = (phone: string) => {
    const cleaned = phone.replace(/^0/, '');
    window.location.href = `tel:+233${cleaned}`;
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col gap-2"
          >
            {/* WhatsApp Button */}
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              onClick={handleWhatsApp}
              className="flex items-center gap-3 bg-whatsapp hover:bg-whatsapp/90 text-whatsapp-foreground px-4 py-3 rounded-full shadow-lg transition-all hover:scale-105"
            >
              <MessageCircle className="h-5 w-5" />
              <span className="font-medium text-sm whitespace-nowrap">WhatsApp</span>
            </motion.button>

            {/* Primary Phone */}
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              onClick={() => handleCall(phonePrimary)}
              className="flex items-center gap-3 bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-3 rounded-full shadow-lg transition-all hover:scale-105"
            >
              <Phone className="h-5 w-5" />
              <span className="font-medium text-sm whitespace-nowrap">{phonePrimary}</span>
            </motion.button>

            {/* Secondary Phone */}
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              onClick={() => handleCall(phoneSecondary)}
              className="flex items-center gap-3 bg-secondary hover:bg-secondary/90 text-secondary-foreground px-4 py-3 rounded-full shadow-lg transition-all hover:scale-105"
            >
              <Phone className="h-5 w-5" />
              <span className="font-medium text-sm whitespace-nowrap">{phoneSecondary}</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all ${
          isOpen 
            ? 'bg-muted-foreground text-background' 
            : 'bg-accent hover:bg-accent/90 text-accent-foreground'
        }`}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="h-6 w-6" />
            </motion.div>
          ) : (
            <motion.div
              key="phone"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Phone className="h-6 w-6" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
};

export default FloatingContact;