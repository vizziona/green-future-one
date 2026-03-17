import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const quartOut = [0.22, 1, 0.36, 1] as const;

const SecondDonateSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Subscribed with email:", email);
    setEmail("");
  };

  return (
    <section ref={ref} className="section-padding bg-background">
      <div className="max-w-6xl mx-auto relative overflow-hidden">
        <div
          className="flex flex-col items-center text-center p-8 md:p-12 relative"
          style={{
            backgroundColor: "#BEDC62",
            clipPath: "polygon(0 0, 100% 0, 95% 100%, 0 100%)",
          }}
        >
          <motion.h2
            className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#152F50] mb-4 font-oswald"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: quartOut }}
          >
            Get Involved
          </motion.h2>

          <motion.div
            className="w-20 h-1 mb-4"
            style={{ backgroundColor: "#152F50" }}
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ delay: 0.1, duration: 0.6, ease: quartOut }}
          />

          <motion.p
            className="text-[#152F50] text-base md:text-lg mb-8 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6, ease: quartOut }}
          >
            Join our movement. Whether you want to volunteer, partner with us, or donate, there are many ways to support sustainable transformation.
          </motion.p>

          {/* Subscribe Form */}
          <motion.form
            className="w-full max-w-md flex flex-col sm:flex-row gap-3"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6, ease: quartOut }}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-4 py-3 rounded text-[#152F50] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#BEDC62]"
            />
            <button
              type="submit"
              className="group relative px-8 py-3 font-semibold transition-all duration-300 flex items-center justify-center gap-2"
              style={{
                backgroundColor: "#152F50",
                color: "#BEDC62",
                clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%, 12px 50%)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#0f1f35";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#152F50";
              }}
            >
              Subscribe
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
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
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default SecondDonateSection;
