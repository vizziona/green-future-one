import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import testimonialImg from "@/assets/testimonial-portrait.jpg";

const quartOut = [0.22, 1, 0.36, 1] as const;

const TestimonialSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="green-section section-padding">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: quartOut }}
        >
          <blockquote className="font-display text-2xl md:text-3xl font-light leading-relaxed italic"
            style={{ color: "hsl(var(--hero-foreground))" }}
          >
            "GreenHarvest introduced me to beekeeping. It conserves the environment and 
            increases my income. Bees need trees, so it encourages us to plant more. 
            Before, I couldn't pay school fees. Now that is all behind me."
          </blockquote>
          <div className="mt-8" style={{ color: "hsl(var(--hero-foreground) / 0.7)" }}>
            <p className="font-body font-semibold text-lg" style={{ color: "hsl(var(--saffron))" }}>
              Amara
            </p>
            <p className="font-body text-sm">Farmer, Tanzania</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={isInView ? { clipPath: "inset(0% 0% 0% 0%)" } : {}}
          transition={{ duration: 1.2, delay: 0.2, ease: quartOut }}
        >
          <img
            src={testimonialImg}
            alt="Amara, beekeeper from Tanzania"
            className="w-full aspect-[4/5] object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialSection;
