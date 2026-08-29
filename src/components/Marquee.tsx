import React from 'react';
import { MARQUEE_ITEMS } from '../data/portfolioData';
import { StitchedMotif } from './StitchedMotif';

export const Marquee: React.FC = () => {
  // Duplicate for infinite seamless horizontal scroll
  const repeatedItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="py-5 bg-[#141414] text-[#F5F2ED] overflow-hidden border-y border-[#2A2A2A]">
      <div className="animate-marquee-slow flex items-center space-x-8">
        {repeatedItems.map((item, index) => (
          <div key={index} className="flex items-center space-x-8 shrink-0">
            <span className="font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase font-medium text-[#F5F2ED]">
              {item}
            </span>
            <span className="text-[#A68A56] select-none">
              <StitchedMotif variant="wave" className="w-8 h-3 inline-block" color="#A68A56" />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
