/**
 * Telugu translation overlay types for Maths & EVS TextbookLesson data.
 * Allows switching 100% of Textbook content between:
 *   - 'te': pure Telugu (with math symbols, numbers, units & formula digits intact)
 *   - 'en': clean English (stripping Telugu parentheticals / duplicate lines)
 *   - 'both': full bilingual English + Telugu
 */

export interface TbDomainRowTe {
  domain: string;
  activity: string;
}

export interface TbItemTe {
  prompt?: string;
  answer?: string;
  options?: string[];
}

export interface TbQuestionTe {
  prompt: string;
  options: string[];
}

export interface TbStepTe {
  label: string;
  title?: string;
  subtitle?: string;
  focusLetters?: string[];
  outcomes?: string[];
  lines?: string[];
  imageCaption?: string;
  prompts?: string[];
  story?: string[];
  instruction?: string;
  rows?: TbDomainRowTe[];
  items?: Record<string, TbItemTe>;
  itemWords?: string[];
  questions?: Record<string, TbQuestionTe>;
}

export interface TbLessonTe {
  title: string;
  subtitle: string;
  number?: string;
  pages?: string;
  focusBadge?: string;
  steps: Record<string, TbStepTe>;
}
