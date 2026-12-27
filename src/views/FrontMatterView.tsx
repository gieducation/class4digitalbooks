import {ArrowLeft, BookOpen, PencilLine} from 'lucide-react';
import React, {useEffect, useState} from 'react';
import {IndianFlagIcon} from '../components/IndianFlagIcon';
import {SpeakButton} from '../components/SpeakButton';
import {FRONT_MATTER_SECTIONS} from '../data/frontMatter';
import {getTextbookLesson} from '../data/textbookIndex';
import {assetUrl} from '../lib/assetUrl';
import {stopSpeech} from '../lib/audio';
import {uiLabel} from '../lib/bilingual';
import type {ContentLang} from '../components/LanguageToggle';
import type {SubjectId} from '../types/curriculum';

const SUBJECT_SECTION_IDS: Record<SubjectId, string[]> = {
  telugu: [
    'cover',
    'index',
    'preface',
    'telugu-talli',
    'songs',
    'gandhi',
    'goals',
    'outcomes',
    'mindmap-te',
  ],
  english: ['en-index', 'en-goals', 'en-mindmap', 'en-duties'],
  maths: ['ma-index', 'ma-goals', 'ma-mindmap'],
  evs: ['evs-index', 'evs-mindmap'],
};

const SUBJECT_TITLES: Record<SubjectId, string> = {
  telugu: 'ముఖచిత్రం, విషయసూచిక & గీతాలు',
  english: 'Blossoms – 4 · Front Matter',
  maths: 'Maths Magic · Front Matter',
  evs: 'EVS · Front Matter & Maps',
};

interface FrontMatterViewProps {
  subject?: SubjectId;
  contentLang?: ContentLang;
  onBack: () => void;
  initialSectionId?: string;
  onOpenLessonById?: (lessonId: string, mode: 'tb' | 'wb') => void;
}

