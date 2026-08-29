import React, { useState } from 'react';
import { motion } from 'motion/react';
import { WRITING_ITEMS } from '../data/portfolioData';
import { WritingItem } from '../types';
import { ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import { WritingModal } from './WritingModal';
import { StitchedMotif } from './StitchedMotif';
import { staggerContainer, staggerItem, sectionHeaderVariants } from '../lib/motion';

export const WritingSection: React.FC = () => {
  const [selectedWriting, setSelectedWriting] = useState<WritingItem | null>(null);

  return (
    <section id="writing" className="py-20 md:py-28 border-b border-[#141414]/10 bg-[#FAF8F5]">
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
                SECTION 04 // RESEARCH &amp; TEXT
              </span>
              <span className="text-[#141414]/20">/</span>
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#141414]/60 uppercase font-semibold">
                THE NOTEBOOK
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#141414] tracking-tight">
              Writing &amp; Research.
            </h2>
          </div>

          <div className="mt-4 sm:mt-0 font-mono text-[10px] text-[#141414]/60 tracking-wider">
            <span>ESSAYS · RESEARCH NOTES · SCRIPTWRITING</span>
          </div>
        </motion.div>

        {/* Editorial Paper List */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={staggerContainer(0.1, 0.05)}
          className="divide-y divide-[#141414]/10 border-y border-[#141414]/10"
        >
          {WRITING_ITEMS.map((item, index) => (
            <motion.div
              variants={staggerItem}
              whileHover={{ x: 6, backgroundColor: '#F5F2ED' }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              key={item.id}
              onClick={() => setSelectedWriting(item)}
              className="py-6 sm:py-8 px-4 sm:px-6 cursor-pointer group transition-colors duration-200"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline">
                {/* Index & Tag (3 cols) */}
                <div className="lg:col-span-3 flex items-center gap-3">
                  <span className="font-mono text-[10px] font-bold text-[#A68A56]">
                    0{index + 1} //
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[#A68A56] font-bold px-2 py-0.5 bg-[#E8E4DF] border border-[#141414]/10">
                    {item.tag}
                  </span>
                  {item.hasInfographic && (
                    <span className="inline-flex items-center gap-1 text-[9px] font-mono text-[#141414]/70 px-1.5 py-0.5 bg-[#E8E4DF] border border-[#141414]/10 font-semibold">
                      <ImageIcon className="w-3 h-3 text-[#A68A56]" />
                      INFOGRAPHIC
                    </span>
                  )}
                </div>

                {/* Title & Category (5 cols) */}
                <div className="lg:col-span-5 space-y-1">
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#141414] group-hover:text-[#A68A56] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <div className="font-mono text-[10px] text-[#141414]/60 uppercase tracking-wider font-medium">
                    {item.category}
                  </div>
                </div>

                {/* Synopsis & Action (4 cols) */}
                <div className="lg:col-span-4 flex flex-col justify-between gap-3">
                  <p className="text-xs sm:text-sm text-[#141414]/75 leading-relaxed line-clamp-2 font-sans font-normal">
                    {item.synopsis}
                  </p>
                  <div className="flex items-center justify-end gap-1.5 text-[10px] font-mono text-[#A68A56] font-bold group-hover:underline">
                    <span>EXPLORE ABSTRACT</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Note on publication links */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-[10px] font-mono text-[#141414]/60 gap-4 font-medium">
          <div className="flex items-center gap-2">
            <StitchedMotif variant="wave" className="w-12 h-3" color="#A68A56" />
            <span>DIRECT RESEARCH ABSTRACTS ACCESSIBLE ON DEMAND</span>
          </div>
          <span>SAMSUR RAHAMAN EMON · RESEARCH NOTEBOOK</span>
        </div>
      </div>

      {/* Writing Abstract Modal */}
      <WritingModal item={selectedWriting} onClose={() => setSelectedWriting(null)} />
    </section>
  );
};

