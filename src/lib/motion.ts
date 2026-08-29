import { Variants } from 'motion/react';

// Common Easing Curves
export const customEase = [0.22, 1, 0.36, 1] as const;
export const smoothEase = [0.16, 1, 0.3, 1] as const;

// Container Stagger Variants
export const staggerContainer = (
  staggerChildren = 0.1,
  delayChildren = 0.1
): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

// Stagger Item (Fade In + Slide Up)
export const staggerItem: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: customEase,
    },
  },
};

// Section Header Reveal
export const sectionHeaderVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: smoothEase,
    },
  },
};

// Simple Fade In
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

// Scale & Fade In
export const scaleIn: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: customEase,
    },
  },
};

// Card Hover Animation Variants
export const projectCardHover = {
  rest: {
    y: 0,
    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    transition: { duration: 0.3, ease: 'easeOut' },
  },
  hover: {
    y: -6,
    boxShadow: '0 12px 28px -6px rgba(20, 20, 20, 0.08), 0 4px 10px -2px rgba(166, 138, 86, 0.06)',
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
  tap: {
    scale: 0.99,
    transition: { duration: 0.1 },
  },
};

// Button / Link Hover
export const buttonHover = {
  rest: { scale: 1 },
  hover: {
    scale: 1.02,
    transition: { duration: 0.2, ease: 'easeOut' },
  },
  tap: {
    scale: 0.98,
    transition: { duration: 0.1 },
  },
};
