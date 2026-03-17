import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import impactImg from "@/assets/impact-section.jpg";

const quartOut = [0.22, 1, 0.36, 1] as const;

const useCounter = (end: number, duration: number, start: boolean) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, end, duration]);
  return count;
};

const stats = [
  { value: 771221, display: "771,221", label: "People reached in 2024", suffix: "" },
  { value: 26, display: "26", label: "Increase from 2023", suffix: "%" },
  { value: 12, display: "12", label: "Countries across East Africa", suffix: "" },
];

const ImpactStats = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="heading-lg text-foreground mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: quartOut }}
        >
          Our year in numbers
        </motion.h2>
        <motion.p
          className="body-lg text-muted-foreground mb-16 max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: quartOut }}
        >
          We helped farmers improve their production practices and climate resilience,
          strengthen their businesses, and increase their access to markets and finance.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, ease: quartOut }}
            >
              <div className="stat-number">
                <Counter end={stat.value} isInView={isInView} />
                {stat.suffix}
              </div>
              <p className="body-md text-muted-foreground mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={isInView ? { clipPath: "inset(0% 0% 0% 0%)" } : {}}
          transition={{ duration: 1.2, delay: 0.4, ease: quartOut }}
        >
          <img
            src={impactImg}
            alt="Farmer planting seeds in fertile soil"
            className="w-full aspect-[21/9] object-cover"
          />
        </motion.div>

        <div className="mt-8">
          <a href="#" className="cta-primary">View 2024 Impact Report</a>
        </div>
      </div>
    </section>
  );
};

const Counter = ({ end, isInView }: { end: number; isInView: boolean }) => {
  const count = useCounter(end, 2, isInView);
  return <>{end > 1000 ? count.toLocaleString() : count}</>;
};

export default ImpactStats;
