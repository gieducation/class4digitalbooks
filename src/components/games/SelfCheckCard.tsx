import React from 'react';
import {playChime} from '../../lib/audio';
import type {ContentLang} from '../LanguageToggle';
import type {SelfCheckLevel} from '../../types/curriculum';

interface SelfCheckCardProps {
  lessonId: string;
  value?: SelfCheckLevel;
  onChange: (lessonId: string, level: SelfCheckLevel) => void;
  lang?: ContentLang;
}

const LEVELS: {id: SelfCheckLevel; emoji: string; labelTe: string; labelEn: string; tone: string}[] = [
  {id: 'stream', emoji: '🌊', labelTe: 'సెలయేరు', labelEn: 'Stream', tone: 'border-[#4a90d9] bg-[#eef6ff] text-[#1c4f8a]'},
  {id: 'mountain', emoji: '⛰️', labelTe: 'కొండ', labelEn: 'Mountain', tone: 'border-[#1b7a45] bg-[#e6f4ea] text-[#1b7a45]'},
  {id: 'sky', emoji: '☁️', labelTe: 'ఆకాశం', labelEn: 'Sky', tone: 'border-[#e0a800] bg-[#fff8dc] text-[#5c3e00]'},
];

export const SelfCheckCard: React.FC<SelfCheckCardProps> = ({
  lessonId,
  value,
  onChange,
  lang = 'both',
}) => {
  const showEn = lang === 'en' || lang === 'both';
  const showTe = lang === 'te' || lang === 'both';

  return (
    <div className="rounded-[22px] border-2 border-[#cbe4d4] bg-white p-4 shadow-[0_3px_14px_rgba(27,122,69,0.08)]">
      <p className="text-sm font-extrabold text-[#17302b] mb-2.5">
        🌟{' '}
        {lang === 'en'
          ? 'What I learned from this lesson (Self Check)'
          : lang === 'te'
            ? 'ఈ పాఠం నుండి నేను నేర్చుకున్నది'
            : 'ఈ పాఠం నుండి నేను నేర్చుకున్నది (Self Check)'}
      </p>
      <div className="grid grid-cols-3 gap-2">
        {LEVELS.map((lv) => {
          const active = value === lv.id;
          return (
            <button
              key={lv.id}
              type="button"
              onClick={() => {
                playChime('star');
                onChange(lessonId, lv.id);
              }}
              className={`rounded-2xl border-2 px-2 py-3 text-center transition cursor-pointer ${
                active ? `${lv.tone} scale-[1.03] shadow-sm` : 'border-[#d8e5dd] bg-[#f8fbf9] text-[#4d6659]'
              }`}
            >
              <span className="block text-2xl">{lv.emoji}</span>
              {showEn && <span className="block text-xs font-extrabold mt-0.5">{lv.labelEn}</span>}
              {showTe && (
                <span className={showEn ? 'block text-[11px] font-medium' : 'block text-xs font-extrabold mt-0.5'}>
                  {lv.labelTe}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
