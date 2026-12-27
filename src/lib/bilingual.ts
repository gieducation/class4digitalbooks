import type {ContentLang} from '../components/LanguageToggle';
import {EVS_TB_TE} from '../data/evs/evsTbTe';
import {MATHS_TB_TE} from '../data/maths/mathsTbTe';
import type {ActivityBlock, AppLang, QuizQuestion, UnitLesson} from '../types/curriculum';
import type {TbLessonTe, TbStepTe} from '../types/tbTranslation';
import type {TextbookCard, TextbookLesson} from '../types/textbook';

const TB_TE_MAP: Record<string, TbLessonTe> = {
  ...MATHS_TB_TE,
  ...EVS_TB_TE,
};

export function uiLabel(mode: ContentLang, te: string, en: string, both?: string): string {
  if (mode === 'en') return en;
  if (mode === 'te') return te;
  return both ?? `${te} / ${en}`;
}

export function getTbLessonTe(lessonId: string): TbLessonTe | undefined {
  return TB_TE_MAP[lessonId];
}

const TELUGU_RE = /[\u0C00-\u0C7F]/;
const LATIN_RE = /[A-Za-z]/;

function hasTelugu(text: string): boolean {
  return TELUGU_RE.test(text);
}

function hasLatin(text: string): boolean {
  return LATIN_RE.test(text);
}

function stripNonPageLatinParens(text: string): string {
  return text.replace(/\s*\(([^()]*)\)/g, (full, inner: string) => {
    const trimmed = inner.trim();
    if (!hasTelugu(trimmed) && hasLatin(trimmed)) {
      if (/^(?:pp?\.?|pages?|ws|tb|wb|qr|te|cg|unit|lesson|ex)\b/i.test(trimmed)) {
        return full;
      }
      return '';
    }
    return full;
  });
}

function extractTrailingMeta(inner: string): {body: string; meta: string} {
  const m = inner.match(/\s*([—–·-]\s*(?:pp?\.?|pages?|పేజీలు)\s*[0-9–—\-, ]+)$/i);
  if (m && m.index !== undefined) {
    return {body: inner.slice(0, m.index).trim(), meta: ` (${m[1].replace(/^[—–·-]\s*/, '').trim()})`};
  }
  return {body: inner.trim(), meta: ''};
}

/**
 * Selects Telugu-preferred, English-preferred, or full bilingual text
 * from AP SCERT strings such as:
 *   "Measurements (కొలతలు)"
 *   "Farmer (రైతు — అన్నదాత)"
 *   "Sameer’s Naming Ceremony Day (సమీర్ చెల్లెలి నామకరణం — pp. 188–191)"
 *   "Measurements · కొలతలు"
 * Falls back safely to the original string whenever only one language is present.
 */
