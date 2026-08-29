import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, Phone, MapPin, Copy, Check, Send } from 'lucide-react';
import { staggerContainer, staggerItem, sectionHeaderVariants, buttonHover } from '../lib/motion';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Supply Chain & Operations',
    message: '',
  });
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Open default mail client prefilled
    const subject = encodeURIComponent(`[Inquiry: ${formData.topic}] from ${formData.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Hello Emon,\n\n${formData.message}\n\nBest regards,\n${formData.name}\n${formData.email}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    setSentSuccess(true);
    setTimeout(() => setSentSuccess(false), 4000);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#F5F2ED]">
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
                SECTION 07 // DIALOGUE
              </span>
              <span className="text-[#141414]/20">/</span>
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#141414]/60 uppercase font-semibold">
                CONTACT
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#141414] tracking-tight">
              Let's coordinate something meaningful.
            </h2>
          </div>

          <div className="mt-4 sm:mt-0 font-mono text-[10px] text-[#141414]/60 tracking-wider">
            <span>DHAKA, BANGLADESH · GMT+6</span>
          </div>
        </motion.div>

        {/* Two-Column Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={staggerContainer(0.12, 0.05)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start"
        >
          {/* Left Column: Direct Contacts & Statement (6 cols) */}
          <motion.div variants={staggerItem} className="lg:col-span-6 space-y-8">
            <p className="font-sans text-xl sm:text-2xl text-[#141414] leading-relaxed font-medium">
              "Open to conversations around technology, business, supply chain, branding, creative collaboration and new opportunities."
            </p>

            <div className="space-y-4">
              {/* Email Card */}
              <motion.div
                whileHover={{ y: -3, borderColor: '#A68A56' }}
                transition={{ duration: 0.2 }}
                className="p-6 bg-[#FAF8F5] border border-[#141414]/10 flex items-center justify-between gap-4 transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="p-3 bg-[#E8E4DF] border border-[#141414]/10 text-[#A68A56] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#141414]/60 font-semibold">
                      PRIMARY EMAIL
                    </div>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="font-sans text-base sm:text-lg font-semibold text-[#141414] hover:text-[#A68A56] transition-colors truncate block"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCopyEmail}
                  id="copy-email-btn"
                  className="px-3.5 py-2 border border-[#141414]/10 hover:border-[#141414] bg-[#F5F2ED] text-[10px] font-mono font-bold text-[#141414] shrink-0 flex items-center gap-1.5 transition-colors cursor-pointer"
                  aria-label="Copy Email"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#A68A56]" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>COPY</span>
                    </>
                  )}
                </motion.button>
              </motion.div>

              {/* Phone Card */}
              <motion.div
                whileHover={{ y: -3, borderColor: '#A68A56' }}
                transition={{ duration: 0.2 }}
                className="p-6 bg-[#FAF8F5] border border-[#141414]/10 flex items-center justify-between gap-4 transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="p-3 bg-[#E8E4DF] border border-[#141414]/10 text-[#A68A56] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#141414]/60 font-semibold">
                      DIRECT PHONE
                    </div>
                    <a
                      href={`tel:${PERSONAL_INFO.phone}`}
                      className="font-sans text-base sm:text-lg font-semibold text-[#141414] hover:text-[#A68A56] transition-colors truncate block"
                    >
                      {PERSONAL_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCopyPhone}
                  id="copy-phone-btn"
                  className="px-3.5 py-2 border border-[#141414]/10 hover:border-[#141414] bg-[#F5F2ED] text-[10px] font-mono font-bold text-[#141414] shrink-0 flex items-center gap-1.5 transition-colors cursor-pointer"
                  aria-label="Copy Phone"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#A68A56]" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>COPY</span>
                    </>
                  )}
                </motion.button>
              </motion.div>

              {/* Location Card */}
              <motion.div
                whileHover={{ y: -3, borderColor: '#A68A56' }}
                transition={{ duration: 0.2 }}
                className="p-6 bg-[#FAF8F5] border border-[#141414]/10 flex items-center gap-4 transition-colors"
              >
                <div className="p-3 bg-[#E8E4DF] border border-[#141414]/10 text-[#A68A56] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#141414]/60 font-semibold">
                    BASED IN
                  </div>
                  <div className="font-sans text-base sm:text-lg font-medium text-[#141414]">
                    {PERSONAL_INFO.location}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Direct Inquiry Message Form (6 cols) */}
          <motion.div variants={staggerItem} className="lg:col-span-6 bg-[#FAF8F5] border border-[#141414]/10 p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#141414]/10 pb-4 mb-6">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#A68A56]">
                CORRESPONDENCE FORM
              </span>
              <span className="font-mono text-[9px] text-[#141414]/60 uppercase tracking-widest font-semibold">DIRECT DISPATCH</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[10px] uppercase tracking-wider text-[#141414] font-semibold mb-1.5"
                >
                  YOUR NAME / ORGANIZATION
                </label>
                <input
                  type="text"
                  id="contact-name"
                  required
                  placeholder="e.g. Abrar Chowdhury"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-[#F5F2ED] border border-[#141414]/10 text-[#141414] text-xs sm:text-sm focus:border-[#A68A56] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[10px] uppercase tracking-wider text-[#141414] font-semibold mb-1.5"
                >
                  YOUR EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  id="contact-email"
                  required
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-[#F5F2ED] border border-[#141414]/10 text-[#141414] text-xs sm:text-sm focus:border-[#A68A56] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block font-mono text-[10px] uppercase tracking-wider text-[#141414] font-semibold mb-1.5"
                >
                  TOPIC OF CONVERSATION
                </label>
                <select
                  id="contact-topic"
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  className="w-full px-4 py-3 bg-[#F5F2ED] border border-[#141414]/10 text-[#141414] text-xs sm:text-sm focus:border-[#A68A56] focus:outline-none cursor-pointer"
                >
                  <option value="Supply Chain & Operations">Supply Chain &amp; Sourcing Operations</option>
                  <option value="Software & Web Engineering">Software Engineering &amp; Computing</option>
                  <option value="Brand & Visual Design">Brand &amp; Visual Design Collaboration</option>
                  <option value="Student Organization & Leadership">Student Organization / Campus Initiative</option>
                  <option value="General Conversation">General Conversation &amp; Inquiry</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[10px] uppercase tracking-wider text-[#141414] font-semibold mb-1.5"
                >
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  placeholder="Share a brief overview of your context or project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-[#F5F2ED] border border-[#141414]/10 text-[#141414] text-xs sm:text-sm focus:border-[#A68A56] focus:outline-none resize-none"
                />
              </div>

              <motion.button
                variants={buttonHover}
                whileHover="hover"
                whileTap="tap"
                type="submit"
                id="submit-contact-btn"
                className="w-full py-3.5 bg-[#141414] hover:bg-[#A68A56] text-white text-[10px] font-mono font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer border border-[#141414] hover:border-[#A68A56]"
              >
                <span>START A CONVERSATION</span>
                <Send className="w-3.5 h-3.5" />
              </motion.button>

              {sentSuccess && (
                <div className="p-3 bg-[#E8E4DF] border border-[#A68A56] text-xs font-mono text-[#A68A56] text-center font-bold">
                  Email client opened with prefilled message!
                </div>
              )}
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

