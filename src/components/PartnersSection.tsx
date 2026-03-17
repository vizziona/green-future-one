import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import organizationIcon from "@/assets/organization.png";
import individualIcon from "@/assets/individual.png";
import collaborateIcon from "@/assets/collaborate.png";

const quartOut = [0.22, 1, 0.36, 1] as const;

const PartnersSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const partners = [
    {
      title: "Organizations",
      description: "Partner with us to amplify impact and reach more communities across Rwanda.",
      icon: organizationIcon
    },
    {
      title: "Individuals",
      description: "Join our movement as a partner and help us create sustainable change for youth and women.",
      icon: individualIcon
    },
    {
      title: "Collaborate",
      description: "Together we can build a greener, more sustainable future for all.",
      icon: collaborateIcon
    }
  ];

  return (
    <section id="partners" ref={ref} className="px-6 md:px-12 lg:px-24 bg-background" style={{ paddingTop: "0.25rem", paddingBottom: "0.25rem" }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: quartOut }}
        >
          <h2 className="heading-lg text-foreground mb-4">
            Our Partners
          </h2>
          <div className="w-20 h-1 mx-auto mb-6" style={{ backgroundColor: "#BEDC62" }}></div>
          <p className="body-md max-w-2xl mx-auto text-foreground/70">
            We welcome partnerships with organizations and individuals committed to sustainable transformation and youth empowerment.
          </p>
        </motion.div>

        {/* Partners Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.title}
              className="p-8 rounded-lg text-center hover:shadow-lg transition-all duration-300 relative overflow-hidden"
              style={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + index * 0.1, duration: 0.6, ease: quartOut }}
            >
              <div className="flex justify-center mb-6">
                <div
                  className="w-24 h-24 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "#BEDC62" }}
                >
                  <img src={partner.icon} alt={partner.title} className="w-12 h-12 object-contain" />
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-3 text-foreground">
                {partner.title}
              </h3>
              <p className="text-sm text-foreground/70">
                {partner.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6, ease: quartOut }}
        >
          <p className="body-md mb-6 text-foreground/70">
            Interested in partnering with us? Let's work together to create lasting impact.
          </p>
          <a href="#contact" className="cta-primary">
            Get in Touch
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default PartnersSection;
