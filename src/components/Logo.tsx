import React from 'react';

interface LogoProps {
  light?: boolean;
}

/**
 * Simple text-based Treasure Hunt logo with a crisp faceted gem/compass icon.
 */
export const Logo: React.FC<LogoProps> = ({ light = false }) => {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer compass ring */}
        <circle
          cx="14"
          cy="14"
          r="12.5"
          stroke="#D4AF37"
          strokeWidth="1.75"
        />
        {/* Faceted treasure gem */}
        <path
          d="M9.5 10.5H18.5L21 14L14 21.5L7 14L9.5 10.5Z"
          fill={light ? '#D4AF37' : '#0D3B2E'}
          stroke="#D4AF37"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 10.5L14 14L18.5 10.5M7 14H21M14 14V21.5"
          stroke={light ? '#0F1E36' : '#F4D06F'}
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`font-display text-lg sm:text-xl font-extrabold tracking-tight ${
          light ? 'text-white' : 'text-[#0F1E36]'
        }`}
      >
        Treasure Hunt
      </span>
    </span>
  );
};