export function pickBilingualText(text: string, mode: ContentLang): string {
  if (!text || mode === 'both') return text;

  const te = hasTelugu(text);
  const en = hasLatin(text);

  // If the string only contains one language (or only numbers/symbols), keep it untouched.
  if (!te || !en) return text;

  if (mode === 'en') {
    // 1. Remove parenthetical blocks that are Telugu-only (or Telugu + page refs -> keep page ref).
    let out = text.replace(/\s*\(([^()]*)\)/g, (full, inner: string) => {
      if (!hasTelugu(inner)) return full;
      const {body, meta} = extractTrailingMeta(inner);
      if (hasTelugu(body) && !hasLatin(body)) {
        return meta;
      }
      // Mixed inside parens, e.g. "(సైనికుడు, వైద్యుడు — pp. 192–195)"
      if (hasTelugu(body) && /(?:^|[,—–·\s])(?:pp\.?|p\.|pages?|ws|tb|wb)\s*\d/i.test(body)) {
        const refMatch = body.match(/(?:pp\.?|p\.|pages?|ws|tb|wb)\s*\d[^)]*$/i);
        return refMatch ? ` (${refMatch[0].trim()})` : meta;
      }
      // Mixed Telugu/English inside parens like "(TB pp. 112–121, పేజీలు)" or "(parts taken/shaded — లవము)"
      const cleanedInner = inner
        .replace(/[\u0C00-\u0C7F]+[\u0C00-\u0C7F\s,.\-—–/·]*/g, ' ')
        .replace(/\s*[—–·-]\s*$/g, '')
        .replace(/^[—–·,\s/-]+|[—–·,\s/-]+$/g, '')
        .replace(/\s{2,}/g, ' ')
        .trim();
      return cleanedInner ? ` (${cleanedInner})` : meta;
    });

    // 2. Handle "English · Telugu" or "English / Telugu" segments.
    if (hasTelugu(out)) {
      const segments = out.split(/\s*[·|]\s*/);
      if (segments.length > 1) {
        const kept = segments.filter((s) => !hasTelugu(s) || hasLatin(s));
        if (kept.length > 0) {
          out = kept
            .map((s) =>
              hasTelugu(s) && hasLatin(s)
                ? s.replace(/[\u0C00-\u0C7F]+[\u0C00-\u0C7F\s,.\-—–/·]*/g, ' ').trim()
                : s.trim(),
            )
            .filter(Boolean)
            .join(' · ');
        }
      }
    }

    // 3. Handle "తెలుగు (English)" where Telugu is outside parens and English is inside.
    if (hasTelugu(out) && hasLatin(out)) {
      const teOuterMatch = out.match(/^([^()]*[\u0C00-\u0C7F][^()]*?)\s*\(([^()]*[A-Za-z][^()]*)\)\s*$/);
      if (teOuterMatch && !hasLatin(teOuterMatch[1]) && !hasTelugu(teOuterMatch[2])) {
        out = teOuterMatch[2].trim();
      }
    }

    // 4. Handle "English — Telugu" or "English / Telugu" when Telugu remains at tail.
    if (hasTelugu(out) && hasLatin(out)) {
      const slashParts = out.split(/\s+\/\s+/);
      if (slashParts.length === 2 && hasTelugu(slashParts[1]) && !hasTelugu(slashParts[0])) {
        out = slashParts[0].trim();
      } else if (slashParts.length === 2 && hasTelugu(slashParts[0]) && !hasTelugu(slashParts[1])) {
        out = slashParts[1].trim();
      }
    }

    out = out
      .replace(/\s*\(\s*\)/g, '')
      .replace(/\s{2,}/g, ' ')
      .replace(/\s+([?.!,;:])/g, '$1')
      .trim();

    return out || text;
  }

  // mode === 'te'
  // 1. Prefer pure-Telugu parenthetical translations when the prefix is English.
  //    Example: "Who vaccinated Sameer’s baby sister? (సమీర్ చెల్లెలికి టీకా వేసింది ఎవరు?)"
  //    -> "సమీర్ చెల్లెలికి టీకా వేసింది ఎవరు?"
  const wholeMatch = text.match(/^([^()]+?)\s*\(([^()]*[\u0C00-\u0C7F][^()]*)\)\s*$/);
  if (wholeMatch) {
    const before = wholeMatch[1].trim();
    const {body, meta} = extractTrailingMeta(wholeMatch[2]);
    if (!hasTelugu(before) && hasTelugu(body)) {
      return `${body}${meta}`.trim() || text;
    }
  }

  // 1b. Handle "తెలుగు (English)" where Telugu is outside parens and English is inside.
  const teOuterMatch = text.match(/^([^()]*[\u0C00-\u0C7F][^()]*?)\s*\(([^()]*[A-Za-z][^()]*)\)\s*$/);
  if (teOuterMatch && !hasLatin(teOuterMatch[1]) && !hasTelugu(teOuterMatch[2])) {
    return teOuterMatch[1].trim() || text;
  }

  // 2. For "English · Telugu" or "English / Telugu", keep Telugu segments (+ preserve numeric tags).
  const dotParts = text.split(/\s*[·|]\s*/);
  if (dotParts.length > 1) {
    const teParts = dotParts.filter((s) => hasTelugu(s));
    if (teParts.length > 0 && teParts.length < dotParts.length) {
      const metaParts = dotParts.filter(
        (s) => !hasTelugu(s) && /^(?:unit|lesson|tb|wb|ws|pp?\.?|pages?|\d)/i.test(s.trim()),
      );
      const combined = [...teParts.map((s) => stripNonPageLatinParens(s).trim()), ...metaParts]
        .filter(Boolean)
        .join(' · ');
      if (combined) return combined;
    }
  }

  const slashParts = text.split(/\s+\/\s+/);
  if (slashParts.length === 2) {
    if (hasTelugu(slashParts[1]) && !hasTelugu(slashParts[0])) return slashParts[1].trim();
    if (hasTelugu(slashParts[0]) && !hasTelugu(slashParts[1])) return slashParts[0].trim();
  }

  // 3. Inline "Word (తెలుగు అర్థం)" pairs (e.g., "Doctor (వైద్యుడు) helped...").
  //    Keep the Telugu phrase where each English word/phrase is immediately followed by Telugu in parens.
  const replacedInline = text.replace(
    /([A-Za-z][A-Za-z0-9’'\- ]{0,40}?)\s*\(([\u0C00-\u0C7F][^()]*)\)/g,
    (_, _enPrefix: string, teBody: string) => {
      const {body, meta} = extractTrailingMeta(teBody);
      return `${body}${meta}`;
    },
  );
  if (replacedInline !== text) {
    const cleaned = replacedInline
      .replace(/\s*\(\s*\)/g, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
    if (hasTelugu(cleaned)) return cleaned;
  }

  // 4. Otherwise keep original (still contains Telugu + English context).
  return text;
}

/**
 * Filters bilingual paragraph/story arrays:
 * - In 'en' mode, drops Telugu-only duplicate paragraphs if English paragraphs exist.
 * - In 'te' mode, keeps Telugu paragraphs if present (otherwise transforms inline).
 */
export function filterBilingualLines(lines: string[], mode: ContentLang): string[] {
  if (mode === 'both' || lines.length === 0) return lines;

  if (mode === 'en') {
    const cleaned = lines
      .filter((l) => {
        const trimmed = l.trim();
        if (/^Telugu\s*:/i.test(trimmed)) return false;
        return hasLatin(trimmed) || !hasTelugu(trimmed);
      })
      .map((l) => pickBilingualText(l, 'en'));
    if (cleaned.length > 0) return cleaned;
    return lines.map((l) => pickBilingualText(l, 'en'));
  }

  // mode === 'te'
  const pureTeOrMixed = lines.filter((l) => hasTelugu(l));
  if (pureTeOrMixed.length > 0 && pureTeOrMixed.length < lines.length) {
    return pureTeOrMixed.map((l) => pickBilingualText(l, 'te'));
  }
  return lines.map((l) => pickBilingualText(l, 'te'));
}

export function effectiveSpeechLang(fallback: AppLang, mode: ContentLang): AppLang {
  if (mode === 'te') return 'te-IN';
  if (mode === 'en') return 'en-IN';
  return fallback;
}

function localizeQuizQuestion(q: QuizQuestion, mode: ContentLang): QuizQuestion {
  return {
    ...q,
    prompt: pickBilingualText(q.prompt, mode),
    options: q.options.map((opt) => pickBilingualText(opt, mode)),
    explanation: q.explanation ? pickBilingualText(q.explanation, mode) : undefined,
  };
}

function localizeActivityBlock(block: ActivityBlock, mode: ContentLang): ActivityBlock {
  switch (block.type) {
    case 'info-cards':
      return {
        ...block,
        title: pickBilingualText(block.title, mode),
        subtitle: block.subtitle ? pickBilingualText(block.subtitle, mode) : undefined,
        cards: block.cards.map((c) => ({
          ...c,
          title: pickBilingualText(c.title, mode),
          subtitle: c.subtitle ? pickBilingualText(c.subtitle, mode) : undefined,
          speak: c.speak ? pickBilingualText(c.speak, mode) : undefined,
        })),
      };
    case 'match':
      return {
        ...block,
        title: pickBilingualText(block.title, mode),
        instruction: pickBilingualText(block.instruction, mode),
        pairs: block.pairs.map((p) => ({
          ...p,
          left: pickBilingualText(p.left, mode),
          right: pickBilingualText(p.right, mode),
          speakText: p.speakText ? pickBilingualText(p.speakText, mode) : undefined,
        })),
      };
    case 'sort':
      return {
        ...block,
        title: pickBilingualText(block.title, mode),
        instruction: pickBilingualText(block.instruction, mode),
        buckets: block.buckets.map((b) => ({
          ...b,
          label: pickBilingualText(b.label, mode),
          hint: b.hint ? pickBilingualText(b.hint, mode) : undefined,
        })),
        items: block.items.map((it) => ({
          ...it,
          label: pickBilingualText(it.label, mode),
        })),
      };
    case 'quiz':
      return {
        ...block,
        title: pickBilingualText(block.title, mode),
        instruction: block.instruction ? pickBilingualText(block.instruction, mode) : undefined,
        questions: block.questions.map((q) => localizeQuizQuestion(q, mode)),
      };
    case 'clock-practice':
      return {
        ...block,
        title: pickBilingualText(block.title, mode),
        instruction: pickBilingualText(block.instruction, mode),
        tasks: block.tasks.map((t) => ({
          ...t,
          prompt: t.prompt ? pickBilingualText(t.prompt, mode) : undefined,
        })),
      };
    default:
      return block;
  }
}

export function localizeUnitLesson(lesson: UnitLesson, mode: ContentLang): UnitLesson {
  if (mode === 'both') return lesson;
  return {
    ...lesson,
    title: pickBilingualText(lesson.title, mode),
    subtitle: pickBilingualText(lesson.subtitle, mode),
    lang: effectiveSpeechLang(lesson.lang, mode),
    steps: lesson.steps.map((s) => ({
      ...s,
      label: pickBilingualText(s.label, mode),
      block: localizeActivityBlock(s.block, mode),
    })),
  };
}

function localizeTextbookCard(card: TextbookCard, mode: ContentLang): TextbookCard {
  switch (card.type) {
    case 'domain-map':
      return {
        ...card,
        title: pickBilingualText(card.title, mode),
        imageCaption: card.imageCaption ? pickBilingualText(card.imageCaption, mode) : undefined,
        rows: card.rows.map((r) => ({
          domain: pickBilingualText(r.domain, mode),
          activity: pickBilingualText(r.activity, mode),
        })),
      };
    case 'listen-story':
      return {
        ...card,
        title: pickBilingualText(card.title, mode),
        prompts: filterBilingualLines(card.prompts, mode),
        story: card.story ? filterBilingualLines(card.story, mode) : undefined,
        questions: card.questions?.map((q) => ({
          ...q,
          prompt: pickBilingualText(q.prompt, mode),
          options: q.options.map((o) => ({...o, label: pickBilingualText(o.label, mode)})),
        })),
      };
    case 'picture-words':
      return {
        ...card,
        title: pickBilingualText(card.title, mode),
        instruction: pickBilingualText(card.instruction, mode),
        items: card.items.map((it) => ({
          ...it,
          word: pickBilingualText(it.word, mode),
        })),
      };
    case 'rhyme':
      return {
        ...card,
        title: pickBilingualText(card.title, mode),
        focusLetters: card.focusLetters.map((f) => pickBilingualText(f, mode)),
        outcomes: filterBilingualLines(card.outcomes, mode),
        lines: filterBilingualLines(card.lines, mode),
        imageCaption: card.imageCaption ? pickBilingualText(card.imageCaption, mode) : undefined,
      };
    case 'tb-check':
      return {
        ...card,
        title: pickBilingualText(card.title, mode),
        subtitle: pickBilingualText(card.subtitle, mode),
        items: card.items.map((item) => {
          if (item.kind === 'mcq') {
            return {
              ...item,
              prompt: pickBilingualText(item.prompt, mode),
              options: item.options.map((o) => ({...o, label: pickBilingualText(o.label, mode)})),
            };
          }
          if (item.kind === 'reveal-answer') {
            return {
              ...item,
              prompt: pickBilingualText(item.prompt, mode),
              answer: pickBilingualText(item.answer, mode),
            };
          }
          return item;
        }),
      };
    default:
      return card;
  }
}

function mergeInlineBoth(orig: string, te?: string): string {
  if (!te) return orig;
  if (hasTelugu(orig)) return orig;
  const optMatch = orig.match(/^([A-Da-d0-9]+\)\s*)(.+)$/);
  if (optMatch) {
    const prefix = optMatch[1];
    const cleanTe = te.startsWith(prefix) ? te.slice(prefix.length).trim() : te;
    return `${orig} (${cleanTe})`;
  }
  return `${orig} (${te})`;
}

function mergeBlockBoth(orig: string, te?: string): string {
  if (!te) return orig;
  if (hasTelugu(orig)) return orig;
  return `${orig}\n${te}`;
}

function localizeTextbookCardWithTe(
  card: TextbookCard,
  mode: ContentLang,
  te?: TbStepTe,
): TextbookCard {
  if (mode === 'te' && te) {
    switch (card.type) {
      case 'domain-map':
        return {
          ...card,
          title: te.title ?? pickBilingualText(card.title, 'te'),
          imageCaption: te.imageCaption ?? (card.imageCaption ? pickBilingualText(card.imageCaption, 'te') : undefined),
          rows: te.rows && te.rows.length === card.rows.length
            ? te.rows
            : card.rows.map((r) => ({
                domain: pickBilingualText(r.domain, 'te'),
                activity: pickBilingualText(r.activity, 'te'),
              })),
        };
      case 'listen-story':
        return {
          ...card,
          title: te.title ?? pickBilingualText(card.title, 'te'),
          prompts: te.prompts ?? filterBilingualLines(card.prompts, 'te'),
          story: te.story ?? (card.story ? filterBilingualLines(card.story, 'te') : undefined),
          questions: card.questions?.map((q) => {
            const qt = te.questions?.[q.id];
            return {
              ...q,
              prompt: qt?.prompt ?? pickBilingualText(q.prompt, 'te'),
              options: q.options.map((o, i) => ({
                ...o,
                label: qt?.options?.[i] ?? pickBilingualText(o.label, 'te'),
              })),
            };
          }),
        };
      case 'picture-words':
        return {
          ...card,
          title: te.title ?? pickBilingualText(card.title, 'te'),
          instruction: te.instruction ?? pickBilingualText(card.instruction, 'te'),
          items: card.items.map((it, i) => ({
            ...it,
            word: te.itemWords?.[i] ?? pickBilingualText(it.word, 'te'),
          })),
        };
      case 'rhyme':
        return {
          ...card,
          title: te.title ?? pickBilingualText(card.title, 'te'),
          focusLetters: te.focusLetters ?? card.focusLetters,
          outcomes: te.outcomes ?? filterBilingualLines(card.outcomes, 'te'),
          lines: te.lines ?? filterBilingualLines(card.lines, 'te'),
          imageCaption: te.imageCaption ?? (card.imageCaption ? pickBilingualText(card.imageCaption, 'te') : undefined),
        };
      case 'tb-check':
        return {
          ...card,
          title: te.title ?? pickBilingualText(card.title, 'te'),
          subtitle: te.subtitle ?? pickBilingualText(card.subtitle, 'te'),
          items: card.items.map((item) => {
            const it = te.items?.[item.id];
            if (item.kind === 'mcq') {
              return {
                ...item,
                prompt: it?.prompt ?? pickBilingualText(item.prompt, 'te'),
                options: item.options.map((o, i) => ({
                  ...o,
                  label: it?.options?.[i] ?? pickBilingualText(o.label, 'te'),
                })),
              };
            }
            if (item.kind === 'reveal-answer') {
              return {
                ...item,
                prompt: it?.prompt ?? pickBilingualText(item.prompt, 'te'),
                answer: it?.answer ?? pickBilingualText(item.answer, 'te'),
              };
            }
            return item;
          }),
        };
      default:
        return card;
    }
  }

  if (mode === 'both' && te) {
    switch (card.type) {
      case 'domain-map':
        return {
          ...card,
          title: mergeInlineBoth(card.title, te.title),
          imageCaption: card.imageCaption ? mergeInlineBoth(card.imageCaption, te.imageCaption) : undefined,
          rows: card.rows.map((r, i) => {
            const tr = te.rows?.[i];
            if (!tr) return r;
            return {
              domain: mergeInlineBoth(r.domain, tr.domain),
              activity: mergeBlockBoth(r.activity, tr.activity),
            };
          }),
        };
      case 'listen-story':
        return {
          ...card,
          title: mergeInlineBoth(card.title, te.title),
          prompts: card.prompts.map((p, i) => mergeBlockBoth(p, te.prompts?.[i])),
          story: card.story
            ? card.story.some((l) => hasTelugu(l))
              ? card.story
              : [...card.story, ...(te.story ?? [])]
            : undefined,
          questions: card.questions?.map((q) => {
            const qt = te.questions?.[q.id];
            if (!qt) return q;
            return {
              ...q,
              prompt: mergeBlockBoth(q.prompt, qt.prompt),
              options: q.options.map((o, i) => ({
                ...o,
                label: mergeInlineBoth(o.label, qt.options?.[i]),
              })),
            };
          }),
        };
      case 'picture-words':
        return {
          ...card,
          title: mergeInlineBoth(card.title, te.title),
          instruction: mergeBlockBoth(card.instruction, te.instruction),
          items: card.items.map((it, i) => ({
            ...it,
            word: mergeBlockBoth(it.word, te.itemWords?.[i]),
          })),
        };
      case 'rhyme':
        return {
          ...card,
          title: mergeInlineBoth(card.title, te.title),
          outcomes: card.outcomes.map((o, i) => mergeBlockBoth(o, te.outcomes?.[i])),
          lines: card.lines.map((l, i) => mergeBlockBoth(l, te.lines?.[i])),
          imageCaption: card.imageCaption ? mergeInlineBoth(card.imageCaption, te.imageCaption) : undefined,
        };
      case 'tb-check':
        return {
          ...card,
          title: mergeInlineBoth(card.title, te.title),
          subtitle: mergeBlockBoth(card.subtitle, te.subtitle),
          items: card.items.map((item) => {
            const it = te.items?.[item.id];
            if (!it) return item;
            if (item.kind === 'mcq') {
              return {
                ...item,
                prompt: mergeBlockBoth(item.prompt, it.prompt),
                options: item.options.map((o, i) => ({
                  ...o,
                  label: mergeInlineBoth(o.label, it.options?.[i]),
                })),
              };
            }
            if (item.kind === 'reveal-answer') {
              return {
                ...item,
                prompt: mergeBlockBoth(item.prompt, it.prompt),
                answer: mergeBlockBoth(item.answer, it.answer),
              };
            }
            return item;
          }),
        };
      default:
        return card;
    }
  }

  return localizeTextbookCard(card, mode);
}

export function localizeTextbookLesson(lesson: TextbookLesson, mode: ContentLang): TextbookLesson {
  const te = TB_TE_MAP[lesson.id];

  if (mode === 'both' && !te) return lesson;

  if (mode === 'te' && te) {
    return {
      ...lesson,
      number: te.number ?? pickBilingualText(lesson.number, 'te'),
      title: te.title,
      subtitle: te.subtitle,
      pages: te.pages ?? pickBilingualText(lesson.pages, 'te'),
      focusBadge: te.focusBadge ?? pickBilingualText(lesson.focusBadge, 'te'),
      lang: 'te-IN',
      steps: lesson.steps.map((s) => {
        const st = te.steps[s.id];
        return {
          ...s,
          label: st?.label ?? pickBilingualText(s.label, 'te'),
          card: localizeTextbookCardWithTe(s.card, 'te', st),
        };
      }),
    };
  }

  if (mode === 'both' && te) {
    return {
      ...lesson,
      title: mergeInlineBoth(lesson.title, te.title),
      steps: lesson.steps.map((s) => {
        const st = te.steps[s.id];
        return {
          ...s,
          label: st?.label && !hasTelugu(s.label) ? `${s.label} · ${st.label}` : s.label,
          card: localizeTextbookCardWithTe(s.card, 'both', st),
        };
      }),
    };
  }

  return {
    ...lesson,
    title: pickBilingualText(lesson.title, mode),
    subtitle: pickBilingualText(lesson.subtitle, mode),
    lang: effectiveSpeechLang(lesson.lang, mode),
    steps: lesson.steps.map((s) => ({
      ...s,
      label: pickBilingualText(s.label, mode),
      card: localizeTextbookCard(s.card, mode),
    })),
  };
}
