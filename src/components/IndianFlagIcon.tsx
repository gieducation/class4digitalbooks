import React from 'react';

interface IndianFlagIconProps {
  className?: string;
}

/**
 * Inline SVG Indian tricolor flag so Windows/desktop browsers never render
 * the regional indicator emoji fallback as plain "IN" text.
 */
export const IndianFlagIcon: React.FC<IndianFlagIconProps> = ({
  className = 'h-[14px] w-[21px] shrink-0 rounded-[2px] inline-block align-middle shadow-[0_0_0_0.5px_rgba(0,0,0,0.12)]',
}) => (
  <svg viewBox="0 0 30 20" className={className} aria-label="Indian flag" role="img">
    <rect width="30" height="6.6667" fill="#FF9933" />
    <rect y="6.6667" width="30" height="6.6666" fill="#FFFFFF" />
    <rect y="13.3333" width="30" height="6.6667" fill="#138808" />
    <circle cx="15" cy="10" r="2.8" fill="none" stroke="#000080" strokeWidth="0.45" />
    {Array.from({length: 24}, (_, i) => (
      <line
        key={i}
        x1="15"
        y1="10"
        x2="15"
        y2="7.2"
        transform={`rotate(${i * 15} 15 10)`}
        stroke="#000080"
        strokeWidth="0.18"
      />
    ))}
    <circle cx="15" cy="10" r="0.55" fill="#000080" />
  </svg>
);
