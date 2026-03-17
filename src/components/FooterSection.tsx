import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import umugongo from "@/assets/umugongo.png";

const quartOut = [0.22, 1, 0.36, 1] as const;

const FooterSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer id="contact" ref={ref} className="green-section py-3 md:py-4 px-6 md:px-12 lg:px-24 relative">
      <div className="max-w-7xl mx-auto">
        {/* Top Section - About, Quick Links, and Contact */}
        <div className="grid md:grid-cols-3 gap-16 mb-16 pb-16" style={{ borderBottom: "1px solid hsl(var(--hero-foreground) / 0.15)" }}>
          {/* About with Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: quartOut }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 rounded-full bg-white shadow-lg flex items-center justify-center flex-shrink-0">
                <img src="/logo.png" alt="Green Future Initiative" className="h-12 w-12 object-contain" />
              </div>
              <h3
                className="font-display text-base font-semibold"
                style={{ color: "hsl(var(--hero-foreground))" }}
              >
                Green Future Initiative
              </h3>
            </div>
            <p
              className="font-body text-sm leading-relaxed"
              style={{ color: "hsl(var(--hero-foreground) / 0.7)" }}
            >
              Empowering youth and women to lead sustainable transformation through education, environmental action, health, and community development.
            </p>
            {/* Social Media Icons */}
            <div className="flex gap-4 mt-6">
              <a
                href="https://twitter.com/gfirwanda"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-80"
                style={{ color: "white" }}
                title="X (Twitter)"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a
                href="https://instagram.com/gfirwanda"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-80"
                style={{ color: "white" }}
                title="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2"/>
                  <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z" fill="none" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/>
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6, ease: quartOut }}
          >
            <h4
              className="font-body text-xs font-semibold uppercase tracking-widest mb-6"
              style={{ color: "hsl(var(--hero-foreground))" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {["About Us", "Get Involved", "Donate", "Contact Us"].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-body text-sm transition-opacity hover:opacity-100"
                    style={{ color: "hsl(var(--hero-foreground) / 0.7)" }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6, ease: quartOut }}
          >
            <h4
              className="font-body text-xs font-semibold uppercase tracking-widest mb-6"
              style={{ color: "hsl(var(--hero-foreground))" }}
            >
              Contact Us
            </h4>
            <div className="space-y-3">
              <p
                className="font-body text-sm"
                style={{ color: "hsl(var(--hero-foreground) / 0.7)" }}
              >
                Kigali, Rwanda
              </p>
              <p
                className="font-body text-sm"
                style={{ color: "hsl(var(--hero-foreground) / 0.7)" }}
              >
                +250 788 123 456
              </p>
              <a
                href="mailto:greenfuturerw@gmail.com"
                className="font-body text-sm transition-opacity hover:opacity-100 block"
                style={{ color: "hsl(var(--hero-foreground) / 0.7)" }}
              >
                greenfuturerw@gmail.com
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center gap-4"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.6, ease: quartOut }}
        >
          <p
            className="font-body text-xs"
            style={{ color: "hsl(var(--hero-foreground) / 0.5)" }}
          >
            © 2026 Green Future Initiative. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="font-body text-xs transition-opacity hover:opacity-100"
              style={{ color: "hsl(var(--hero-foreground) / 0.5)" }}
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="font-body text-xs transition-opacity hover:opacity-100"
              style={{ color: "hsl(var(--hero-foreground) / 0.5)" }}
            >
              Terms of Service
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <motion.button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-3 rounded-full transition-all duration-300 hover:scale-110 z-50"
          style={{
            backgroundColor: "#BEDC62",
            color: "#152F50",
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.3 }}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </motion.button>
      )}
      </footer>

      {/* Umugongo Decorative Section at Bottom - Full Width */}
      <div 
        className="w-full h-4 md:h-8 relative"
        style={{ 
          backgroundColor: "#152F50",
          marginLeft: "calc(-50vw + 50%)",
          marginRight: "calc(-50vw + 50%)",
          width: "100vw"
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${umugongo})`,
            backgroundRepeat: 'repeat-x',
            backgroundSize: 'auto 100%',
            backgroundPosition: 'center',
            opacity: 0.4,
            filter: 'brightness(0.5) contrast(1.3)'
          }}
        ></div>
      </div>
    </>
  );
};

export default FooterSection;
