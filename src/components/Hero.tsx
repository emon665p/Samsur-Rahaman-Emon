import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { PortraitCard } from './PortraitCard';
import { staggerContainer, staggerItem } from '../lib/motion';

interface HeroProps {
  onExploreWork: () => void;
  onConnect: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork, onConnect }) => {
  const sectionRef = useRef<HTMLElement>(null);

  // Parallax scroll tracking bound to the Hero section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle, smooth vertical parallax shift (0 to 45px downward drift as user scrolls)
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 45]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative pt-6 pb-16 md:pt-12 md:pb-24 overflow-hidden border-b border-[#141414]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Hero Typography & Actions (7 cols) with Staggered Mount */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer(0.09, 0.05)}
            className="lg:col-span-7 flex flex-col justify-center space-y-7"
          >
            {/* Eyebrow */}
            <motion.div variants={staggerItem} className="flex items-center gap-3">
              <span className="h-px w-6 bg-[#A68A56]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#A68A56] font-bold">
                {PERSONAL_INFO.heroEyebrow}
              </span>
              <span className="h-px w-12 bg-[#141414]/10" />
            </motion.div>

            {/* Heading: SAMSUR RAHAMAN / Emon */}
            <motion.h1
              variants={staggerItem}
              className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold leading-[1.08] tracking-tight text-[#141414]"
            >
              SAMSUR RAHAMAN <br />
              <span className="font-serif font-semibold text-[#A68A56]">
                Emon.
              </span>
            </motion.h1>

            {/* Tagline & Bio */}
            <motion.div variants={staggerItem} className="max-w-xl space-y-4">
              <p className="font-serif text-lg sm:text-xl text-[#141414] font-medium leading-snug">
                "{PERSONAL_INFO.tagline}"
              </p>

              <p className="font-sans text-sm sm:text-base leading-relaxed text-[#141414]/75 font-normal">
                {PERSONAL_INFO.heroBio}
              </p>
            </motion.div>

            {/* Micro-interaction: Animated Stitched-Line Motif */}
            <motion.div variants={staggerItem} className="relative w-full max-w-md my-1 py-2 overflow-hidden" aria-hidden="true">
              <div className="flex items-center gap-3 text-[10px] font-mono text-[#A68A56] font-bold mb-1">
                <span className="tracking-[0.2em] uppercase">DISCIPLINE ROUTE</span>
                <span className="text-[#141414]/20">———</span>
                <span className="text-[#141414]/60">CS × SUPPLY CHAIN × DESIGN</span>
              </div>
              <svg viewBox="0 0 400 16" fill="none" className="w-full h-4">
                <path
                  d="M0 8 H 400"
                  stroke="#A68A56"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                  strokeLinecap="round"
                />
                <circle cx="8" cy="8" r="3.5" fill="#141414" />
                <circle cx="140" cy="8" r="3" fill="#A68A56" />
                <circle cx="280" cy="8" r="3" fill="#A68A56" />
                <circle cx="392" cy="8" r="3.5" fill="#141414" />
              </svg>
            </motion.div>

            {/* CTAs & Location Badge */}
            <motion.div variants={staggerItem} className="flex flex-wrap items-center gap-4 pt-2">
              <motion.button
                whileHover={{ scale: 1.02, backgroundColor: '#141414', color: '#ffffff' }}
                whileTap={{ scale: 0.98 }}
                onClick={onExploreWork}
                id="hero-see-work-btn"
                className="px-6 py-3 border border-[#141414] font-mono text-[10px] uppercase font-bold tracking-widest transition-all cursor-pointer flex items-center gap-2 group"
              >
                <span>See the work</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02, color: '#A68A56' }}
                whileTap={{ scale: 0.98 }}
                onClick={onConnect}
                id="hero-let-connect-btn"
                className="px-6 py-3 border border-transparent font-mono text-[10px] uppercase font-bold tracking-widest opacity-75 hover:opacity-100 transition-all cursor-pointer flex items-center gap-1.5"
              >
                <span>Let's Connect</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </motion.button>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#E8E4DF] border border-[#141414]/10 text-[10px] font-mono font-bold tracking-wider text-[#141414]/70">
                <MapPin className="w-3 h-3 text-[#A68A56]" />
                <span>{PERSONAL_INFO.location.toUpperCase()}</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Editorial Portrait Frame (5 cols) with subtle Scroll Parallax */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <motion.div
              style={{ y: portraitY }}
              className="w-full flex justify-center lg:justify-end will-change-transform"
            >
              <PortraitCard />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

