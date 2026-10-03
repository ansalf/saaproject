import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const StarburstSVG = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 100 100">
    <polygon points="50,0 62,24 88,12 80,38 100,50 80,62 88,88 62,76 50,100 38,76 12,88 20,62 0,50 20,38 12,12 38,24" />
  </svg>
);

const ticker = [
  "PREDICTIVE MODELING",
  "•",
  "FRONT-END CRAFT",
  "•",
  "ML OPTIMIZATION",
  "•",
  "WEBFLOW ARCHITECTURE",
  "•",
  "NLP & AI",
  "•",
  "SYSTEM ANALYSIS",
  "•",
];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative w-full bg-safety-orange text-stark-white overflow-hidden -mt-0 pt-20"
    >
      <motion.div style={{ y, opacity }} className="relative z-10">
        {/* Technical header bar */}
        <div className="px-6 md:px-12 lg:px-20 pt-8 pb-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stark-white/20">
          <div className="max-w-xl">
            <p className="text-[13px] leading-relaxed uppercase tracking-tight text-stark-white mt-1 font-sans">
              <span className="opacity-80 font-normal">
                TRANSLATING TECHNICAL REQUIREMENTS INTO ROBUST WEB ARCHITECTURES AND STRUCTURED DATABASES FOR SCALABLE DIGITAL SOLUTIONS.
              </span>
            </p>
          </div>
          <div className="flex items-center gap-8">
            <div className="flex flex-col items-start md:items-end text-[11px] font-mono uppercase text-stark-white/70">
              <span>PORTFOLIO 2026</span>
              <span className="text-stark-white font-bold">
                BASED IN MALANG
              </span>
            </div>
            <div className="hidden sm:flex items-center justify-center w-8 h-8 rounded-full bg-stark-white text-safety-orange text-sm font-bold">
              ★
            </div>
          </div>
        </div>

        {/* Monumental headline */}
        <div className="px-6 md:px-12 lg:px-20 mt-10 lg:mt-16 relative">
          <div className="flex flex-col space-y-0">
            <motion.h1
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(52px,10vw,148px)] leading-[0.88] uppercase tracking-tighter text-stark-white"
            >
              IT PROJECT
            </motion.h1>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-0">
              <motion.span
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-display text-[clamp(52px,10vw,148px)] leading-[0.88] uppercase tracking-tighter text-stark-white"
              >
                & WEB
              </motion.span>

              {/* Starburst CTA */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative inline-flex items-center justify-center group cursor-pointer my-2 lg:my-0"
              >
                <StarburstSVG className="w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 text-electric-blue transition-transform duration-700 group-hover:rotate-90" />
                <a
                  href="#contact"
                  className="absolute inset-0 flex items-center justify-center text-[10px] md:text-[11px] font-bold uppercase text-stark-white tracking-widest text-center px-2 group-hover:scale-110 transition-transform"
                >
                  LET'S
                  <br />
                  TALK
                </a>
              </motion.div>
            </div>

            <motion.span
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-display text-[clamp(52px,10vw,148px)] leading-[0.88] uppercase tracking-tighter text-stark-white"
            >
              DEVELOPMENT
            </motion.span>
          </div>

          {/* Italic serif accent */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-8 text-[18px] md:text-[22px] font-serif-accent italic text-stark-white/80 max-w-lg"
          >
            "Open to: Web Development · System Analysis · Project Roles"
          </motion.p>
        </div>

        {/* Ticker bar */}
        <div className="mt-12 lg:mt-16 py-5 border-t border-stark-white/20 overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="flex gap-8 whitespace-nowrap"
          >
            {[...ticker, ...ticker, ...ticker, ...ticker].map((item, i) => (
              <span
                key={i}
                className={`text-[11px] font-mono font-bold uppercase tracking-widest ${
                  item === "•" ? "text-stark-white/40" : "text-stark-white"
                }`}
              >
                {item}
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Large background "0" decorative number */}
      <div className="absolute right-0 bottom-0 pointer-events-none select-none opacity-[0.04]">
        <span className="font-display text-[600px] leading-none text-stark-white">
          0
        </span>
      </div>
    </section>
  );
}
