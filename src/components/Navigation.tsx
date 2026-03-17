import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { useDonate } from "@/context/DonateContext";

const Navigation = ({ alwaysShowMenu = false }: { alwaysShowMenu?: boolean }) => {
  const [scrolled, setScrolled] = useState(alwaysShowMenu);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showProgramsSubmenu, setShowProgramsSubmenu] = useState(false);
  const [showGetInvolvedSubmenu, setShowGetInvolvedSubmenu] = useState(false);
  const { openDonateModal } = useDonate();
  const programsSubmenuRef = useRef<HTMLDivElement>(null);
  const getInvolvedSubmenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(alwaysShowMenu || window.scrollY > 200);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [alwaysShowMenu]);

  // Menu items from main website
  const menuItems = [
    { key: "home", value: "Home", href: "/" },
    { key: "whoWeAre", value: "Who We Are", href: "/who-we-are" },
    { key: "ourTeam", value: "Our Team", href: "#mission", scrollTo: true },
    { key: "programs", value: "What We Do", submenu: true },
    { key: "resourcesPublications", value: "Partners", href: "#partners", scrollTo: true },
    { key: "getInvolved", value: "Get Involved", submenu: true },
    { key: "contactUs", value: "Contact Us", href: "#contact", scrollTo: true }
  ];

  const programsSubmenuItems = [
    { key: "healthcareSupport", value: "Youth and Women Empowerment" },
    { key: "gbvPrevention", value: "Climate Action & Green Livelihoods" },
    { key: "socioEconomic", value: "Health and Wellbeing" },
    { key: "governanceLeadership", value: "Green School Program" },
    { key: "environmentalJustice", value: "Tree Planting Program" },
    { key: "institutionalDevelopment", value: "Sexual and Reproductive Health" },
    { key: "familyPromotion", value: "Mental Health Support" }
  ];

  const getInvolvedSubmenuItems = [
    { key: "donateNow", value: "Donate" },
    { key: "volunteer", value: "Volunteer" }
  ];

  // Close Programs submenu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (programsSubmenuRef.current && !programsSubmenuRef.current.contains(event.target as Node)) {
        setShowProgramsSubmenu(false);
      }
    };

    if (showProgramsSubmenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showProgramsSubmenu]);

  // Close Get Involved submenu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (getInvolvedSubmenuRef.current && !getInvolvedSubmenuRef.current.contains(event.target as Node)) {
        setShowGetInvolvedSubmenu(false);
      }
    };

    if (showGetInvolvedSubmenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showGetInvolvedSubmenu]);

  const handleScrollToSection = (href: string) => {
    // Use the exact same approach as the chevron button
    if ((window as any).completeHeroZoom) {
      (window as any).completeHeroZoom();
    }
    
    // Then scroll to the target section (same timeout as chevron)
    setTimeout(() => {
      const element = document.querySelector(href) as HTMLElement;
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 transition-all duration-500 ${
          scrolled ? "nav-scrolled shadow-sm" : ""
        }`}
        style={{ zIndex: 50 }}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <a href="/" className="flex items-center gap-2">
          <div className={`h-20 w-20 rounded-full flex items-center justify-center transition-all duration-500 ${
            scrolled ? "bg-transparent shadow-none" : "bg-white shadow-lg"
          }`}>
            <img 
              src="/logo.png" 
              alt="Logo" 
              className="h-20 w-20 object-contain"
            />
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {menuItems.map((item) => (
            <div key={item.key} className="relative" ref={item.key === "programs" ? programsSubmenuRef : item.key === "getInvolved" ? getInvolvedSubmenuRef : null}>
              {item.submenu ? (
                <>
                  <button
                    onClick={() => {
                      if (item.key === "programs") {
                        setShowProgramsSubmenu(!showProgramsSubmenu);
                        setShowGetInvolvedSubmenu(false);
                      } else if (item.key === "getInvolved") {
                        setShowGetInvolvedSubmenu(!showGetInvolvedSubmenu);
                        setShowProgramsSubmenu(false);
                      }
                    }}
                    className={`font-body text-sm font-medium tracking-wide transition-colors duration-300 hover:opacity-70 flex items-center gap-1 ${
                      scrolled ? "text-foreground" : "text-hero-foreground"
                    }`}
                  >
                    {item.value}
                    <ChevronDown size={16} />
                  </button>

                  {/* Programs Submenu */}
                  {item.key === "programs" && showProgramsSubmenu && (
                    <div className="absolute top-full left-0 mt-2 w-56 bg-white shadow-lg border border-gray-200 py-2 z-50 rounded">
                      {programsSubmenuItems.map((subItem) => (
                        <a
                          key={subItem.key}
                          href="#what-we-do"
                          onClick={(e) => {
                            e.preventDefault();
                            handleScrollToSection("#what-we-do");
                          }}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
                        >
                          {subItem.value}
                        </a>
                      ))}
                    </div>
                  )}

                  {/* Get Involved Submenu */}
                  {item.key === "getInvolved" && showGetInvolvedSubmenu && (
                    <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg border border-gray-200 py-2 z-50 rounded">
                      {getInvolvedSubmenuItems.map((subItem) => (
                        <a
                          key={subItem.key}
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            if (subItem.key === "donateNow") {
                              openDonateModal();
                            }
                          }}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
                        >
                          {subItem.value}
                        </a>
                      ))}
                    </div>
                  )}
                </>
              ) : item.key === "whoWeAre" ? (
                <Link
                  to={item.href}
                  className={`font-body text-sm font-medium tracking-wide transition-colors duration-300 hover:opacity-70 ${
                    scrolled ? "text-foreground" : "text-hero-foreground"
                  }`}
                >
                  {item.value}
                </Link>
              ) : (
                <a
                  href={item.href}
                  onClick={(e) => {
                    if (item.scrollTo) {
                      e.preventDefault();
                      handleScrollToSection(item.href);
                    }
                  }}
                  className={`font-body text-sm font-medium tracking-wide transition-colors duration-300 hover:opacity-70 ${
                    scrolled ? "text-foreground" : "text-hero-foreground"
                  }`}
                >
                  {item.value}
                </a>
              )}
            </div>
          ))}
          <a href="#donate" onClick={(e) => { e.preventDefault(); openDonateModal(); }} className="cta-hero text-sm px-6 py-2.5">
            Donate
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`lg:hidden transition-colors relative z-50 ${scrolled ? "text-foreground" : "text-hero-foreground"}`}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 bg-hero flex flex-col items-center justify-center gap-8 pt-24 pb-8 overflow-y-auto"
            style={{ 
              zIndex: 60, // Higher than navigation (50) and hero (40)
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              width: '100vw',
              height: '100vh'
            }}
            initial={{ clipPath: "circle(0% at top right)" }}
            animate={{ clipPath: "circle(150% at top right)" }}
            exit={{ clipPath: "circle(0% at top right)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {menuItems.map((item, i) => (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
              >
                {item.submenu ? (
                  <div className="text-center">
                    <p className="text-hero-foreground font-display text-3xl font-light mb-4">
                      {item.value}
                    </p>
                    <div className="flex flex-col gap-2">
                      {item.key === "programs" ? (
                        programsSubmenuItems.map((subItem) => (
                          <a
                            key={subItem.key}
                            href="#what-we-do"
                            onClick={(e) => {
                              e.preventDefault();
                              handleScrollToSection("#what-we-do");
                              setMenuOpen(false);
                            }}
                            className="text-hero-foreground/70 font-body text-sm hover:text-hero-foreground transition-colors"
                          >
                            {subItem.value}
                          </a>
                        ))
                      ) : (
                        getInvolvedSubmenuItems.map((subItem) => (
                          <a
                            key={subItem.key}
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              if (subItem.key === "donateNow") {
                                openDonateModal();
                              }
                              setMenuOpen(false);
                            }}
                            className="text-hero-foreground/70 font-body text-sm hover:text-hero-foreground transition-colors"
                          >
                            {subItem.value}
                          </a>
                        ))
                      )}
                    </div>
                  </div>
                ) : item.key === "whoWeAre" ? (
                  <Link
                    to={item.href}
                    className="text-hero-foreground font-display text-3xl font-light"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.value}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    onClick={(e) => {
                      if (item.scrollTo) {
                        e.preventDefault();
                        handleScrollToSection(item.href);
                      }
                      setMenuOpen(false);
                    }}
                    className="text-hero-foreground font-display text-3xl font-light"
                  >
                    {item.value}
                  </a>
                )}
              </motion.div>
            ))}
            <motion.a
              href="#donate"
              className="cta-hero text-sm px-6 py-2.5 mt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + menuItems.length * 0.05 }}
              onClick={(e) => { e.preventDefault(); openDonateModal(); setMenuOpen(false); }}
            >
              Donate
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;