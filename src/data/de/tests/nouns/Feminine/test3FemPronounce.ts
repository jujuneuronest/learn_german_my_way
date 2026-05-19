import type { Test } from '../../../../../types';
import { feminineLemmas } from '../../../lemmas/2FemNouns400';

const chunkSize = 5;
const pages = [];

for (let i = 0; i < feminineLemmas.length; i += chunkSize) {
  const chunk = feminineLemmas.slice(i, i + chunkSize);
  pages.push({
    id: `fempron-p${i / chunkSize + 1}`,
    questions: chunk.map((entry, idx) => ({
      id: `fempron-${i + idx}`,
      type: 'pronunciation' as const,
      prompt: `${entry.lemma}\n${entry.english}`,
      correctAnswer: entry.lemma,
      audioPrompt: entry.lemma,
      english: entry.english,
    })),
  });
}

export const testFemPronounce: Test = {
  id: 'test-fem-pronounce',
  title: 'Feminine Nouns – Pronunciation',
  lessonId: 'feminine-nouns',
  description: 'Listen to the pronunciation (press 🔊), then speak and get scored.',
  pages,
};