import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import donateImg from "@/assets/donate-section.jpg";

const quartOut = [0.22, 1, 0.36, 1] as const;

const donationTiers = [
  { amount: "£18", description: "could help provide farmers with tools and seeds to grow fresh, nutritious food" },
  { amount: "£64", description: "could train farmers in practical techniques like building vertical gardens" },
  { amount: "£182", description: "could provide ongoing mentorship covering all aspects of sustainable farming" },
];

const DonateSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="donate" ref={ref} className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: quartOut }}
        >
          <h2 className="heading-lg text-foreground mb-4">
            You have the power to make a difference
          </h2>
          <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
            Help make real change to the lives of farming families by donating today.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="flex gap-4 mb-12">
              <a href="#" className="cta-primary">Make a single donation</a>
              <a href="#" className="cta-outline">Make a monthly donation</a>
            </div>

            {/* Spending breakdown */}
            <motion.div
              className="mb-12"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
            >
              <h3 className="heading-md text-foreground mb-6">Where your money goes</h3>
              <p className="body-md text-muted-foreground mb-4">In every £1 we spend:</p>
              <div className="space-y-3">
                {[
                  { label: "Charitable activities", value: 87, color: "bg-primary" },
                  { label: "Support costs", value: 8, color: "bg-accent" },
                  { label: "Fundraising", value: 5, color: "bg-muted-foreground" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4">
                    <div className="w-full max-w-xs bg-muted rounded-sm overflow-hidden h-2">
                      <motion.div
                        className={`h-full ${item.color}`}
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${item.value}%` } : {}}
                        transition={{ duration: 1.2, delay: 0.5, ease: quartOut }}
                      />
                    </div>
                    <span className="body-md text-foreground font-medium whitespace-nowrap">
                      {item.value}p — {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Donation tiers */}
            <div className="space-y-6">
              <h4 className="font-body text-sm font-semibold uppercase tracking-widest text-muted-foreground">Did you know?</h4>
              {donationTiers.map((tier, i) => (
                <motion.div
                  key={tier.amount}
                  className="donation-card card-lift"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + i * 0.1, ease: quartOut }}
                >
                  <span className="font-display text-4xl font-light text-primary">{tier.amount}</span>
                  <p className="body-md text-muted-foreground mt-2">{tier.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            animate={isInView ? { clipPath: "inset(0% 0% 0% 0%)" } : {}}
            transition={{ duration: 1.2, delay: 0.2, ease: quartOut }}
          >
            <img
              src={donateImg}
              alt="Mother preparing nutritious food for her children"
              className="w-full aspect-[3/4] object-cover sticky top-24"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DonateSection;