export const FrontMatterView: React.FC<FrontMatterViewProps> = ({
  subject = 'telugu',
  contentLang = 'both',
  onBack,
  initialSectionId = 'cover',
  onOpenLessonById,
}) => {
  const [activeId, setActiveId] = useState(initialSectionId);

  useEffect(() => {
    setActiveId(initialSectionId);
  }, [initialSectionId, subject]);

  useEffect(() => {
    stopSpeech();
  }, [activeId]);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  const isStandaloneSongs = subject !== 'telugu' && activeId === 'songs';
  const allowedIds = SUBJECT_SECTION_IDS[subject];
  const visibleSections = isStandaloneSongs
    ? []
    : FRONT_MATTER_SECTIONS.filter((s) => allowedIds.includes(s.id));

  const current = isStandaloneSongs
    ? FRONT_MATTER_SECTIONS.find((s) => s.id === 'songs') ?? FRONT_MATTER_SECTIONS[0]
    : visibleSections.find((s) => s.id === activeId) ?? visibleSections[0] ?? FRONT_MATTER_SECTIONS[0];

  const uiLang: ContentLang =
    subject === 'english' ? 'en' : subject === 'maths' || subject === 'evs' ? contentLang : 'te';

  const headerTitle = isStandaloneSongs
    ? subject === 'english'
      ? 'National Anthem & Pledge'
      : uiLabel(uiLang, 'గీతాలు & ప్రతిజ్ఞ', 'National Anthem & Pledge', 'గీతాలు & ప్రతిజ్ఞ')
    : SUBJECT_TITLES[subject];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#c6e0cf] bg-white px-3 py-2 text-sm font-bold text-[#1b7a45] hover:bg-[#e6f4ea] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{uiLabel(uiLang, 'వెనుకకు', 'Back', 'వెనుకకు')}</span>
        </button>
        <h2 className="text-base font-extrabold text-[#17302b] truncate">{headerTitle}</h2>
      </div>

      {/* Subject-scoped section switcher (hidden for standalone Anthem/Songs view) */}
      {!isStandaloneSongs && visibleSections.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {visibleSections.map((sec) => {
            const active = sec.id === current.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setActiveId(sec.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-extrabold transition cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#1b7a45] text-white shadow-sm'
                    : 'border border-[#cbe4d4] bg-white text-[#17302b] hover:bg-[#e6f4ea]'
                }`}
              >
                {sec.id === 'songs' ? (
                  <IndianFlagIcon className="h-[13px] w-[19px] shrink-0 rounded-[2px]" />
                ) : (
                  <span aria-hidden="true">{sec.emoji}</span>
                )}
                <span>{sec.label}</span>
              </button>
            );
          })}
        </div>
      )}

      <article className="rounded-[24px] border-2 border-[#cbe4d4] bg-white p-5 shadow-[0_3px_14px_rgba(27,122,69,0.08)] space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-extrabold text-[#1b7a45]">{current.title}</h3>
            {current.subtitle && (
              <p className="text-xs font-semibold text-[#4a6658] mt-0.5">{current.subtitle}</p>
            )}
          </div>
          {current.paragraphs && (
            <SpeakButton
              text={current.paragraphs.join(' ')}
              lang={current.speakLang ?? 'te-IN'}
              size="sm"
              showSpeed
            />
          )}
        </div>

        {current.image && (
          <div className="overflow-hidden rounded-2xl border border-[#d6e8dc] bg-[#fffdf7] p-1">
            <img
              src={assetUrl(current.image)}
              alt={current.title}
              referrerPolicy="no-referrer"
              className={`mx-auto max-h-80 w-full object-contain rounded-xl ${
                current.id === 'telugu-talli' ? 'mix-blend-multiply' : ''
              }`}
            />
          </div>
        )}

        {/* Subject Overview Table (Page i) */}
        {current.subjectTable && (
          <div className="overflow-x-auto rounded-2xl border border-[#d6e8dc]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#e6f4ea] text-[#17302b]">
                <tr>
                  <th className="px-3 py-2 font-extrabold">S.No</th>
                  <th className="px-3 py-2 font-extrabold">Subject</th>
                  <th className="px-3 py-2 font-extrabold text-right tabular-nums">Pages</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6f0ea]">
                {current.subjectTable.map((row) => (
                  <tr key={row.sno} className="bg-white">
                    <td className="px-3 py-2.5 font-bold text-[#4f6a5c] tabular-nums">{row.sno}</td>
                    <td className="px-3 py-2.5 font-extrabold text-[#17302b]">{row.subject}</td>
                    <td className="px-3 py-2.5 text-right font-bold text-[#1b7a45] tabular-nums whitespace-nowrap">
                      {row.pages}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Interactive Telugu Index Table (Page 12) */}
        {current.indexRows && (
          <div className="space-y-3">
            <div className="divide-y divide-[#e4efe8] rounded-2xl border border-[#cfe5d7] overflow-hidden">
              {current.indexRows.map((row) => {
                const hasTb = row.lessonId ? !!getTextbookLesson(row.lessonId) : false;
                return (
                  <div
                    key={`${row.sno}-${row.title}`}
                    className="flex flex-wrap items-center justify-between gap-2 bg-white px-3.5 py-3 hover:bg-[#f6fbf7] transition"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold text-[#1b7a45] tabular-nums w-6 shrink-0">
                          {row.sno}
                        </span>
                        <span className="text-sm font-extrabold text-[#17302b] truncate">
                          {row.title}
                        </span>
                      </div>
                      <p className="text-[11px] font-medium text-[#4f6a5c] pl-8">
                        {row.focus}
                        {row.month ? ` · ${row.month}` : ''}
                        {` · పుటలు ${row.page}`}
                      </p>
                    </div>
                    {row.lessonId && onOpenLessonById && (
                      <div className="flex items-center gap-1.5 pl-8 sm:pl-0 shrink-0">
                        {hasTb && (
                          <button
                            type="button"
                            onClick={() => onOpenLessonById(row.lessonId!, 'tb')}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#e7f2fc] border border-[#b9d7f5] px-2.5 py-1.5 text-[11px] font-extrabold text-[#1d5a99] hover:bg-[#d5e8fa] cursor-pointer whitespace-nowrap"
                          >
                            <BookOpen className="h-3.5 w-3.5" />
                            <span>TB</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onOpenLessonById(row.lessonId!, 'wb')}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#e6f4ea] border border-[#b9dfc6] px-2.5 py-1.5 text-[11px] font-extrabold text-[#1b7a45] hover:bg-[#d5eee0] cursor-pointer whitespace-nowrap"
                        >
                          <PencilLine className="h-3.5 w-3.5" />
                          <span>WB</span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            {current.indexNote && (
              <p className="rounded-2xl bg-[#fff8e4] border border-[#eed27d] px-3.5 py-2.5 text-xs font-semibold text-[#5a3e00] leading-relaxed">
                {current.indexNote}
              </p>
            )}
          </div>
        )}

        {current.secondaryImage &&
          (current.id === 'songs' ? (
            <div className="flex items-center gap-3 rounded-2xl border border-[#e3efe7] bg-[#f6fbf7] p-3">
              <img
                src={assetUrl(current.secondaryImage)}
                alt={current.secondaryCaption ?? ''}
                referrerPolicy="no-referrer"
                className="h-20 w-16 shrink-0 rounded-xl object-cover object-top border border-[#cbe4d4]"
              />
              <p className="text-xs sm:text-sm font-semibold text-[#17302b] leading-relaxed">
                {current.secondaryCaption}
              </p>
            </div>
          ) : (
            <figure className="overflow-hidden rounded-2xl border border-[#d6e8dc] bg-[#fffdf7] p-2 space-y-1.5">
              <img
                src={assetUrl(current.secondaryImage)}
                alt={current.secondaryCaption ?? current.title}
                referrerPolicy="no-referrer"
                className="mx-auto w-full object-contain rounded-xl"
              />
              {current.secondaryCaption && (
                <figcaption className="text-center text-xs font-semibold text-[#2b5240] leading-relaxed px-2 pb-1">
                  {current.secondaryCaption}
                </figcaption>
              )}
            </figure>
          ))}

        {current.gallery && (
          <div className="space-y-3">
            {current.gallery.map((g, gi) => (
              <figure
                key={gi}
                className="overflow-hidden rounded-2xl border border-[#d6e8dc] bg-[#fffdf7] p-2 space-y-1.5"
              >
                <img
                  src={assetUrl(g.image)}
                  alt={g.caption ?? current.title}
                  referrerPolicy="no-referrer"
                  className="mx-auto w-full object-contain rounded-xl"
                />
                {g.caption && (
                  <figcaption className="text-center text-xs font-extrabold text-[#1b7a45] pb-1">
                    {g.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        )}

        {current.paragraphs && (
          <div className="space-y-2.5 text-sm leading-relaxed text-[#253f35]">
            {current.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        )}

        {current.bullets && (
          <div className="space-y-2">
            {current.bullets.map((b, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#d6e8dc] bg-[#f6fbf7] px-3.5 py-2.5"
              >
                {b.heading && (
                  <p className="text-sm font-extrabold text-[#1b7a45]">{b.heading}</p>
                )}
                <p className="text-xs sm:text-sm text-[#2c4a3e] mt-0.5 leading-relaxed">{b.text}</p>
              </div>
            ))}
          </div>
        )}

        {current.groupedBullets && (
          <div className="space-y-4">
            {current.groupedBullets.map((g, gi) => (
              <div key={gi} className="space-y-2">
                <h4 className="text-sm font-extrabold text-[#1b7a45]">{g.group}</h4>
                <ul className="space-y-1.5 rounded-2xl border border-[#d6e8dc] bg-[#f6fbf7] p-3.5">
                  {g.items.map((item, ii) => (
                    <li key={ii} className="text-xs sm:text-sm leading-relaxed text-[#244035]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {current.verses && (
          <div className="space-y-3">
            {current.verses.map((v, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#d6e8dc] bg-[#fffdf7] p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-extrabold text-[#1b7a45]">{v.title}</h4>
                    {v.author && (
                      <p className="text-[11px] font-semibold text-[#5a7568]">{v.author}</p>
                    )}
                  </div>
                  <SpeakButton
                    text={v.lines.join(' ')}
                    lang={v.lang}
                    audioSrc={v.audioSrc ? assetUrl(v.audioSrc) : undefined}
                    size="sm"
                    showSpeed
                  />
                </div>
                <div className="space-y-1 text-sm leading-relaxed text-[#17302b]">
                  {v.lines.map((line, li) => (
                    <p key={li}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </article>
    </div>
  );
};
