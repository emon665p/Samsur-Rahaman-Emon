import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SELECTED_PROJECTS } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { ArrowUpRight } from 'lucide-react';
import { ProjectModal } from './ProjectModal';
import { staggerContainer, staggerItem, sectionHeaderVariants } from '../lib/motion';

export const ProjectGrid: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Render distinct abstract editorial visual artwork for each project type
  const renderVisualBackdrop = (project: ProjectItem) => {
    if (project.visualType === 'civic') {
      return (
        <div className="relative w-full h-full min-h-[220px] bg-[#141414] text-[#F5F2ED] p-6 flex flex-col justify-between overflow-hidden">
          {/* Public records / database nodes motif */}
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage: `radial-gradient(#A68A56 1.5px, transparent 0)`,
              backgroundSize: '20px 20px',
            }}
          />
          <div className="relative z-10 flex justify-between items-start">
            <span className="font-mono text-[9px] tracking-widest text-[#A68A56] font-bold uppercase px-2 py-0.5 bg-[#1F1F1F] border border-[#2A2A2A]">
              CIVIC DATA NODES // DBMS LAB
            </span>
            <span className="font-mono text-[9px] text-[#F5F2ED]/60 font-semibold">TEAM FALCON</span>
          </div>

          <div className="relative z-10 my-4">
            <div className="font-mono text-[10px] text-[#A68A56] mb-1 font-semibold">
              RECORD-INDEX: TENDERS &amp; CASES
            </div>
            <div className="font-serif text-2xl text-[#F5F2ED] font-light tracking-wide">
              CivicLens Core
            </div>
            <div className="flex gap-2 mt-2">
              <span className="h-1 w-12 bg-[#A68A56]" />
              <span className="h-1 w-6 bg-[#A68A56]/40" />
              <span className="h-1 w-3 bg-[#141414]" />
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-[#F5F2ED]/70">
            <span>FRONTEND ARCHITECTURE</span>
            <span className="text-[#A68A56] font-bold">PROJECT VISUAL COMING SOON</span>
          </div>
        </div>
      );
    }

    if (project.visualType === 'med') {
      return (
        <div className="relative w-full h-full min-h-[190px] bg-[#141414] text-[#F5F2ED] p-6 flex flex-col justify-between overflow-hidden">
          <div className="relative z-10 flex justify-between items-start">
            <span className="font-mono text-[9px] tracking-widest text-[#A68A56] font-bold uppercase px-2 py-0.5 bg-[#1F1F1F] border border-[#2A2A2A]">
              AUTHENTICITY VERIFICATION
            </span>
            <span className="font-mono text-[9px] text-[#F5F2ED]/60 font-semibold">CONCEPT</span>
          </div>

          <div className="relative z-10 my-3">
            <div className="w-8 h-8 rounded-none border border-[#A68A56] flex items-center justify-center text-[#A68A56] mb-2 font-mono text-xs font-bold">
              RX
            </div>
            <div className="font-serif text-xl text-[#F5F2ED] font-light">MedTrace UI</div>
          </div>

          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-[#F5F2ED]/70">
            <span>SERIALIZATION PROTOTYPE</span>
            <span className="text-[#A68A56] font-bold">PROJECT VISUAL COMING SOON</span>
          </div>
        </div>
      );
    }

    if (project.visualType === 'business') {
      return (
        <div className="relative w-full h-full min-h-[190px] bg-[#141414] text-[#F5F2ED] p-6 flex flex-col justify-between overflow-hidden">
          <div className="relative z-10 flex justify-between items-start">
            <span className="font-mono text-[9px] tracking-widest text-[#A68A56] font-bold uppercase px-2 py-0.5 bg-[#1F1F1F] border border-[#2A2A2A]">
              FACTORY &amp; BUYER MATRIX
            </span>
            <span className="font-mono text-[9px] text-[#F5F2ED]/60 font-semibold">RELAUNCH</span>
          </div>

          <div className="relative z-10 my-3">
            <div className="font-mono text-[10px] text-[#A68A56] mb-1 font-semibold">
              PIPELINE // 4-PERSON TEAM
            </div>
            <div className="font-serif text-xl text-[#F5F2ED] font-light">Rabexon Strategy</div>
          </div>

          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-[#F5F2ED]/70">
            <span>SOURCING &amp; EXECUTION</span>
            <span className="text-[#A68A56] font-bold">PROJECT VISUAL COMING SOON</span>
          </div>
        </div>
      );
    }

    // Textile / cultural
    return (
      <div className="relative w-full h-full min-h-[200px] bg-[#141414] text-[#F5F2ED] p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
        {/* Handloom & weft weave geometric lines */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, #A68A56 0, #A68A56 1px, transparent 0, transparent 16px)`,
          }}
        />

        <div className="relative z-10 flex justify-between items-start">
          <span className="font-mono text-[9px] tracking-widest text-[#A68A56] font-bold uppercase px-2 py-0.5 bg-[#1F1F1F] border border-[#2A2A2A]">
            CULTURAL FESTIVAL // TEXTILES &amp; LITERATURE
          </span>
          <span className="font-serif text-base text-[#C2A977]">তাঁত থেকে কলম</span>
        </div>

        <div className="relative z-10 my-4 max-w-xl">
          <div className="font-serif text-2xl sm:text-3xl text-[#F5F2ED] mb-1 font-light">
            Threads &amp; Tales Festival
          </div>
          <p className="text-xs sm:text-sm text-[#F5F2ED]/70 line-clamp-2 font-sans">
            Connecting Bangladesh’s garments-and-apparel culture with literature, heritage, and storytelling.
          </p>
        </div>

        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-[#F5F2ED]/70">
          <span>EDITORIAL IDENTITY &amp; CURATION</span>
          <span className="text-[#A68A56] font-bold">PROJECT VISUAL COMING SOON</span>
        </div>
      </div>
    );
  };

  const featuredProject = SELECTED_PROJECTS.find((p) => p.featured);
  const secondaryProjects = SELECTED_PROJECTS.filter((p) => !p.featured && !p.fullWidth);
  const fullWidthProject = SELECTED_PROJECTS.find((p) => p.fullWidth);

  return (
    <section id="work" className="py-20 md:py-28 border-b border-[#141414]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Stagger Animation */}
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
                SECTION 03 // PORTFOLIO
              </span>
              <span className="text-[#141414]/20">/</span>
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#141414]/60 uppercase font-semibold">
                THE BENCH
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#141414] tracking-tight">
              Selected Work.
            </h2>
          </div>

          <div className="mt-4 sm:mt-0 font-mono text-[10px] text-[#141414]/60 tracking-wider">
            <span>CROSS-DISCIPLINARY CASE STUDIES · CLICK TO INSPECT</span>
          </div>
        </motion.div>

        {/* Asymmetrical Editorial Grid with Staggered Items */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={staggerContainer(0.12, 0.1)}
          className="space-y-8"
        >
          {/* Top Row: 1 Large Featured Project (CivicLens) + 2 Stacked/Side Projects */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Large Featured Project (7 Cols) */}
            {featuredProject && (
              <motion.div
                variants={staggerItem}
                whileHover={{
                  y: -6,
                  boxShadow: '0 16px 32px -8px rgba(20, 20, 20, 0.08), 0 4px 12px -2px rgba(166, 138, 86, 0.06)',
                  borderColor: '#A68A56',
                }}
                whileTap={{ scale: 0.995 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setSelectedProject(featuredProject)}
                className="lg:col-span-7 bg-[#FAF8F5] border border-[#141414]/10 p-6 sm:p-8 flex flex-col justify-between cursor-pointer group rounded-none"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#141414]/10 pb-4 mb-6">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[10px] font-bold text-[#A68A56]">
                        {featuredProject.num} //
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#141414]/60 font-semibold">
                        {featuredProject.category}
                      </span>
                    </div>
                    <span className="px-2 py-0.5 bg-[#E8E4DF] text-[#A68A56] text-[9px] font-mono font-bold uppercase tracking-wider border border-[#141414]/10">
                      FEATURED
                    </span>
                  </div>

                  {/* Visual container with smooth inner zoom on hover */}
                  <div className="mb-6 border border-[#141414]/20 overflow-hidden">
                    <div className="group-hover:scale-[1.03] transition-transform duration-500 ease-out">
                      {renderVisualBackdrop(featuredProject)}
                    </div>
                  </div>

                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#141414] group-hover:text-[#A68A56] transition-colors duration-200">
                      {featuredProject.title}
                    </h3>
                    <div className="p-2 text-[#141414] group-hover:text-[#A68A56] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200 shrink-0">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#141414]/75 leading-relaxed mb-6 font-sans font-normal">
                    {featuredProject.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#141414]/10 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
                  <div className="flex flex-wrap gap-1.5">
                    {featuredProject.techStack.map((tech, idx) => (
                      <span key={idx} className="px-2 py-0.5 bg-[#E8E4DF] border border-[#141414]/10 text-[#141414] font-medium group-hover:border-[#A68A56]/30 transition-colors">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="text-[#A68A56] font-bold group-hover:underline">INSPECT SPEC →</span>
                </div>
              </motion.div>
            )}

            {/* 2 Stacked Projects (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              {secondaryProjects.map((project) => (
                <motion.div
                  key={project.id}
                  variants={staggerItem}
                  whileHover={{
                    y: -5,
                    boxShadow: '0 12px 24px -6px rgba(20, 20, 20, 0.07), 0 4px 10px -2px rgba(166, 138, 86, 0.05)',
                    borderColor: '#A68A56',
                  }}
                  whileTap={{ scale: 0.995 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setSelectedProject(project)}
                  className="bg-[#FAF8F5] border border-[#141414]/10 p-6 flex-1 flex flex-col justify-between cursor-pointer group rounded-none"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#141414]/10 pb-3 mb-4">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-bold text-[#A68A56]">
                          {project.num} //
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#141414]/60 font-semibold">
                          {project.category}
                        </span>
                      </div>
                      <div className="p-1 text-[#141414] group-hover:text-[#A68A56] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="mb-4 border border-[#141414]/20 overflow-hidden">
                      <div className="group-hover:scale-[1.03] transition-transform duration-500 ease-out">
                        {renderVisualBackdrop(project)}
                      </div>
                    </div>

                    <h3 className="font-serif text-xl font-semibold text-[#141414] group-hover:text-[#A68A56] transition-colors duration-200 mb-2">
                      {project.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#141414]/75 leading-relaxed mb-4 font-sans font-normal">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#141414]/10 flex items-center justify-between text-[10px] font-mono">
                    <span className="text-[#141414]/60">{project.role}</span>
                    <span className="text-[#A68A56] font-bold group-hover:underline">VIEW →</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom Full-Width Project: Threads & Tales (তাঁত থেকে কলম) */}
          {fullWidthProject && (
            <motion.div
              variants={staggerItem}
              whileHover={{
                y: -6,
                boxShadow: '0 16px 32px -8px rgba(20, 20, 20, 0.08), 0 4px 12px -2px rgba(166, 138, 86, 0.06)',
                borderColor: '#A68A56',
              }}
              whileTap={{ scale: 0.995 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setSelectedProject(fullWidthProject)}
              className="bg-[#FAF8F5] border border-[#141414]/10 p-6 sm:p-8 cursor-pointer group rounded-none"
            >
              <div className="flex items-center justify-between border-b border-[#141414]/10 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] font-bold text-[#A68A56]">
                    {fullWidthProject.num} //
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#141414]/60 font-semibold">
                    {fullWidthProject.category}
                  </span>
                  <span className="text-[#141414]/20">·</span>
                  <span className="font-serif text-sm font-semibold text-[#A68A56]">{fullWidthProject.nativeTitle}</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] font-mono text-[#A68A56] font-bold">
                  <span className="hidden sm:inline">CULTURAL INITIATIVE</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 border border-[#141414]/20 overflow-hidden">
                  <div className="group-hover:scale-[1.02] transition-transform duration-500 ease-out">
                    {renderVisualBackdrop(fullWidthProject)}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#141414] group-hover:text-[#A68A56] transition-colors duration-200">
                    {fullWidthProject.title}
                    <span className="block text-xl text-[#A68A56] font-semibold font-serif mt-0.5">
                      {fullWidthProject.nativeTitle}
                    </span>
                  </h3>

                  <p className="text-xs sm:text-sm text-[#141414]/75 leading-relaxed font-sans font-normal">
                    {fullWidthProject.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {fullWidthProject.techStack.map((item, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-[#E8E4DF] border border-[#141414]/10 text-[10px] font-mono text-[#141414] font-medium group-hover:border-[#A68A56]/30 transition-colors">
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 text-[10px] font-mono text-[#A68A56] font-bold group-hover:underline">
                    READ CURATION BLUEPRINT →
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Project Deep-Dive Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};

