import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Navigation from "@/components/Navigation";
import FooterSection from "@/components/FooterSection";
import image1 from "@/assets/1.jpg";
import image2 from "@/assets/2.jpg";
import image3 from "@/assets/3.jpg";
import image4 from "@/assets/4.jpg";
import checkIcon from "@/assets/check-icon.png";

const quartOut = [0.22, 1, 0.36, 1] as const;

const WhoWeAre = () => {
  const ref1 = useRef(null);
  const ref2 = useRef(null);
  const ref3 = useRef(null);
  const ref4 = useRef(null);

  const isInView1 = useInView(ref1, { once: true, margin: "-100px" });
  const isInView2 = useInView(ref2, { once: true, margin: "-100px" });
  const isInView3 = useInView(ref3, { once: true, margin: "-100px" });
  const isInView4 = useInView(ref4, { once: true, margin: "-100px" });

  const checkIconStyle = {
    filter: "brightness(0) saturate(100%) invert(76%) sepia(48%) saturate(1200%) hue-rotate(70deg) brightness(1.1)"
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navigation alwaysShowMenu={true} />
      <div className="pt-20">
      {/* Our Story Section */}
      <section ref={ref1} className="py-8 md:py-10 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <motion.div
              className="order-2 md:order-1 flex justify-center"
              initial={{ opacity: 0, x: -30 }}
              animate={isInView1 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: quartOut }}
            >
              <img
                src={image1}
                alt="Our Story"
                className="rounded-lg shadow-lg w-full max-w-md h-80 object-cover"
              />
            </motion.div>
            <motion.div
              className="order-1 md:order-2"
              initial={{ opacity: 0, x: 30 }}
              animate={isInView1 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: quartOut }}
            >
              <h2 className="heading-lg mb-6 text-foreground">Our Story</h2>
              <div className="space-y-4 text-foreground/70">
                <p className="body-md">
                  The Green Future Initiative (GFI) began with a simple but powerful idea: "what if young people stopped waiting for change and started creating it?"
                </p>
                <p className="body-md">
                  Twenty-two of us; friends, colleagues and strangers who became family, came together from different professionals but with shared heartbeat. We are health providers, agronomists, environmentalists, lawyers, journalists, farmers, students and dreamers.
                </p>
                <p className="body-md">
                  Some of us have experienced the very challenges we now work to solve. Some of us know the weight of silence; the kind you carry when stigma, discrimination, GBV leaves you with no words. And that is exactly why we are the right people to do this work; because we are not serving strangers.
                </p>
                <p className="body-md font-semibold text-foreground">
                  We are building communities we need for ourselves. We are youth, and we are led by youth, because we believe the people closest to the problem are also the closest to the solution.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section ref={ref2} className="py-8 md:py-10 px-6 md:px-12 lg:px-24 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView2 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: quartOut }}
            >
              <h2 className="heading-lg mb-6 text-foreground">Our Mission</h2>
              <p className="body-md text-foreground/70">
                To empower youth and women with the knowledge, skills, and platforms needed to lead sustainable development, drive inclusive community transformation, and protect biodiversity and natural resources for future generations.
              </p>
            </motion.div>
            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, x: 30 }}
              animate={isInView2 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: quartOut }}
            >
              <img
                src={image3}
                alt="Our Mission"
                className="rounded-lg shadow-lg w-full max-w-md h-80 object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Values Section */}
      <section ref={ref3} className="py-8 md:py-10 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <motion.div
              className="order-2 md:order-1 flex justify-center"
              initial={{ opacity: 0, x: -30 }}
              animate={isInView3 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: quartOut }}
            >
              <img
                src={image4}
                alt="Our Vision and Values"
                className="rounded-lg shadow-lg w-full max-w-md h-80 object-cover"
              />
            </motion.div>
            <motion.div
              className="order-1 md:order-2"
              initial={{ opacity: 0, x: 30 }}
              animate={isInView3 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: quartOut }}
            >
              <h2 className="heading-lg mb-6 text-foreground">Our Vision & Values</h2>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">Our Vision</h3>
                <p className="body-md text-foreground/70">
                  A nation of empowered youth and women leading sustainable transformation.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { title: "Equity", desc: "Fair opportunity for all to achieve their full potential." },
                  { title: "Integrity", desc: "Accountability to beneficiaries, members and donors." },
                  { title: "Environment", desc: "Deep connection to nature and responsible stewardship." },
                  { title: "Collaboration", desc: "Partnership with communities, organizations and governments." }
                ].map((value, i) => (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView3 ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.1 + i * 0.05, duration: 0.6, ease: quartOut }}
                  >
                    <h4 className="text-sm font-semibold text-foreground mb-1 flex items-center gap-2">
                      <img
                        src={checkIcon}
                        alt="check"
                        className="w-4 h-4"
                        style={checkIconStyle}
                      />
                      {value.title}
                    </h4>
                    <p className="text-sm text-foreground/70 ml-6">{value.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why We Exist Section */}
      <section ref={ref4} className="py-8 md:py-10 px-6 md:px-12 lg:px-24 bg-card">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="heading-lg text-center mb-8 text-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView4 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: quartOut }}
          >
            Why We Exist
          </motion.h2>
          <motion.div
            className="rounded-lg p-8 md:p-12"
            style={{ backgroundColor: "#BEDC62", color: "#152F50" }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView4 ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8, ease: quartOut }}
          >
            <p className="body-md mb-4">
              We believe that the people closest to the problem are also the closest to the solution. Young people and women are not waiting for tomorrow – they are creating change today.
            </p>
            <p className="body-md">
              Our work is rooted in the belief that when youth and women are empowered with knowledge, skills, and platforms, they can lead transformative change that benefits entire communities and protects our planet for future generations.
            </p>
          </motion.div>
        </div>
      </section>
      </div>
      <FooterSection />
    </div>
  );
};

export default WhoWeAre;
