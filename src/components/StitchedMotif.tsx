import React from 'react';

interface StitchedMotifProps {
  className?: string;
  variant?: 'line' | 'wave' | 'corner' | 'badge';
  color?: string;
}

export const StitchedMotif: React.FC<StitchedMotifProps> = ({
  className = '',
  variant = 'line',
  color = '#A68A56',
}) => {
  if (variant === 'wave') {
    return (
      <svg
        viewBox="0 0 120 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`inline-block ${className}`}
        aria-hidden="true"
      >
        <path
          d="M4 12 C 16 4, 28 20, 40 12 S 64 4, 76 12 S 100 20, 116 12"
          stroke={color}
          strokeWidth="1.75"
          strokeDasharray="4 3"
          strokeLinecap="round"
        />
        <circle cx="4" cy="12" r="2.5" fill="#141414" />
        <circle cx="60" cy="12" r="2" fill={color} />
        <circle cx="116" cy="12" r="2.5" fill="#141414" />
      </svg>
    );
  }

  if (variant === 'badge') {
    return (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`inline-block ${className}`}
        aria-hidden="true"
      >
        <rect
          x="1.5"
          y="1.5"
          width="29"
          height="29"
          rx="4"
          stroke={color}
          strokeWidth="1.25"
          strokeDasharray="3 2.5"
        />
        <path
          d="M8 16 C 12 10, 16 22, 20 16 S 24 12, 24 16"
          stroke="#141414"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Default: Stitched line
  return (
    <svg
      viewBox="0 0 200 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full ${className}`}
      aria-hidden="true"
    >
      <line
        x1="4"
        y1="6"
        x2="196"
        y2="6"
        stroke={color}
        strokeWidth="1.25"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
      <circle cx="4" cy="6" r="2" fill="#141414" />
      <circle cx="100" cy="6" r="2" fill={color} />
      <circle cx="196" cy="6" r="2" fill="#141414" />
    </svg>
  );
};
