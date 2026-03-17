import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import skySection from "@/assets/sky-section.jpg";
import image2 from "@/assets/2.jpg";

const quartOut = [0.22, 1, 0.36, 1] as const;

const AnimatedLetters = ({ text }: { text: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <h2 ref={ref} className="heading-lg text-center tracking-[0.15em] uppercase" style={{ color: '#152F50' }}>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: i * 0.03, ease: quartOut }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </h2>
  );
};

const MissionSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <>
      {/* Sky transition with belief statement */}
      <section id="mission" className="relative" data-section="mission">
        <img src={skySection} alt="" className="w-full h-[60vh] object-cover" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-12 py-10 max-w-4xl mx-6" style={{ backgroundColor: '#BEDC62' }}>
            <AnimatedLetters text="We believe sustainable transformation is the answer" />
          </div>
        </div>
      </section>

      {/* Mission content - Testimonial */}
      <section ref={ref} className="section-padding bg-background">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: quartOut }}
          >
            <p className="body-lg text-foreground mb-6">
              The Green Future Initiative (GFI) began with a simple but powerful idea: "what if young people stopped waiting for change and started creating it?"
            </p>
            <p className="body-md text-foreground mb-6">
              Twenty-two of us; friends, colleagues and strangers who became family, came together from different professionals but with shared heartbeat. We are health providers, agronomists, environmentalists, lawyers, journalists, farmers, students and dreamers. Some of us have experienced the very challenges we now work to solve. Some of us know the weight of silence; the kind you carry when stigma, discrimination, GBV leaves you with no words.
            </p>
            <p className="body-md text-foreground mb-6">
              And that is exactly why we are the right people to do this work; because we are not serving strangers. We are building communities we need for ourselves. We are youth, and we are led by youth, because we believe the people closest to the problem are also the closest to the solution.
            </p>
            <p className="body-md text-foreground">
              That original spark has grown into a movement. Today, young women and men are building a future that is greener, more sustainable, and more just – not someday, but right now.
            </p>
          </motion.div>

          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            animate={isInView ? { clipPath: "inset(0% 0% 0% 0%)" } : {}}
            transition={{ duration: 1.2, ease: quartOut }}
          >
            <img
              src={image2}
              alt="Green Future Initiative team"
              className="w-full aspect-[4/5] object-cover"
            />
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default MissionSection;
