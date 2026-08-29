import React, { useEffect } from 'react';
import { ProjectItem } from '../types';
import { X, ArrowUpRight, Layers, Terminal, CheckCircle2, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { StitchedMotif } from './StitchedMotif';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#141414]/70 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#F5F2ED] text-[#141414] rounded-none border border-[#A68A56]/60 shadow-2xl p-6 sm:p-8 md:p-10 z-10"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            {/* Top Bar with Number & Close */}
            <div className="flex items-center justify-between border-b border-[#141414]/10 pb-4 mb-6">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] font-bold tracking-[0.25em] text-[#A68A56] uppercase">
                  PROJECT {project.num}
                </span>
                <span className="text-[#141414]/20">/</span>
                <span className="font-mono text-[10px] text-[#141414]/60 tracking-wider uppercase font-semibold">
                  {project.category}
                </span>
              </div>
              <button
                onClick={onClose}
                id="close-project-modal-btn"
                className="p-1.5 text-[#141414]/60 hover:text-[#141414] hover:bg-[#E8E4DF] rounded-none transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Title & Tagline */}
            <div className="mb-6">
              <h2
                id="project-modal-title"
                className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#141414] tracking-tight mb-2"
              >
                {project.title}
                {project.nativeTitle && (
                  <span className="ml-3 text-xl sm:text-2xl text-[#A68A56] font-semibold font-serif">
                    ({project.nativeTitle})
                  </span>
                )}
              </h2>
              <p className="text-sm sm:text-base text-[#141414]/75 leading-relaxed font-sans font-normal">
                {project.tagline}
              </p>
            </div>

            {/* Status / Role Tag */}
            <div className="flex flex-wrap gap-2.5 mb-8">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#E8E4DF] border border-[#141414]/10 text-[10px] font-mono font-medium text-[#141414]">
                <Layers className="w-3.5 h-3.5 text-[#A68A56]" />
                <span>ROLE: {project.role}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#E8E4DF] border border-[#141414]/10 text-[10px] font-mono font-bold text-[#A68A56]">
                {project.statusBadge.includes('Not a launched') ? (
                  <ShieldAlert className="w-3.5 h-3.5 text-[#A68A56]" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#A68A56]" />
                )}
                <span>{project.statusBadge}</span>
              </div>
            </div>

            {/* Architectural Abstract Visual Banner */}
            <div className="relative w-full h-44 sm:h-52 bg-[#141414] text-[#F5F2ED] p-6 mb-8 flex flex-col justify-between border border-[#141414]/20 overflow-hidden">
              {/* Subtle grid backdrop */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `linear-gradient(#A68A56 1px, transparent 1px), linear-gradient(to right, #A68A56 1px, transparent 1px)`,
                  backgroundSize: '24px 24px',
                }}
              />

              <div className="relative z-10 flex justify-between items-start">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#A68A56] font-bold">
                  ARCHITECTURAL BLUEPRINT // SPECIFICATION
                </span>
                <span className="font-mono text-[9px] text-[#F5F2ED]/60 px-2 py-0.5 border border-[#2A2A2A] bg-[#1F1F1F] font-semibold">
                  PROJECT VISUAL COMING SOON
                </span>
              </div>

              <div className="relative z-10">
                <div className="font-serif italic text-lg sm:text-xl text-[#F5F2ED]/90 max-w-lg mb-1 font-light">
                  "{project.description}"
                </div>
                <div className="font-mono text-[9px] text-[#A68A56] tracking-widest uppercase mt-2 font-bold">
                  DHAKA · RESEARCH &amp; EXECUTION SPEC
                </div>
              </div>
            </div>

            {/* Core Implementation Scope */}
            <div className="mb-8">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#A68A56] font-bold mb-3">
                DETAILED SCOPE &amp; CONTRIBUTIONS
              </h3>
              <ul className="space-y-3">
                {project.detailedScope.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#141414]/75 leading-relaxed font-sans">
                    <span className="text-[#A68A56] font-mono text-xs mt-0.5 shrink-0 font-bold">0{idx + 1} //</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech & Domain Stack */}
            <div className="mb-8 pt-6 border-t border-[#141414]/10">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#141414]/60 font-semibold mb-3">
                DOMAIN TOOLS &amp; STACK
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 text-[10px] font-mono bg-[#E8E4DF] text-[#141414] border border-[#141414]/10 font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between pt-6 border-t border-[#141414]/10">
              <div className="flex items-center gap-2 text-[10px] font-mono text-[#141414]/60 font-medium">
                <StitchedMotif variant="wave" className="w-16 h-3.5" color="#A68A56" />
                <span>MULTIDISCIPLINARY CASE STUDY</span>
              </div>
              <button
                onClick={onClose}
                className="px-6 py-2.5 text-[10px] font-mono uppercase font-bold tracking-widest border border-[#141414] bg-[#141414] text-white hover:bg-[#A68A56] hover:border-[#A68A56] transition-colors cursor-pointer"
              >
                CLOSE SPECIFICATION
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
