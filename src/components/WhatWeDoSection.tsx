import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import checkIcon from "@/assets/check-icon.png";

const quartOut = [0.22, 1, 0.36, 1] as const;

const initiatives = [
  "Youth and Women Empowerment",
  "Climate Action & Green Livelihoods",
  "Health and Wellbeing",
  "Green School Program",
  "Tree Planting Program",
  "Sexual and Reproductive Health",
  "Mental Health Support",
  "Green Entrepreneurship",
  "Community-Centered Approach",
  "Youth-Led Solutions",
  "Collaborative Partnerships",
];

const WhatWeDoSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const checkIconStyle = {
    filter: "brightness(0) saturate(100%) invert(76%) sepia(48%) saturate(1200%) hue-rotate(70deg) brightness(1.1)"
  };

  return (
    <section id="what-we-do" ref={ref} className="green-section section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="heading-lg mb-16"
          style={{ color: "hsl(var(--hero-foreground))" }}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: quartOut }}
        >
          What we do
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-x-16">
          <div>
            {initiatives.slice(0, 6).map((item, i) => (
              <motion.a
                key={item}
                href="#"
                className="what-we-do-item flex items-center justify-between group gap-4"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.05, ease: quartOut }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  borderColor: "hsl(var(--hero-foreground) / 0.15)",
                }}
              >
                <div className="flex items-center gap-4 flex-1">
                  <img
                    src={checkIcon}
                    alt="check"
                    className="w-5 h-5 flex-shrink-0"
                    style={checkIconStyle}
                  />
                  <span className="font-display text-xl md:text-2xl font-light transition-all duration-300">
                    {item}
                  </span>
                </div>
                <ArrowRight
                  size={20}
                  className="opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 flex-shrink-0"
                />
              </motion.a>
            ))}
          </div>
          <div>
            {initiatives.slice(6).map((item, i) => (
              <motion.a
                key={item}
                href="#"
                className="what-we-do-item flex items-center justify-between group gap-4"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: (i + 6) * 0.05, ease: quartOut }}
                style={{
                  borderColor: "hsl(var(--hero-foreground) / 0.15)",
                }}
              >
                <div className="flex items-center gap-4 flex-1">
                  <img
                    src={checkIcon}
                    alt="check"
                    className="w-5 h-5 flex-shrink-0"
                    style={checkIconStyle}
                  />
                  <span className="font-display text-xl md:text-2xl font-light transition-all duration-300">
                    {item}
                  </span>
                </div>
                <ArrowRight
                  size={20}
                  className="opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 flex-shrink-0"
                />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDoSection;
