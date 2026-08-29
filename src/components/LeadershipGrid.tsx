import React from 'react';
import { motion } from 'motion/react';
import { LEADERSHIP_ITEMS } from '../data/portfolioData';
import { staggerContainer, staggerItem, sectionHeaderVariants } from '../lib/motion';

export const LeadershipGrid: React.FC = () => {
  return (
    <section id="leadership" className="py-20 md:py-28 border-b border-[#141414]/10 bg-[#F5F2ED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={sectionHeaderVariants}
          className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#141414]/10 pb-6 mb-12"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-[10px] tracking-[0.3em] text-[#A68A56] uppercase font-bold">
                SECTION 05 // INITIATIVE
              </span>
              <span className="text-[#141414]/20">/</span>
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#141414]/60 uppercase font-semibold">
                THE ROSTER
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#141414] tracking-tight">
              Leadership &amp; Campus.
            </h2>
          </div>

          <div className="mt-4 sm:mt-0 font-mono text-[10px] text-[#141414]/60 tracking-wider">
            <span>STUDENT GOVERNANCE · BRANDING · AMBASSADORSHIPS</span>
          </div>
        </motion.div>

        {/* Editorial Grid (2 or 3 columns) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={staggerContainer(0.1, 0.05)}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {LEADERSHIP_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              variants={staggerItem}
              whileHover={{
                y: -5,
                boxShadow: '0 12px 24px -6px rgba(20, 20, 20, 0.07), 0 4px 10px -2px rgba(166, 138, 86, 0.05)',
                borderColor: '#A68A56',
              }}
              whileTap={{ scale: 0.995 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#FAF8F5] border border-[#141414]/10 p-6 sm:p-7 flex flex-col justify-between group"
            >
              <div>
                {/* Top Badge & Index */}
                <div className="flex items-center justify-between border-b border-[#141414]/10 pb-3 mb-4">
                  <span className="font-mono text-[10px] font-bold text-[#A68A56]">
                    0{index + 1} //
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[#A68A56] font-bold px-2 py-0.5 bg-[#E8E4DF] border border-[#141414]/10">
                    {item.type}
                  </span>
                </div>

                {/* Role & Org */}
                <h3 className="font-serif text-xl font-semibold text-[#141414] group-hover:text-[#A68A56] transition-colors leading-snug mb-1">
                  {item.role}
                </h3>
                <div className="font-mono text-[10px] text-[#141414]/60 tracking-wider uppercase font-semibold mb-4">
                  {item.organization}
                </div>

                {/* Scope Description */}
                <p className="text-xs sm:text-sm text-[#141414]/75 leading-relaxed mb-6 font-sans font-normal">
                  {item.scope}
                </p>
              </div>

              {/* Period or Status */}
              <div className="pt-3 border-t border-[#141414]/10 flex items-center justify-between text-[10px] font-mono text-[#141414]/60 font-medium">
                <span>{item.period ? item.period : 'ACTIVE / EXECUTIVE'}</span>
                <span className="text-[#A68A56] font-bold">DHAKA</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

