import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useRef, useEffect, useState } from "react";
import heroBg from "../assets/hero-bg.jpg";
import image8 from "../assets/8.jpg";

const quartOut = [0.22, 1, 0.36, 1] as const;

const WordReveal = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const words = text.split(" ");
  return (
    <span className="inline">
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.3em]">
          <motion.span
            className="inline-block"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.8,
              delay: delay + i * 0.06,
              ease: quartOut,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

const LetterReveal = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  return (
    <span className="inline text-[#BEDC62]">
      {text.split("").map((char, i) => (
        <span key={i} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={{ y: "100%", opacity: 0, rotateX: 90 }}
            animate={{ y: "0%", opacity: 1, rotateX: 0 }}
            transition={{
              duration: 0.6,
              delay: delay + i * 0.05,
              ease: quartOut,
            }}
          >
            {char}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

const HeroSection = () => {
  const containerRef = useRef(null);
  const [isZooming, setIsZooming] = useState(true);
  const [zoomProgress, setZoomProgress] = useState(0);
  const [hasCompletedZoom, setHasCompletedZoom] = useState(false);
  const [hasScrolledDown, setHasScrolledDown] = useState(false);
  const { scrollYProgress } = useScroll();

  // Zoom in the transformation text - goes from 0 to 1 based on zoomProgress
  const textScale = useTransform(scrollYProgress, [0, 0.4], [1, 8]);
  // Reveal image opacity - fades in during zoom
  const imageOpacity = useTransform(scrollYProgress, [0, 0.2, 0.4], [0, 0.5, 1]);

  // Expose the complete zoom function globally (same as chevron button)
  useEffect(() => {
    (window as any).completeHeroZoom = () => {
      setZoomProgress(1);
      setIsZooming(false);
    };

    return () => {
      delete (window as any).completeHeroZoom;
    };
  }, []);

  useEffect(() => {
    // Disable body scroll during zoom
    if (isZooming) {
      document.body.style.overflow = 'hidden';
      document.body.style.height = '100vh';
    } else {
      document.body.style.overflow = '';
      document.body.style.height = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.height = '';
    };
  }, [isZooming]);

  useEffect(() => {
    let scrollTimeout: NodeJS.Timeout;
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Mark as scrolled down if user scrolls past the mission section
      if (currentScrollY > 100 && hasCompletedZoom) {
        setHasScrolledDown(true);
      }
      
      // Only reset hero when:
      // 1. At the very top (scrollY === 0)
      // 2. Zoom was completed
      // 3. User has scrolled down before (so they're coming back up)
      // 4. Not currently zooming
      // 5. Add a delay to ensure user has stopped at the top
      if (currentScrollY === 0 && hasCompletedZoom && hasScrolledDown && !isZooming) {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
          setIsZooming(true);
          setZoomProgress(0);
          setHasCompletedZoom(false);
          setHasScrolledDown(false);
        }, 300); // Wait 300ms to ensure user has stopped at top
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, [hasCompletedZoom, hasScrolledDown, isZooming]);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      // Only handle wheel events if zooming AND zoom hasn't been completed
      if (isZooming && !hasCompletedZoom) {
        e.preventDefault();
        
        // Update zoom progress based on wheel delta
        setZoomProgress((prev) => {
          const delta = e.deltaY > 0 ? 0.02 : -0.02;
          const newProgress = prev + delta;
          const clampedProgress = Math.max(0, Math.min(1, newProgress));
          
          // When zoom reaches 100%, disable zooming and enable normal scroll
          if (clampedProgress >= 1 && delta > 0) {
            setIsZooming(false);
            setHasCompletedZoom(true);
            // Scroll to mission section
            setTimeout(() => {
              const missionSection = document.querySelector('[data-section="mission"]');
              if (missionSection) {
                missionSection.scrollIntoView({ behavior: 'smooth' });
              }
            }, 100);
            return 1;
          }
          
          // Prevent going back when at 100%
          if (prev >= 1 && delta < 0) {
            return 1;
          }
          
          return clampedProgress;
        });
      }
    };

    // Only add listener if zooming and not completed
    if (isZooming && !hasCompletedZoom) {
      window.addEventListener('wheel', handleWheel, { passive: false });
    }
    
    return () => window.removeEventListener('wheel', handleWheel);
  }, [isZooming, hasCompletedZoom]);

  // Calculate zoom values based on zoomProgress
  const currentScale = 1 + (zoomProgress * 7); // 1 to 8
  const currentOpacity = Math.min(1, zoomProgress * 2.5); // 0 to 1

  return (
    <>
      {/* Static Hero Section - Normal document flow */}
      <section 
        className="hero-section relative min-h-screen flex items-center justify-center overflow-hidden" 
        style={{ 
          backgroundColor: '#152F50', 
          paddingTop: '2px',
          display: isZooming ? 'none' : 'flex'
        }}
      >
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: quartOut }}
        >
          <img
            src={heroBg}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </motion.div>

        {/* Centered Content */}
        <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light leading-tight text-white mb-8 font-fraunces" style={{ letterSpacing: '-0.03em', textWrap: 'balance' }}>
            <span className="inline">What if youth and women</span>
            <br />
            <span className="inline">led the</span>
            <span className="inline text-[#BEDC62] relative">
              <span className="inline">transformation</span>
              {/* Static image */}
              <div className="absolute inset-0 flex items-center justify-center opacity-100">
                <img
                  src={image8}
                  alt="reveal"
                  className="w-full h-full object-cover"
                  style={{
                    clipPath: "circle(30% at 50% 50%)"
                  }}
                />
              </div>
            </span>
            <br />
            <span className="inline">our world needs?</span>
          </h1>
        </div>
      </section>

      {/* Animated Hero Section - Fixed during zoom */}
      <section 
        ref={containerRef} 
        className="hero-section relative min-h-screen flex items-center justify-center overflow-hidden" 
        style={{ 
          backgroundColor: '#152F50', 
          paddingTop: '2px',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: isZooming ? 40 : -10,
          height: '100vh',
          width: '100%',
          opacity: isZooming ? 1 : 0,
          pointerEvents: isZooming ? 'auto' : 'none',
          transition: 'opacity 0.5s ease',
          visibility: isZooming ? 'visible' : 'hidden'
        }}
      >
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: quartOut }}
        >
          <img
            src={heroBg}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </motion.div>

        {/* Centered Content */}
        <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light leading-tight text-white mb-8 font-fraunces" style={{ letterSpacing: '-0.03em', textWrap: 'balance' }}>
            <WordReveal text="What if youth and women" delay={0.3} />
            <br />
            <WordReveal text="led the" delay={0.6} />
            <span 
              className="inline-block"
              style={{ 
                transform: `scale(${currentScale})`,
                transformOrigin: 'center center'
              }}
            >
              <span className="inline text-[#BEDC62] relative">
                <WordReveal text="transformation" delay={0.75} />
                {/* Image reveal through the "o" */}
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ opacity: currentOpacity }}
                >
                  <img
                    src={image8}
                    alt="reveal"
                    className="w-full h-full object-cover"
                    style={{
                      clipPath: "circle(30% at 50% 50%)"
                    }}
                  />
                </div>
              </span>
            </span>
            <br />
            <WordReveal text="our world needs?" delay={0.9} />
          </h1>
        </div>

        {/* Scroll Indicator */}
        <motion.button
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 cursor-pointer hover:opacity-70 transition-opacity bg-transparent border-none p-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.6 }}
          onClick={() => {
            setZoomProgress(1);
            setIsZooming(false);
            setTimeout(() => {
              const missionSection = document.querySelector('[data-section="mission"]');
              if (missionSection) {
                missionSection.scrollIntoView({ behavior: 'smooth' });
              }
            }, 100);
          }}
        >
          <div className="scroll-indicator animate-bounce">
            <ChevronDown size={24} className="text-white" />
          </div>
        </motion.button>
      </section>
    </>
  );
};

export default HeroSection;
