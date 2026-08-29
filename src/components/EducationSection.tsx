import React from 'react';
import { motion } from 'motion/react';
import { EDUCATION_ITEMS } from '../data/portfolioData';
import { staggerContainer, staggerItem, sectionHeaderVariants } from '../lib/motion';

export const EducationSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 border-b border-[#141414]/10 bg-[#FAF8F5]">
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
                ACADEMICS // FOUNDATION
              </span>
              <span className="text-[#141414]/20">/</span>
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#141414]/60 uppercase font-semibold">
                EDUCATION
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#141414] tracking-tight">
              Academic Background.
            </h2>
          </div>

          <div className="mt-4 sm:mt-0 font-mono text-[10px] text-[#141414]/60 tracking-wider">
            <span>MINIMALIST TIMELINE</span>
          </div>
        </motion.div>

        {/* Minimalist Timeline List */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={staggerContainer(0.12, 0.05)}
          className="max-w-4xl mx-auto space-y-6"
        >
          {EDUCATION_ITEMS.map((item, index) => (
            <motion.div
              variants={staggerItem}
              whileHover={{ y: -3, borderColor: '#A68A56' }}
              transition={{ duration: 0.2 }}
              key={item.id}
              className="p-6 sm:p-7 bg-[#F5F2ED] border border-[#141414]/10 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors"
            >
              <div className="space-y-1 max-w-xl">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-[10px] font-bold text-[#A68A56]">
                    0{index + 1} //
                  </span>
                  <span className="font-mono text-[10px] text-[#141414]/60 uppercase tracking-wider font-semibold">{item.location}</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#141414]">
                  {item.institution}
                </h3>
                <p className="text-xs sm:text-sm font-sans font-medium text-[#141414]/80">
                  {item.degree}
                </p>
                {item.notes && (
                  <p className="text-xs text-[#141414]/60 pt-1 font-sans font-normal">
                    {item.notes}
                  </p>
                )}
              </div>

              <div className="shrink-0 self-start md:self-center">
                <span className="px-3.5 py-1.5 bg-[#E8E4DF] text-[#141414] font-mono text-[10px] font-semibold border border-[#141414]/10">
                  {item.period}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

