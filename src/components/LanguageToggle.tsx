import React from 'react';
import {playChime} from '../lib/audio';

export type ContentLang = 'te' | 'en' | 'both';

export const CONTENT_LANG_KEY = 'dmb_class4_v1_content_lang';

const OPTIONS: {id: ContentLang; label: string; ariaLabel: string}[] = [
  {id: 'te', label: 'తెలుగు', ariaLabel: 'తెలుగు భాష'},
  {id: 'en', label: 'English', ariaLabel: 'English language'},
  {id: 'both', label: 'రెండూ (Both)', ariaLabel: 'తెలుగు మరియు English రెండూ'},
];

interface LanguageToggleProps {
  value: ContentLang;
  onChange: (next: ContentLang) => void;
  /** 'full' spans full container width (Subject Hub); 'compact' sits right-aligned (Lesson view). */
  variant?: 'full' | 'compact';
  className?: string;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({
  value,
  onChange,
  variant = 'full',
  className = '',
}) => {
  const isCompact = variant === 'compact';

  const handleSelect = (next: ContentLang) => {
    if (next === value) return;
    playChime('tap');
    onChange(next);
  };

  return (
    <div
      role="radiogroup"
      aria-label="భాషా ఎంపిక / Language selection"
      className={`${
        isCompact
          ? 'inline-grid grid-cols-3 gap-1 p-1'
          : 'grid w-full grid-cols-3 gap-1.5 p-1.5'
      } rounded-2xl border border-[#cde3d5] bg-[#f4faf6] ${className}`}
    >
      {OPTIONS.map((opt) => {
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={opt.ariaLabel}
            onClick={() => handleSelect(opt.id)}
            className={`cursor-pointer whitespace-nowrap rounded-xl font-extrabold transition ${
              isCompact
                ? 'min-h-[38px] px-3 sm:px-3.5 py-1.5 text-xs sm:text-sm'
                : 'min-h-[42px] px-2.5 sm:px-4 py-2 text-xs sm:text-sm'
            } ${
              active
                ? 'bg-[#1b7a45] text-white shadow-sm'
                : 'text-[#17302b] hover:bg-white/75'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
};
