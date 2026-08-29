import React, { useState, useRef } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { StitchedMotif } from './StitchedMotif';
import { Maximize2, X, Camera, RefreshCw, Sparkles, Check, Upload } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PortraitCardProps {
  className?: string;
}

export const PortraitCard: React.FC<PortraitCardProps> = ({ className = '' }) => {
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCustomPhotoUrl(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResetPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCustomPhotoUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <>
      <div className={`relative w-full max-w-sm sm:max-w-md ${className}`}>
        {/* Hidden file input for uploading portrait */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileUpload}
          accept="image/*"
          className="hidden"
          aria-label="Upload custom portrait photo"
        />

        {/* Outer Luxury frame with dashed gold border */}
        <div className="portrait-frame bg-[#E8E4DF] p-3 sm:p-4 transition-all duration-300">
          {/* Thin inner card */}
          <div className="relative border border-[#141414]/20 bg-[#F5F2ED] p-4 sm:p-5 shadow-sm">
            {/* Top Bar inside frame */}
            <div className="flex items-center justify-between border-b border-[#141414]/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#A68A56] animate-pulse" />
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#141414] font-bold">
                  PORTRAIT // IDENTITY
                </span>
              </div>
              <div className="flex items-center gap-2 font-mono text-[10px] text-[#A68A56] tracking-widest font-bold">
                <span>{PERSONAL_INFO.locationShort}</span>
              </div>
            </div>

            {/* Main Portrait Canvas Container */}
            <div
              className="relative aspect-[4/5] w-full bg-[#141414] text-[#F5F2ED] overflow-hidden group cursor-pointer border border-[#141414]/40"
              onClick={() => setIsZoomed(true)}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              id="portrait-main-container"
            >
              {/* Background Architectural Grid */}
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage: `linear-gradient(#A68A56 1px, transparent 1px), linear-gradient(to right, #A68A56 1px, transparent 1px)`,
                  backgroundSize: '24px 24px',
                }}
              />

              {customPhotoUrl ? (
                /* User Uploaded / Selected Portrait */
                <div className="relative w-full h-full">
                  <img
                    src={customPhotoUrl}
                    alt={`${PERSONAL_INFO.name} - Portrait`}
                    className="w-full h-full object-cover object-top filter contrast-[1.03] brightness-[1.02]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent opacity-60" />
                </div>
              ) : (
                /* Signature Stylized Editorial Portrait Illustration of Emon */
                <div className="relative w-full h-full flex flex-col justify-between p-6">
                  {/* Top metadata badge */}
                  <div className="relative z-10 flex justify-between items-start">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#A68A56] font-bold bg-[#141414]/80 px-2 py-0.5 border border-[#A68A56]/30">
                      REF: CSE · SUPPLY CHAIN · DESIGN
                    </span>
                    <span className="font-mono text-[9px] text-[#F5F2ED]/70 tracking-wider">
                      UIU // 2026
                    </span>
                  </div>

                  {/* Central Portrait Visual with Emon's Sky-Blue Suit & Glasses Aesthetic */}
                  <div className="relative z-10 my-auto text-center py-4 flex flex-col items-center">
                    {/* Stylized Portrait Visual Avatar */}
                    <div className="relative w-36 h-36 sm:w-40 sm:h-40 rounded-none border border-[#A68A56] p-1.5 bg-[#1B1B1B] shadow-2xl mb-4 group-hover:scale-102 transition-transform duration-300">
                      {/* Inner dashed stitch border */}
                      <div className="relative w-full h-full border border-dashed border-[#A68A56]/50 bg-[#141414] overflow-hidden flex flex-col items-center justify-end">
                        {/* Gradient sky-blue glow behind avatar */}
                        <div className="absolute inset-0 bg-radial from-[#7BA4D9]/20 via-transparent to-transparent" />
                        
                        {/* Stylized SVG vector depicting Emon with Blue Suit & Glasses */}
                        <svg
                          viewBox="0 0 160 160"
                          className="w-full h-full object-contain"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          {/* Background ambient lighting */}
                          <rect width="160" height="160" fill="#141414" />
                          <circle cx="80" cy="70" r="50" fill="#A68A56" fillOpacity="0.08" />

                          {/* Hair & Head Outline */}
                          {/* Thick wavy black hair */}
                          <path
                            d="M48 68 C45 42, 60 26, 80 26 C100 26, 115 42, 112 68 C118 55, 116 38, 104 30 C94 24, 66 24, 56 30 C44 38, 42 55, 48 68 Z"
                            fill="#1A1817"
                          />
                          <path
                            d="M52 48 C44 38, 54 28, 70 27 C88 26, 108 30, 114 44 C110 36, 96 30, 80 30 C64 30, 56 38, 52 48 Z"
                            fill="#282422"
                          />

                          {/* Face & Neck */}
                          <path
                            d="M62 60 C62 50, 98 50, 98 60 C98 84, 92 98, 80 98 C68 98, 62 84, 62 60 Z"
                            fill="#D8A982"
                          />
                          <path
                            d="M72 94 L72 110 C72 114, 88 114, 88 110 L88 94 Z"
                            fill="#C6946E"
                          />

                          {/* Facial Hair (Mustache & Neat Goatee) */}
                          <path
                            d="M72 79 C76 77, 84 77, 88 79 C85 81, 75 81, 72 79 Z"
                            fill="#231F20"
                          />
                          <path
                            d="M78 88 C76 88, 77 94, 80 94 C83 94, 84 88, 82 88 Z"
                            fill="#231F20"
                          />

                          {/* Glasses (Modern wireframe with blue reflection) */}
                          <rect
                            x="58"
                            y="54"
                            width="18"
                            height="12"
                            rx="2"
                            stroke="#A68A56"
                            strokeWidth="1.5"
                            fill="#4A90E2"
                            fillOpacity="0.25"
                          />
                          <rect
                            x="84"
                            y="54"
                            width="18"
                            height="12"
                            rx="2"
                            stroke="#A68A56"
                            strokeWidth="1.5"
                            fill="#4A90E2"
                            fillOpacity="0.25"
                          />
                          {/* Bridge & Temple */}
                          <line x1="76" y1="59" x2="84" y2="59" stroke="#A68A56" strokeWidth="1.5" />
                          <line x1="58" y1="57" x2="52" y2="55" stroke="#A68A56" strokeWidth="1" />
                          <line x1="102" y1="57" x2="108" y2="55" stroke="#A68A56" strokeWidth="1" />
                          {/* Blue lens reflex highlights */}
                          <path d="M60 56 L70 64" stroke="#8BB8F8" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.8" />
                          <path d="M86 56 L96 64" stroke="#8BB8F8" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.8" />

                          {/* White Shirt Collar & V-Neck */}
                          <polygon points="80,108 66,100 70,118" fill="#FFFFFF" />
                          <polygon points="80,108 94,100 90,118" fill="#FFFFFF" />

                          {/* Sky-Blue Pinstripe Double-Breasted Suit Jacket */}
                          <path
                            d="M40 160 L44 116 C48 112, 60 108, 70 114 L80 134 L90 114 C100 108, 112 112, 116 116 L120 160 Z"
                            fill="#6BA0D6"
                          />
                          {/* Lapels */}
                          <polygon points="56,112 76,140 68,144 48,118" fill="#588EC7" />
                          <polygon points="104,112 84,140 92,144 112,118" fill="#588EC7" />

                          {/* Pinstripe vertical accents */}
                          <line x1="48" y1="120" x2="44" y2="160" stroke="#FFFFFF" strokeWidth="0.8" strokeDasharray="3 2" strokeOpacity="0.6" />
                          <line x1="56" y1="124" x2="54" y2="160" stroke="#FFFFFF" strokeWidth="0.8" strokeDasharray="3 2" strokeOpacity="0.6" />
                          <line x1="66" y1="130" x2="65" y2="160" stroke="#FFFFFF" strokeWidth="0.8" strokeDasharray="3 2" strokeOpacity="0.6" />
                          <line x1="94" y1="130" x2="95" y2="160" stroke="#FFFFFF" strokeWidth="0.8" strokeDasharray="3 2" strokeOpacity="0.6" />
                          <line x1="104" y1="124" x2="106" y2="160" stroke="#FFFFFF" strokeWidth="0.8" strokeDasharray="3 2" strokeOpacity="0.6" />
                          <line x1="112" y1="120" x2="116" y2="160" stroke="#FFFFFF" strokeWidth="0.8" strokeDasharray="3 2" strokeOpacity="0.6" />

                          {/* White Pocket Square */}
                          <polygon points="52,130 60,128 58,133 50,133" fill="#FFFFFF" />

                          {/* Double-Breasted White Buttons */}
                          <circle cx="74" cy="142" r="2" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="0.5" />
                          <circle cx="86" cy="142" r="2" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="0.5" />
                          <circle cx="74" cy="152" r="2" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="0.5" />
                          <circle cx="86" cy="152" r="2" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="0.5" />
                        </svg>
                      </div>
                    </div>

                    <div className="font-serif text-xl font-bold tracking-tight text-[#F5F2ED]">
                      {PERSONAL_INFO.name}
                    </div>
                    <p className="font-mono text-[10px] text-[#A68A56] tracking-[0.2em] uppercase font-bold mt-1">
                      Undergraduate · Researcher · Maker
                    </p>
                  </div>

                  {/* Bottom Metadata inside canvas */}
                  <div className="relative z-10 pt-3 border-t border-white/10 flex items-center justify-between text-[9px] font-mono text-[#F5F2ED]/60 uppercase tracking-wider">
                    <span>UNITED INTL UNIVERSITY</span>
                    <span>DHAKA, BANGLADESH</span>
                  </div>
                </div>
              )}

              {/* Hover Overlay with Zoom & Change Controls */}
              <div
                className={`absolute inset-0 bg-[#141414]/75 backdrop-blur-xs flex flex-col items-center justify-center gap-3 transition-opacity duration-200 ${
                  isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <div className="flex items-center gap-2 px-3 py-1.5 bg-[#A68A56] text-[#141414] font-mono text-[10px] font-bold uppercase tracking-wider">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>VIEW FULL PORTRAIT</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                    id="upload-portrait-btn"
                    className="px-2.5 py-1 bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-[#A68A56]/60 text-[#F5F2ED] font-mono text-[9px] uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Camera className="w-3 h-3 text-[#A68A56]" />
                    <span>CHANGE PHOTO</span>
                  </button>

                  {customPhotoUrl && (
                    <button
                      type="button"
                      onClick={handleResetPhoto}
                      id="reset-portrait-btn"
                      className="px-2 py-1 bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/20 text-[#F5F2ED]/70 hover:text-white font-mono text-[9px] uppercase tracking-wider flex items-center gap-1 transition-colors cursor-pointer"
                      title="Reset to default portrait"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>RESET</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Caption beneath canvas */}
            <div className="mt-3.5 flex items-center justify-between text-[10px] font-mono text-[#141414]/70">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A68A56]" />
                <span className="font-medium">STATUS: ACTIVE ACADEMIC &amp; OPERATIONS</span>
              </div>
              <span className="text-[#141414] font-bold">EM-2026</span>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen High-Resolution Portrait Modal */}
      <AnimatePresence>
        {isZoomed && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsZoomed(false)}
              className="fixed inset-0 bg-[#141414]/85 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 15 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="relative w-full max-w-2xl bg-[#F5F2ED] text-[#141414] border border-[#A68A56]/60 shadow-2xl p-6 sm:p-8 z-10 overflow-hidden"
              role="dialog"
              aria-modal="true"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[#141414]/10 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#A68A56] font-bold">
                    EXECUTIVE PORTRAIT SPECIFICATION
                  </span>
                  <span className="text-[#141414]/20">/</span>
                  <span className="font-mono text-[10px] text-[#141414]/60 uppercase font-semibold">
                    HIGH-RESOLUTION
                  </span>
                </div>
                <button
                  onClick={() => setIsZoomed(false)}
                  id="close-portrait-modal-btn"
                  className="p-1.5 text-[#141414]/60 hover:text-[#141414] hover:bg-[#E8E4DF] transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Portrait Frame in Modal */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                {/* Visual Area (7 cols) */}
                <div className="md:col-span-7 bg-[#141414] p-3 border border-[#141414]/20 shadow-inner">
                  {customPhotoUrl ? (
                    <img
                      src={customPhotoUrl}
                      alt={PERSONAL_INFO.name}
                      className="w-full max-h-[420px] object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-full h-80 bg-[#1B1B1B] border border-dashed border-[#A68A56]/40 flex flex-col items-center justify-center p-6 text-center text-[#F5F2ED]">
                      <div className="w-28 h-28 border border-[#A68A56] p-1 mb-3">
                        <div className="w-full h-full bg-[#141414] flex items-center justify-center">
                          <span className="font-serif text-4xl italic text-[#A68A56] font-light">E</span>
                        </div>
                      </div>
                      <div className="font-serif text-xl font-bold">{PERSONAL_INFO.name}</div>
                      <div className="text-[10px] font-mono text-[#A68A56] tracking-widest uppercase font-bold mt-1">
                        DHAKA · BANGLADESH
                      </div>
                    </div>
                  )}
                </div>

                {/* Metadata & Controls (5 cols) */}
                <div className="md:col-span-5 space-y-4">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-[#141414]">
                      {PERSONAL_INFO.name}
                    </h3>
                    <p className="font-mono text-[10px] text-[#A68A56] uppercase tracking-wider font-bold mt-0.5">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>

                  <div className="p-3.5 bg-[#E8E4DF]/60 border-l-2 border-[#A68A56] text-xs font-sans text-[#141414]/80 leading-relaxed">
                    "{PERSONAL_INFO.tagline}"
                  </div>

                  <div className="space-y-2 text-xs font-mono text-[#141414]/70">
                    <div className="flex justify-between border-b border-[#141414]/10 pb-1">
                      <span className="text-[#141414]/50">DEGREE:</span>
                      <span className="font-semibold text-[#141414]">BSc in CSE (UIU)</span>
                    </div>
                    <div className="flex justify-between border-b border-[#141414]/10 pb-1">
                      <span className="text-[#141414]/50">ROLE:</span>
                      <span className="font-semibold text-[#141414]">Supply Chain &amp; Dev</span>
                    </div>
                    <div className="flex justify-between border-b border-[#141414]/10 pb-1">
                      <span className="text-[#141414]/50">STATUS:</span>
                      <span className="font-semibold text-[#A68A56]">AVAILABLE</span>
                    </div>
                  </div>

                  {/* Upload new photo button */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        fileInputRef.current?.click();
                      }}
                      id="modal-upload-portrait-btn"
                      className="w-full py-2.5 bg-[#141414] hover:bg-[#A68A56] text-white hover:text-[#141414] font-mono text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer border border-[#141414]"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>{customPhotoUrl ? 'REPLACE PHOTO' : 'UPLOAD CUSTOM PHOTO'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-between pt-5 mt-6 border-t border-[#141414]/10 text-[10px] font-mono text-[#141414]/60">
                <div className="flex items-center gap-2">
                  <StitchedMotif variant="wave" className="w-12 h-3" color="#A68A56" />
                  <span>SAMSUR RAHAMAN EMON PORTFOLIO ARCHIVE</span>
                </div>
                <button
                  onClick={() => setIsZoomed(false)}
                  className="hover:text-[#141414] uppercase tracking-wider font-bold cursor-pointer"
                >
                  CLOSE
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
