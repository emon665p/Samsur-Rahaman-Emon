import React from 'react';
import { CURRENTLY_ITEMS } from '../data/portfolioData';

export const Currently: React.FC = () => {
  return (
    <div className="bg-[#FAF8F5] border border-[#141414]/10 p-6 sm:p-8">
      <div className="flex items-center justify-between border-b border-[#141414]/10 pb-4 mb-6">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#A68A56] animate-pulse" />
          <h3 className="font-mono text-[10px] font-bold tracking-[0.25em] text-[#141414] uppercase">
            CURRENTLY ENGAGED
          </h3>
        </div>
        <span className="font-mono text-[9px] text-[#A68A56] font-bold tracking-widest uppercase">
          FOCUS // 2026
        </span>
      </div>

      {/* Editorial list with vertical gold rule on the left */}
      <div className="relative pl-6 sm:pl-8 space-y-6">
        {/* Vertical gold rule */}
        <div className="absolute left-0 top-1 bottom-1 w-[1.5px] bg-[#A68A56]" />

        {CURRENTLY_ITEMS.map((item, index) => (
          <div key={index} className="relative group">
            {/* Small anchor dot on the gold rule */}
            <div className="absolute -left-[27px] sm:-left-[35px] top-1.5 w-1.5 h-1.5 rounded-full bg-[#141414] border border-[#F5F2ED]" />
            
            <div className="flex items-baseline gap-2 mb-1">
              <span className="font-mono text-[9px] tracking-widest text-[#A68A56] font-bold uppercase px-1.5 py-0.5 bg-[#E8E4DF]">
                {item.tag}
              </span>
              <h4 className="font-serif font-semibold text-base text-[#141414] group-hover:text-[#A68A56] transition-colors">
                {item.title}
              </h4>
            </div>
            <p className="text-xs sm:text-sm text-[#141414]/70 leading-relaxed font-sans">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
