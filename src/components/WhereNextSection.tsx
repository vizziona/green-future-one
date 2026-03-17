import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

const quartOut = [0.22, 1, 0.36, 1] as const;

const links = [
  {
    title: "Why GreenHarvest?",
    desc: "We work with farmers to improve their produce, so they can support their families with more resilient livelihoods.",
  },
  {
    title: "What we do",
    desc: "We reduce poverty by helping farmers grow more, sell more and sell for more, while protecting the environment.",
  },
  {
    title: "How you can make change",
    desc: "Our work is only possible thanks to people who take action. Support farmers bearing the brunt of the climate crisis.",
  },
];

const WhereNextSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="heading-lg text-foreground mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: quartOut }}
        >
          Where next?
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {links.map((link, i) => (
            <motion.a
              key={link.title}
              href="#"
              className="group border border-border p-8 card-lift block"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.1, ease: quartOut }}
            >
              <h3 className="heading-md text-foreground mb-4 group-hover:text-primary transition-colors flex items-center gap-2">
                {link.title}
                <ArrowRight size={20} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </h3>
              <p className="body-md text-muted-foreground">{link.desc}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhereNextSection;
