import {BookOpen, ChevronDown, ChevronUp, FileUp, PencilLine} from 'lucide-react';
import React, {useState} from 'react';
import {IndianFlagIcon} from '../components/IndianFlagIcon';
import {LanguageToggle, type ContentLang} from '../components/LanguageToggle';
import {getTextbookLesson, getTextbookStepCount} from '../data/textbookIndex';
import {getTbLessonTe, pickBilingualText, uiLabel} from '../lib/bilingual';
import type {SelfCheckLevel, SubjectId, UnitLesson} from '../types/curriculum';

interface SubjectHubViewProps {
  subject: SubjectId;
  lessons: UnitLesson[];
  misconceptionCount?: number;
  completedMap: Record<string, boolean>;
  levels: Record<string, SelfCheckLevel>;
  contentLang?: ContentLang;
  onChangeContentLang?: (lang: ContentLang) => void;
  onSelectLesson: (lesson: UnitLesson, mode: 'tb' | 'wb') => void;
  onOpenFrontMatter?: (sectionId: string) => void;
  onOpenMisconceptions: (subject: SubjectId) => void;
}

const META: Record<
  SubjectId,
  {
    title: string;
    subtitle: string;
    emoji: string;
    accent: string;
    batchHint: string;
    sourceBook: string;
    pageCountLabel: string;
  }
> = {
  telugu: {
    title: 'తెలుగు — 4వ తరగతి',
    subtitle: 'తెలుగు వికాసం · TB & WB 100% పూర్తి! 🎉',
    emoji: '📖',
    accent: 'from-[#1b7a45] to-[#269658]',
    batchHint: 'ALL TB & WB Complete',
    sourceBook: '4 TB Telugu + English (118 pp) · 4 WB Telugu + English (110 pp) — COMPLETE',
    pageCountLabel: 'పూర్తయింది',
  },
  english: {
    title: 'English — Class 4',
    subtitle: 'Blossoms – 4 · TB & WB 100% Complete! 🎉',
    emoji: '🔤',
    accent: 'from-[#2466a8] to-[#3480cb]',
    batchHint: 'ALL TB & WB Complete',
    sourceBook: '4 TB Telugu + English (118 pp) · 4 WB Telugu + English (110 pp) — COMPLETE',
    pageCountLabel: 'Complete',
  },
  maths: {
    title: 'Maths — 4వ తరగతి (గణితం)',
    subtitle: 'Maths Magic · TB & WB 100% Complete (Units 5–9 + 2 Posters)! 🎉',
    emoji: '🔢',
    accent: 'from-[#d43f73] to-[#e45c8a]',
    batchHint: 'ALL TB & WB Complete',
    sourceBook: '4 TB Maths + EVS (Complete) · 4 WB Maths + EVS (Complete)',
    pageCountLabel: 'Complete',
  },
  evs: {
    title: 'EVS — పరిసరాల విజ్ఞానం',
    subtitle: 'Our Wonderful World · TB & WB 100% Complete (Lessons 7–11 + Poster)! 🎉',
    emoji: '🌿',
    accent: 'from-[#0f766e] to-[#14b8a6]',
    batchHint: 'ALL TB & WB Complete',
    sourceBook: '4 TB Maths + EVS (Complete) · 4 WB Maths + EVS (Complete)',
    pageCountLabel: 'Complete',
  },
};

const LEVEL_EMOJI: Record<SelfCheckLevel, string> = {
  stream: '🌊',
  mountain: '⛰️',
  sky: '☁️',
};

