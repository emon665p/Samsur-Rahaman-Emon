import React, { useEffect } from 'react';
import { WritingItem } from '../types';
import { X, BookOpen, FileText, CheckCircle, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { StitchedMotif } from './StitchedMotif';

interface WritingModalProps {
  item: WritingItem | null;
  onClose: () => void;
}

export const WritingModal: React.FC<WritingModalProps> = ({ item, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (item) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#141414]/70 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#F5F2ED] text-[#141414] border border-[#A68A56]/60 shadow-2xl p-6 sm:p-8 md:p-10 z-10"
            role="dialog"
            aria-modal="true"
            aria-labelledby="writing-modal-title"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#141414]/10 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 text-[9px] font-mono uppercase tracking-widest bg-[#E8E4DF] text-[#A68A56] font-bold border border-[#141414]/10">
                  {item.tag}
                </span>
                <span className="font-mono text-[10px] text-[#141414]/60 tracking-wider uppercase font-semibold">
                  {item.category}
                </span>
              </div>
              <button
                onClick={onClose}
                id="close-writing-modal-btn"
                className="p-1.5 text-[#141414]/60 hover:text-[#141414] hover:bg-[#E8E4DF] transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Title */}
            <h2
              id="writing-modal-title"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#141414] tracking-tight leading-snug mb-4"
            >
              {item.title}
            </h2>

            {/* Synopsis Card */}
            <div className="p-4 bg-[#E8E4DF]/50 border-l-2 border-[#A68A56] mb-6">
              <p className="text-xs sm:text-sm text-[#141414]/80 leading-relaxed font-sans font-medium">
                "{item.synopsis}"
              </p>
            </div>

            {/* Full Abstract */}
            <div className="mb-6">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#A68A56] font-bold mb-3 flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5" />
                RESEARCH &amp; ESSAY ABSTRACT
              </h3>
              <p className="text-xs sm:text-sm text-[#141414]/75 leading-relaxed font-sans">
                {item.fullAbstract}
              </p>
            </div>

            {/* Key Themes */}
            <div className="mb-8 pt-6 border-t border-[#141414]/10">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#141414]/60 font-semibold mb-3 flex items-center gap-2">
                <Tag className="w-3.5 h-3.5" />
                CORE THEMES &amp; TOPICS
              </h3>
              <div className="flex flex-wrap gap-2">
                {item.keyThemes.map((theme, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 text-[10px] font-mono bg-[#E8E4DF] text-[#141414] border border-[#141414]/10 font-medium"
                  >
                    {theme}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between pt-6 border-t border-[#141414]/10">
              <span className="font-mono text-[10px] text-[#141414]/60 font-medium">
                AUTHOR: SAMSUR RAHAMAN EMON
              </span>
              <button
                onClick={onClose}
                className="px-6 py-2.5 text-[10px] font-mono uppercase font-bold tracking-widest bg-[#141414] text-white hover:bg-[#A68A56] hover:border-[#A68A56] transition-colors cursor-pointer border border-[#141414]"
              >
                DONE READING
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
