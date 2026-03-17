import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import image1 from "@/assets/1.jpg";
import image2 from "@/assets/2.jpg";
import image3 from "@/assets/3.jpg";
import image4 from "@/assets/4.jpg";
import image5 from "@/assets/5.jpg";
import image7 from "@/assets/7.JPG";
import image8 from "@/assets/8.JPG";
import image9 from "@/assets/9.JPG";

const quartOut = [0.22, 1, 0.36, 1] as const;

const thematicAreas = [
  {
    image: image1,
    title: "Youth and Women Empowerment",
    description: "We grow green leaders, entrepreneurs, and innovators. Young people are not the leaders of tomorrow—they are the leaders of TODAY if we create space for them to step forward. When a young person discovers their own potential, they don't just change their own life. They change everything around them. We walk alongside them as they find their voice and purpose.",
  },
  {
    image: image2,
    title: "Climate Action & Green Livelihoods",
    description: "Our programs focus on environmental education to young people; children and adolescents. We bring together environmental protection, climate mitigation, and green entrepreneurship. It's where planting trees meets training in sustainable agriculture and green technology because young people shouldn't have to choose between feeding themselves and saving the earth.",
  },
  {
    image: image3,
    title: "Health and Wellbeing",
    description: "We believe that health and wellbeing is the foundation for everything else. Our work strives to enhance youth and women health by focusing on improving their knowledge, attitudes and practices. We create safe spaces where young people and women can learn about their bodies, their minds and their rights.",
  },
  {
    image: image4,
    title: "Green School Program",
    description: "Environmental education for children and adolescents, bringing together environmental protection and climate mitigation. Our Green School Program equips young people with the knowledge and skills to become environmental stewards in their communities.",
  },
  {
    image: image5,
    title: "Tree Planting Program",
    description: "Community-based tree planting initiatives that combine environmental protection with sustainable livelihoods for young people. Through this program, we plant trees while building green skills and creating economic opportunities.",
  },
  {
    image: image7,
    title: "Sexual and Reproductive Health",
    description: "We empower peer educators to raise awareness about SRHR to reduce risks of GBV, HIV, and early pregnancies among adolescents. Through education and safe spaces, we help young people make informed decisions about their health and futures.",
  },
  {
    image: image9,
    title: "Mental Health Support",
    description: "We promote mental wellbeing focusing on preventing drug abuse and mental disorders among youth and women. We provide counseling, peer support, and community resources to help young people thrive mentally and emotionally.",
  },
];

const StoriesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section ref={ref} className="section-padding bg-background" data-section="thematic-areas">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <motion.h2
            className="heading-lg text-foreground"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: quartOut }}
          >
            Thematic Areas
          </motion.h2>
          <motion.a
            href="#thematic-areas"
            className="cta-outline hidden md:inline-flex text-sm"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            onClick={(e) => {
              e.preventDefault();
              const section = document.querySelector('[data-section="thematic-areas"]');
              if (section) {
                section.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Explore areas
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {thematicAreas.map((area, i) => (
            <motion.div
              key={area.title}
              className="group relative overflow-hidden aspect-square cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.1, ease: quartOut }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={area.image}
                  alt={area.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all duration-500" />
              </div>

              {/* Content */}
              <div className="relative h-full flex flex-col justify-end p-8">
                {/* Title - Always visible */}
                <motion.h3
                  className="heading-md text-white mb-4"
                  initial={{ opacity: 1 }}
                  animate={{ opacity: hoveredIndex === i ? 0 : 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {area.title}
                </motion.h3>

                {/* Description - Visible on hover */}
                <motion.div
                  className="absolute inset-0 p-8 flex flex-col justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredIndex === i ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="heading-md text-white mb-4">{area.title}</h3>
                  <p className="body-md text-white/90 mb-6 line-clamp-6">
                    {area.description}
                  </p>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-white font-semibold hover:gap-3 transition-all"
                  >
                    Read more
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </a>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StoriesSection;