export const SubjectHubView: React.FC<SubjectHubViewProps> = ({
  subject,
  lessons,
  misconceptionCount = 0,
  completedMap,
  levels,
  contentLang = 'both',
  onChangeContentLang,
  onSelectLesson,
  onOpenFrontMatter,
  onOpenMisconceptions,
}) => {
  const [hubMode, setHubMode] = useState<'tb' | 'wb'>('tb');
  const [teluguMoreOpen, setTeluguMoreOpen] = useState(false);
  const showLangToggle = (subject === 'maths' || subject === 'evs') && !!onChangeContentLang;
  const effectiveLang: ContentLang = showLangToggle ? contentLang : 'both';
  const uiLang: ContentLang = showLangToggle ? effectiveLang : 'te';
  const m = META[subject];
  const tbReadyCount = lessons.filter((l) => !!getTextbookLesson(l.id)).length;
  const totalTbSteps = lessons.reduce((acc, l) => {
    const tb = getTextbookLesson(l.id);
    return acc + (tb ? getTextbookStepCount(l.id) : 0);
  }, 0);
  const doneTbSteps = lessons.reduce((acc, l) => {
    const tb = getTextbookLesson(l.id);
    if (!tb) return acc;
    return (
      acc +
      tb.steps.filter((s) => s.card.type !== 'continued' && completedMap[`tb:${l.id}:${s.id}`]).length
    );
  }, 0);
  const tbPct = totalTbSteps > 0 ? Math.round((doneTbSteps / totalTbSteps) * 100) : 0;

  const totalSteps = lessons.reduce((acc, l) => acc + l.steps.length, 0);
  const doneSteps = lessons.reduce(
    (acc, l) => acc + l.steps.filter((s) => completedMap[`${l.id}:${s.id}`]).length,
    0,
  );
  const pct = totalSteps > 0 ? Math.round((doneSteps / totalSteps) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Subject Hero Header */}
      <section className={`rounded-[24px] bg-gradient-to-r ${m.accent} p-5 text-white shadow-md`}>
        <div className="flex items-center gap-3.5">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-3xl">
            {m.emoji}
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-extrabold leading-tight">{m.title}</h2>
            <p className="text-xs font-medium text-white/90 mt-0.5">
              {lessons.length > 0
                ? uiLabel(
                    uiLang,
                    `${lessons.length} పాఠాలు · TB & WB సమీకృతం`,
                    `${lessons.length} Lessons · TB & WB Integrated`,
                    `${lessons.length} పాఠాలు · TB & WB సమీకృతం`,
                  )
                : m.subtitle}
            </p>
            <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wide text-white/90 w-7">TB</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/25">
                  <div
                    className="h-full rounded-full bg-[#9ad0ff] transition-all"
                    style={{width: `${tbPct}%`}}
                  />
                </div>
                <span className="text-[11px] font-extrabold whitespace-nowrap tabular-nums">
                  {tbPct}% ({doneTbSteps}/{totalTbSteps})
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wide text-white/90 w-7">WB</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/25">
                  <div
                    className="h-full rounded-full bg-[#ffc83d] transition-all"
                    style={{width: `${pct}%`}}
                  />
                </div>
                <span className="text-[11px] font-extrabold whitespace-nowrap tabular-nums">
                  {pct}% ({doneSteps}/{totalSteps})
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bilingual Language Selection (Maths & EVS) */}
      {showLangToggle && onChangeContentLang && (
        <LanguageToggle
          value={effectiveLang}
          onChange={onChangeContentLang}
          variant="full"
        />
      )}

      {/* Textbook / Workbook Mode Switcher */}
      <div
        role="tablist"
        aria-label="పుస్తక విభాగం"
        className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[#cde3d5] bg-[#eef6f1] p-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={hubMode === 'tb'}
          onClick={() => setHubMode('tb')}
          className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl py-2.5 px-3 text-xs sm:text-sm font-extrabold transition cursor-pointer whitespace-nowrap ${
            hubMode === 'tb'
              ? 'bg-[#2466a8] text-white shadow-sm'
              : 'text-[#2c4f6e] hover:bg-white/70'
          }`}
        >
          <BookOpen className="h-4 w-4 shrink-0" />
          <span>
            {uiLabel(
              uiLang,
              `పాఠ్యపుస్తకం (TB${tbReadyCount > 0 ? ` · ${tbReadyCount}` : ''})`,
              `Textbook (TB${tbReadyCount > 0 ? ` · ${tbReadyCount}` : ''})`,
              `పాఠ్యపుస్తకం (TB${tbReadyCount > 0 ? ` · ${tbReadyCount}` : ''})`,
            )}
          </span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={hubMode === 'wb'}
          onClick={() => setHubMode('wb')}
          className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl py-2.5 px-3 text-xs sm:text-sm font-extrabold transition cursor-pointer whitespace-nowrap ${
            hubMode === 'wb'
              ? 'bg-[#1b7a45] text-white shadow-sm'
              : 'text-[#2b5240] hover:bg-white/70'
          }`}
        >
          <PencilLine className="h-4 w-4 shrink-0" />
          <span>
            {uiLabel(
              uiLang,
              `వర్క్‌బుక్ (WB${lessons.length > 0 ? ` · ${lessons.length}` : ''})`,
              `Workbook (WB${lessons.length > 0 ? ` · ${lessons.length}` : ''})`,
              `వర్క్‌బుక్ (WB${lessons.length > 0 ? ` · ${lessons.length}` : ''})`,
            )}
          </span>
        </button>
      </div>

      {/* Uniform compact single-row Front Matter bar across all 4 subjects */}
      {subject === 'telugu' && onOpenFrontMatter && (
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
            {[
              {id: 'cover', emoji: '📘', label: 'ముఖచిత్రం'},
              {id: 'index', emoji: '🗂️', label: 'విషయసూచిక'},
              {id: 'telugu-talli', emoji: '🪔', label: 'మా తెలుగు తల్లి'},
              {id: 'mindmap-te', emoji: '🧠', label: 'భావనాపటం'},
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenFrontMatter(item.id)}
                className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#d4e8db] bg-white px-3 py-1.5 text-xs font-extrabold text-[#17302b] hover:bg-[#e6f4ea] transition cursor-pointer whitespace-nowrap"
              >
                <span aria-hidden="true">{item.emoji}</span>
                <span>{item.label}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => setTeluguMoreOpen((v) => !v)}
              aria-expanded={teluguMoreOpen}
              className={`inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1 rounded-full border px-3 py-1.5 text-xs font-extrabold transition cursor-pointer whitespace-nowrap ${
                teluguMoreOpen
                  ? 'border-[#1b7a45] bg-[#e6f4ea] text-[#145a32]'
                  : 'border-[#c6e0cf] bg-[#f4fbf6] text-[#1b7a45] hover:bg-[#e6f4ea]'
              }`}
            >
              <span>మరిన్ని</span>
              {teluguMoreOpen ? (
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
          {teluguMoreOpen && (
            <div className="flex flex-wrap gap-1.5 rounded-2xl border border-[#d4e8db] bg-[#f6fbf7] p-2">
              {[
                {id: 'preface', emoji: '⚖️', label: 'రాజ్యాంగం & RTE'},
                {id: 'songs', emoji: 'flag', label: 'గీతాలు, ప్రతిజ్ఞ'},
                {id: 'gandhi', emoji: '🕊️', label: 'NEP & గాంధీజీ'},
                {id: 'goals', emoji: '🎯', label: 'పాఠ్య లక్ష్యాలు'},
                {id: 'outcomes', emoji: '🌟', label: 'అభ్యసన ఫలితాలు'},
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenFrontMatter(item.id)}
                  className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-full border border-[#d4e8db] bg-white px-3 py-1.5 text-xs font-extrabold text-[#17302b] hover:bg-[#e6f4ea] transition cursor-pointer whitespace-nowrap"
                >
                  {item.emoji === 'flag' ? (
                    <IndianFlagIcon className="h-[13px] w-[19px] shrink-0 rounded-[2px]" />
                  ) : (
                    <span aria-hidden="true">{item.emoji}</span>
                  )}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {subject !== 'telugu' && onOpenFrontMatter && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
          <button
            type="button"
            onClick={() =>
              onOpenFrontMatter(
                `${subject === 'english' ? 'en' : subject === 'maths' ? 'ma' : 'evs'}-index`,
              )
            }
            className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#cde3d5] bg-white px-3 py-1.5 text-xs font-extrabold text-[#17302b] hover:bg-[#eef8f1] transition cursor-pointer whitespace-nowrap"
          >
            <span aria-hidden="true">📑</span>
            <span>
              {subject === 'english'
                ? 'Contents'
                : uiLabel(uiLang, 'విషయసూచిక', 'Contents', 'విషయసూచిక')}
            </span>
          </button>
          {subject === 'maths' && (
            <>
              <button
                type="button"
                onClick={() => onOpenFrontMatter('ma-goals')}
                className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#cde3d5] bg-white px-3 py-1.5 text-xs font-extrabold text-[#17302b] hover:bg-[#eef8f1] transition cursor-pointer whitespace-nowrap"
              >
                <span aria-hidden="true">🎯</span>
                <span>{uiLabel(uiLang, 'NEP లక్ష్యాలు', 'Maths NEP', 'NEP లక్ష్యాలు')}</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenFrontMatter('ma-mindmap')}
                className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#cde3d5] bg-white px-3 py-1.5 text-xs font-extrabold text-[#17302b] hover:bg-[#eef8f1] transition cursor-pointer whitespace-nowrap"
              >
                <span aria-hidden="true">🧠</span>
                <span>{uiLabel(uiLang, 'భావనాపటం', 'Mind Map', 'భావనాపటం')}</span>
              </button>
            </>
          )}
          {subject === 'evs' && (
            <button
              type="button"
              onClick={() => onOpenFrontMatter('evs-mindmap')}
              className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#cde3d5] bg-white px-3 py-1.5 text-xs font-extrabold text-[#17302b] hover:bg-[#eef8f1] transition cursor-pointer whitespace-nowrap"
            >
              <span aria-hidden="true">🧠</span>
              <span>
                {uiLabel(uiLang, 'భావనాపటం & 1098', 'Mind Map & 1098', 'భావనాపటం & 1098')}
              </span>
            </button>
          )}
          {subject === 'english' && (
            <>
              <button
                type="button"
                onClick={() => onOpenFrontMatter('en-goals')}
                className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#cde3d5] bg-white px-3 py-1.5 text-xs font-extrabold text-[#17302b] hover:bg-[#eef8f1] transition cursor-pointer whitespace-nowrap"
              >
                <span aria-hidden="true">🎯</span>
                <span>NEP & Goals</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenFrontMatter('en-mindmap')}
                className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#cde3d5] bg-white px-3 py-1.5 text-xs font-extrabold text-[#17302b] hover:bg-[#eef8f1] transition cursor-pointer whitespace-nowrap"
              >
                <span aria-hidden="true">🧠</span>
                <span>Mind Map</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenFrontMatter('en-duties')}
                className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#cde3d5] bg-white px-3 py-1.5 text-xs font-extrabold text-[#17302b] hover:bg-[#eef8f1] transition cursor-pointer whitespace-nowrap"
              >
                <span aria-hidden="true">⚖️</span>
                <span>Duties & RTE</span>
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => onOpenFrontMatter('songs')}
            className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#cde3d5] bg-white px-3 py-1.5 text-xs font-extrabold text-[#17302b] hover:bg-[#eef8f1] transition cursor-pointer whitespace-nowrap"
          >
            <IndianFlagIcon className="h-[13px] w-[19px] shrink-0 rounded-[2px]" />
            <span>
              {subject === 'english'
                ? 'Anthem & Pledge'
                : uiLabel(uiLang, 'గీతాలు & ప్రతిజ్ఞ', 'Anthem & Pledge', 'గీతాలు & ప్రతిజ్ఞ')}
            </span>
          </button>
        </div>
      )}

      {/* Misconceptions Button */}
      <button
        type="button"
        onClick={() => onOpenMisconceptions(subject)}
        className="w-full flex min-h-[48px] items-center justify-between gap-3 rounded-2xl border-2 border-[#f2c6d5] bg-[#fff5f8] px-4 py-3 text-left text-sm font-extrabold text-[#c42a60] hover:bg-[#ffe8f0] transition cursor-pointer"
      >
        <span>
          💡{' '}
          {uiLabel(
            uiLang,
            `అపోహల పోస్టర్లు${misconceptionCount > 0 ? ` (${misconceptionCount})` : ''}`,
            `Misconception Posters${misconceptionCount > 0 ? ` (${misconceptionCount})` : ''}`,
            `అపోహల పోస్టర్లు${misconceptionCount > 0 ? ` (${misconceptionCount})` : ''}`,
          )}
        </span>
        <span className="rounded-lg bg-white px-2 py-0.5 text-xs border border-[#f2c6d5] whitespace-nowrap shrink-0">
          {uiLabel(uiLang, 'తెరవండి →', 'Open →', 'తెరవండి →')}
        </span>
      </button>

      {/* Ready state when PDF batches have not been uploaded yet */}
      {lessons.length === 0 ? (
        <section className="rounded-[24px] border-2 border-dashed border-[#b9d9c6] bg-white p-6 text-center space-y-3 shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eef8f1] text-[#1b7a45]">
            <FileUp className="h-7 w-7" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-extrabold text-[#17302b]">
              {hubMode === 'tb' ? 'పాఠ్యపుస్తకం (TB)' : 'వర్క్‌బుక్ (WB)'} స్లాట్ సిద్ధంగా ఉంది
            </h3>
            <p className="text-xs font-semibold text-[#4a6658] leading-relaxed max-w-md mx-auto">
              ముందుగా ఈ పుస్తకం యొక్క విషయసూచిక (Index) పేజీలను పంపండి. ఆ తర్వాత ప్రతి పాఠాన్ని{' '}
              <strong>{m.pageCountLabel}</strong> చొప్పున (గరిష్టంగా 30–35 పేజీలు / 15 MB) అప్‌లోడ్ చేయండి.
            </p>
          </div>
          <div className="rounded-2xl bg-[#f6fbf7] border border-[#d8ece0] px-4 py-3 text-left text-[11px] font-bold text-[#2b5240] space-y-1 max-w-md mx-auto">
            <p>📘 Source PDF: {m.sourceBook}</p>
            <p>🏷️ Naming tip: {m.batchHint}</p>
          </div>
        </section>
      ) : (
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {lessons.map((lesson) => {
            const tbLesson = getTextbookLesson(lesson.id);
            const tbTotal = tbLesson ? getTextbookStepCount(lesson.id) : 0;
            const tbDone = tbLesson
              ? tbLesson.steps.filter(
                  (s) => s.card.type !== 'continued' && completedMap[`tb:${lesson.id}:${s.id}`],
                ).length
              : 0;
            const lDone = lesson.steps.filter((s) => completedMap[`${lesson.id}:${s.id}`]).length;
            const lTotal = lesson.steps.length;
            const isComplete =
              hubMode === 'tb' ? tbTotal > 0 && tbDone >= tbTotal : lDone >= lTotal && lTotal > 0;
            const level = levels[lesson.id];
            const openMode: 'tb' | 'wb' = hubMode === 'tb' && tbLesson ? 'tb' : 'wb';

            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => onSelectLesson(lesson, openMode)}
                className={`group text-left flex flex-col justify-between rounded-[22px] border-2 bg-white p-4 shadow-[0_3px_12px_rgba(27,122,69,0.08)] hover:-translate-y-0.5 transition cursor-pointer ${
                  hubMode === 'tb' && tbLesson
                    ? 'border-[#b9d7f5] hover:border-[#2466a8]'
                    : 'border-[#cbe4d4] hover:border-[#1b7a45]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                    <span className={hubMode === 'tb' && tbLesson ? 'text-[#1f5c99]' : 'text-[#1b7a45]'}>
                      {effectiveLang === 'te' && getTbLessonTe(lesson.id)?.number
                        ? getTbLessonTe(lesson.id)?.number
                        : lesson.number}{' '}
                      ·{' '}
                      {effectiveLang === 'te' && getTbLessonTe(lesson.id)?.focusBadge
                        ? getTbLessonTe(lesson.id)?.focusBadge
                        : lesson.focusBadge}
                    </span>
                    <span className="text-[#5a7568] whitespace-nowrap">{lesson.month}</span>
                  </div>
                  <h3 className="mt-1.5 text-lg font-extrabold text-[#17302b] leading-snug group-hover:text-[#1b7a45]">
                    {effectiveLang === 'te' && getTbLessonTe(lesson.id)?.title
                      ? getTbLessonTe(lesson.id)?.title
                      : pickBilingualText(lesson.title, effectiveLang)}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#4f6a5c] line-clamp-2">
                    {hubMode === 'tb' && tbLesson
                      ? effectiveLang === 'te' && getTbLessonTe(lesson.id)?.subtitle
                        ? getTbLessonTe(lesson.id)?.subtitle
                        : pickBilingualText(tbLesson.subtitle, effectiveLang)
                      : pickBilingualText(lesson.subtitle, effectiveLang)}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 pt-2.5 border-t border-[#e8f2ec] text-[11px] font-extrabold">
                  <span className="text-[#2b5240]">
                    {tbLesson
                      ? tbLesson.partStatus === 'partial'
                        ? uiLabel(uiLang, 'TB పార్ట్ 1 · WB సిద్ధం', 'TB Part 1 · WB Ready', 'TB పార్ట్ 1 · WB సిద్ధం')
                        : uiLabel(uiLang, 'TB & WB సిద్ధం', 'TB & WB Ready', 'TB & WB సిద్ధం')
                      : uiLabel(uiLang, 'WB & TB సిద్ధం', 'WB & TB Ready', 'WB & TB సిద్ధం')}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs tabular-nums whitespace-nowrap">
                    {level && <span title={level}>{LEVEL_EMOJI[level]}</span>}
                    {hubMode === 'tb' && tbLesson ? (
                      <span className={isComplete ? 'text-[#1b7a45]' : 'text-[#1f5c99]'}>
                        {tbDone}/{tbTotal} 📘
                      </span>
                    ) : (
                      <span className={isComplete ? 'text-[#1b7a45]' : 'text-[#876200]'}>
                        {lDone}/{lTotal} {isComplete ? '✅' : '⭐'}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </section>
      )}
    </div>
  );
};
