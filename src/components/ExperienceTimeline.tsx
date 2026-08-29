import React, { useState } from 'react';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';
import { ChevronDown, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { staggerContainer, staggerItem, sectionHeaderVariants } from '../lib/motion';

export const ExperienceTimeline: React.FC = () => {
  // Default open first item (active role)
  const [expandedIds, setExpandedIds] = useState<string[]>(['rabexon']);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="experience" className="py-20 md:py-28 border-b border-[#141414]/10 bg-[#FAF8F5]">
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
                SECTION 02 // CAREER
              </span>
              <span className="text-[#141414]/20">/</span>
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#141414]/60 uppercase font-semibold">
                THE LEDGER
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#141414] tracking-tight">
              Operational Experience.
            </h2>
          </div>

          <div className="mt-4 sm:mt-0 font-mono text-[10px] text-[#141414]/60 tracking-wider">
            <span>VERTICAL TIMELINE · CLICK TO INSPECT SCOPE</span>
          </div>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Central subtle guideline */}
          <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-px bg-[#141414]/10" />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={staggerContainer(0.12, 0.05)}
            className="space-y-8"
          >
            {EXPERIENCE_ITEMS.map((item) => {
              const isExpanded = expandedIds.includes(item.id);

              return (
                <motion.div
                  variants={staggerItem}
                  key={item.id}
                  className="relative pl-12 sm:pl-20 group"
                >
                  {/* Timeline Anchor Node */}
                  <div
                    onClick={() => toggleExpand(item.id)}
                    className={`absolute left-2 sm:left-6 -translate-x-1/2 top-6 w-5 h-5 rounded-full border-2 cursor-pointer transition-all duration-200 flex items-center justify-center ${
                      isExpanded
                        ? 'border-[#A68A56] bg-[#141414]'
                        : 'border-[#141414]/20 bg-[#F5F2ED] group-hover:border-[#A68A56]'
                    }`}
                  >
                    <div
                      className={`w-1.5 h-1.5 rounded-full ${
                        isExpanded ? 'bg-[#A68A56]' : 'bg-[#141414]'
                      }`}
                    />
                  </div>

                  {/* Card Container */}
                  <motion.div
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                    className={`border transition-all duration-200 ${
                      isExpanded
                        ? 'border-[#A68A56]/60 bg-[#F5F2ED] shadow-sm'
                        : 'border-[#141414]/10 bg-[#F5F2ED]/60 hover:bg-[#F5F2ED] hover:border-[#141414]/20'
                    }`}
                  >
                    {/* Collapsible Header Button */}
                    <button
                      onClick={() => toggleExpand(item.id)}
                      className="w-full p-6 sm:p-7 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer focus:outline-none"
                      aria-expanded={isExpanded}
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span className="font-mono text-[9px] font-bold px-2 py-0.5 bg-[#E8E4DF] text-[#A68A56] uppercase tracking-wider border border-[#141414]/10">
                            {item.badge}
                          </span>
                          <span className="text-[10px] font-mono text-[#141414]/60 flex items-center gap-1 font-medium">
                            <Calendar className="w-3 h-3 text-[#A68A56]" />
                            {item.period}
                          </span>
                        </div>

                        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#141414] group-hover:text-[#A68A56] transition-colors">
                          {item.role}
                        </h3>

                        <div className="font-mono text-xs sm:text-sm text-[#141414]/70">
                          {item.company} <span className="text-[#141414]/30">·</span> {item.location}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 self-start sm:self-center shrink-0">
                        <span className="text-[10px] font-mono font-bold tracking-wider text-[#A68A56] hidden sm:inline-block">
                          {isExpanded ? 'COLLAPSE' : 'EXPAND RESPONSIBILITIES'}
                        </span>
                        <div
                          className={`p-1.5 rounded-full border border-[#141414]/20 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 bg-[#141414] text-[#F5F2ED]' : 'text-[#141414]/70'
                          }`}
                        >
                          <ChevronDown className="w-4 h-4" />
                        </div>
                      </div>
                    </button>

                    {/* Collapsible Responsibilities Content */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                          className="overflow-hidden border-t border-[#141414]/10"
                        >
                          <div className="p-6 sm:p-7 pt-5 bg-[#FAF8F5] space-y-5">
                            <p className="text-xs sm:text-sm text-[#141414]/75 leading-relaxed font-sans">
                              {item.summary}
                            </p>

                            <div>
                              <h4 className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#A68A56] font-bold mb-3">
                                KEY RESPONSIBILITIES &amp; SCOPE
                              </h4>
                              <ul className="space-y-2.5">
                                {item.responsibilities.map((resp, rIdx) => (
                                  <li
                                    key={rIdx}
                                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#141414]/75 leading-relaxed font-sans"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#A68A56] mt-2 shrink-0" />
                                    <span>{resp}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Current Execution Note if present */}
                            {item.currentNote && (
                              <div className="p-4 bg-[#E8E4DF]/50 border-l-2 border-[#A68A56] text-xs sm:text-sm text-[#141414]/80 leading-relaxed font-sans">
                                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#141414] block mb-1">
                                  ACTIVE REBUILDING NOTE:
                                </span>
                                {item.currentNote}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

