import {ArrowRight, PencilLine} from 'lucide-react';
import React, {useState} from 'react';
import {assetUrl} from '../../lib/assetUrl';
import {playChime, speakText} from '../../lib/audio';
import {uiLabel} from '../../lib/bilingual';
import type {AppLang} from '../../types/curriculum';
import type {TextbookCard} from '../../types/textbook';
import type {ContentLang} from '../LanguageToggle';

type CheckProps = {
  card: Extract<TextbookCard, {type: 'tb-check'}>;
  lang: AppLang;
  uiLang?: ContentLang;
  onComplete: () => void;
  isDone: boolean;
  onToast: (msg: string) => void;
};

export const TbCheckCard: React.FC<CheckProps> = ({
  card,
  lang,
  uiLang = 'te',
  onComplete,
  isDone,
  onToast,
}) => {
  const [mcqState, setMcqState] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-extrabold text-[#17302b]">{card.title}</h3>
        <p className="text-xs font-medium text-[#4f6a5c] mt-0.5 whitespace-pre-line">{card.subtitle}</p>
      </div>

      <div className="space-y-3">
        {card.items.map((item) => {
          if (item.kind === 'mcq') {
            const picked = mcqState[item.id];
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-[#d6e8dc] bg-[#fffdf7] p-3.5 space-y-2.5"
              >
                <p className="text-sm font-extrabold text-[#17302b] whitespace-pre-line">
                  <span className="text-[#1b7a45] tabular-nums mr-1.5">{item.number})</span>
                  {item.prompt}
                </p>
                {item.image && (
                  <img
                    src={assetUrl(item.image)}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="h-24 w-24 rounded-xl bg-white object-contain border border-[#e3efe7]"
                  />
                )}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {item.options.map((opt, oi) => {
                    const isPicked = picked === oi;
                    const isCorrect = oi === item.correctIndex;
                    return (
                      <button
                        key={oi}
                        type="button"
                        onClick={() => {
                          setMcqState((prev) => ({...prev, [item.id]: oi}));
                          if (isCorrect) {
                            playChime('success');
                            onToast(uiLabel(uiLang, 'శభాష్! సరైన సమాధానం 🌟', 'Great job! Correct answer 🌟', 'శభాష్! Correct 🌟'));
                          } else {
                            playChime('retry');
                            onToast(uiLabel(uiLang, 'మళ్ళీ ఆలోచించి ప్రయత్నించండి!', 'Think again and retry!', 'మళ్ళీ ప్రయత్నించండి / Try again!'));
                          }
                        }}
                        className={`flex flex-col items-center gap-1.5 rounded-xl border p-2.5 text-xs sm:text-sm font-bold transition cursor-pointer ${
                          isPicked && isCorrect
                            ? 'bg-[#e6f4ea] border-[#1b7a45] text-[#11522e]'
                            : isPicked && !isCorrect
                              ? 'bg-[#fdecef] border-[#c93b63] text-[#8d1e3e]'
                              : 'bg-white border-[#cfe4d6] text-[#17302b] hover:bg-[#eef7f1]'
                        }`}
                      >
                        {opt.image && (
                          <img
                            src={assetUrl(opt.image)}
                            alt={opt.label}
                            referrerPolicy="no-referrer"
                            className="h-20 w-20 rounded-lg object-contain"
                          />
                        )}
                        <span>
                          {isPicked ? (isCorrect ? '✓ ' : '✗ ') : ''}
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          }

          if (item.kind === 'grid-build') {
            const isOpen = !!revealed[item.id];
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-[#d6e8dc] bg-[#fffdf7] p-3.5 space-y-2.5"
              >
                <p className="text-sm font-extrabold text-[#17302b]">
                  <span className="text-[#1b7a45] tabular-nums mr-1.5">{item.number})</span>
                  {item.prompt}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {item.letters.map((ch, li) => (
                    <button
                      key={li}
                      type="button"
                      onClick={() => speakText(ch, lang, onToast)}
                      className="rounded-lg border border-[#c9a384] bg-white px-3 py-1.5 text-base font-extrabold text-[#17302b] cursor-pointer"
                    >
                      {ch}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setRevealed((prev) => ({...prev, [item.id]: true}));
                    playChime('tap');
                    speakText(item.hintAnswers.join(', '), lang, onToast);
                  }}
                  className="rounded-xl bg-[#fff3cc] border border-[#e6b422] px-3 py-1.5 text-xs font-extrabold text-[#5a3b00] cursor-pointer"
                >
                  {isOpen
                    ? `${uiLabel(uiLang, 'ఉదాహరణలు', 'Examples', 'ఉదాహరణలు')}: ${item.hintAnswers.join(', ')}`
                    : uiLabel(uiLang, 'ఉదాహరణ పదాలు చూడండి', 'Show Example Words', 'ఉదాహరణలు చూడండి / Examples')}
                </button>
              </div>
            );
          }

          if (item.kind === 'picture-pair') {
            const isOpen = !!revealed[item.id];
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-[#d6e8dc] bg-[#fffdf7] p-3.5 space-y-2.5"
              >
                <p className="text-sm font-extrabold text-[#17302b]">
                  <span className="text-[#1b7a45] tabular-nums mr-1.5">{item.number})</span>
                  {item.prompt}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {item.pairs.map((p, pi) => (
                    <button
                      key={pi}
                      type="button"
                      onClick={() => {
                        setRevealed((prev) => ({...prev, [item.id]: true}));
                        playChime('tap');
                        speakText(p.answer, lang, onToast);
                      }}
                      className="rounded-xl border border-[#e3efe7] bg-white p-2 text-center space-y-1.5 cursor-pointer hover:border-[#1b7a45]"
                    >
                      <img
                        src={assetUrl(p.image)}
                        alt={p.answer}
                        referrerPolicy="no-referrer"
                        className="mx-auto h-24 w-full object-contain"
                      />
                      <span className="block text-sm font-extrabold text-[#1b7a45]">
                        {isOpen ? p.answer : uiLabel(uiLang, 'నొక్కి పేరు చూడండి', 'Tap to Reveal', 'నొక్కి చూడండి / Tap')}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            );
          }

          const isOpen = !!revealed[item.id];
          return (
            <div
              key={item.id}
              className="rounded-2xl border border-[#d6e8dc] bg-[#fffdf7] p-3.5 space-y-2"
            >
              <p className="text-sm font-extrabold text-[#17302b] whitespace-pre-line">
                <span className="text-[#1b7a45] tabular-nums mr-1.5">{item.number})</span>
                {item.prompt}
              </p>
              <button
                type="button"
                onClick={() => {
                  setRevealed((prev) => ({...prev, [item.id]: true}));
                  playChime('success');
                  speakText(item.answer, lang, onToast);
                }}
                className="rounded-xl bg-[#e6f4ea] border border-[#b9dfc6] px-3 py-1.5 text-xs sm:text-sm font-bold text-[#11522e] cursor-pointer text-left whitespace-pre-line"
              >
                {isOpen
                  ? item.answer
                  : uiLabel(uiLang, 'సమాధానం చూడండి', 'Show Answer', 'సమాధానం చూడండి / Show Answer')}
              </button>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onComplete}
        className="w-full rounded-2xl bg-[#1b7a45] py-3 text-sm font-extrabold text-white shadow-[0_4px_0_#11522e] active:translate-y-0.5 cursor-pointer"
      >
        {isDone
          ? uiLabel(uiLang, '✅ పూర్తయింది', '✅ Completed', '✅ పూర్తయింది (Done)')
          : uiLabel(uiLang, 'నేను నేర్చుకున్నాను ⭐', 'I Learned This ⭐', 'నేను నేర్చుకున్నాను · Learned ⭐')}
      </button>
    </div>
  );
};

type DomainProps = {
  card: Extract<TextbookCard, {type: 'domain-map'}>;
  uiLang?: ContentLang;
  onComplete: () => void;
  isDone: boolean;
};

export const DomainMapCard: React.FC<DomainProps> = ({card, uiLang = 'te', onComplete, isDone}) => (
  <div className="space-y-4">
    <h3 className="text-lg font-extrabold text-[#17302b]">{card.title}</h3>
    {card.image && (
      <figure className="overflow-hidden rounded-2xl border border-[#cfe5d7] bg-white p-2">
        <img
          src={assetUrl(card.image)}
          alt={card.imageCaption ?? card.title}
          className="mx-auto max-h-72 w-auto rounded-xl object-contain"
        />
        {card.imageCaption && (
          <figcaption className="mt-1.5 text-center text-xs font-bold text-[#3f5b4d] whitespace-pre-line">
            {card.imageCaption}
          </figcaption>
        )}
      </figure>
    )}
    <div className="overflow-x-auto rounded-2xl border border-[#cfe5d7]">
      <table className="w-full text-left text-xs sm:text-sm">
        <thead className="bg-[#e6f4ea] text-[#17302b]">
          <tr>
            <th className="px-3 py-2.5 font-extrabold w-2/5">
              {uiLabel(uiLang, 'రంగం / అంశం', 'Topic / Concept', 'రంగాలు (Topics)')}
            </th>
            <th className="px-3 py-2.5 font-extrabold">
              {uiLabel(uiLang, 'వివరణ / భావనలు / కృత్యాలు', 'Details / Concepts / Activities', 'అంశాలు / భావనలు (Details)')}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#e6f0ea] bg-white">
          {card.rows.map((r, i) => (
            <tr key={i}>
              <td className="px-3 py-2.5 font-extrabold text-[#1b7a45] align-top whitespace-pre-line">
                {r.domain}
              </td>
              <td className="px-3 py-2.5 text-[#253f35] leading-relaxed whitespace-pre-line">
                {r.activity}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <button
      type="button"
      onClick={onComplete}
      className="w-full rounded-2xl bg-[#1b7a45] py-3 text-sm font-extrabold text-white shadow-[0_4px_0_#11522e] active:translate-y-0.5 cursor-pointer"
    >
      {isDone
        ? uiLabel(uiLang, '✅ పాఠ్యపుస్తకం పూర్తయింది', '✅ Completed', '✅ పూర్తయింది (Done)')
        : uiLabel(uiLang, 'పాఠం పూర్తి చేసాను ⭐', 'Mark Lesson Complete ⭐', 'పాఠం పూర్తి చేసాను · Complete ⭐')}
    </button>
  </div>
);

type ContinuedProps = {
  card: Extract<TextbookCard, {type: 'continued'}>;
  uiLang?: ContentLang;
  onGoWorkbook: () => void;
};

export const ContinuedCard: React.FC<ContinuedProps> = ({card, uiLang = 'te', onGoWorkbook}) => (
  <div className="rounded-2xl border-2 border-dashed border-[#e0b84c] bg-[#fffaf0] p-5 text-center space-y-3">
    <p className="text-sm font-extrabold text-[#7a4e00]">
      {uiLabel(uiLang, 'కొనసాగింపు', 'Continued', 'కొనసాగింపు')} → {card.nextPartLabel}
    </p>
    <p className="text-xs font-bold text-[#5a4212]">
      {uiLabel(uiLang, 'రాబోయే అంశాలు', 'Upcoming Pages', 'రాబోయే అంశాలు')}: {card.pendingPages}
    </p>
    <p className="text-xs sm:text-sm leading-relaxed text-[#4f3a12]">{card.note}</p>
    <button
      type="button"
      onClick={onGoWorkbook}
      className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#1b7a45] px-5 py-3 text-sm font-extrabold text-white shadow-[0_4px_0_#11522e] active:translate-y-0.5 cursor-pointer"
    >
      <PencilLine className="h-4 w-4" />
      <span>{uiLabel(uiLang, 'వర్క్‌బుక్ ఆటలు ఆడండి', 'Play Workbook Games', 'వర్క్‌బుక్ ఆటలు / Workbook')}</span>
      <ArrowRight className="h-4 w-4" />
    </button>
  </div>
);
