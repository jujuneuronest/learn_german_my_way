import type { Test } from '../../../../types';
import { verbLemmas } from '../../lemmas/6Verbs400';

const chunkSize = 5;
const pages = [];

for (let i = 0; i < verbLemmas.length; i += chunkSize) {
  const chunk = verbLemmas.slice(i, i + chunkSize);
  pages.push({
    id: `verbpron-p${i / chunkSize + 1}`,
    questions: chunk.map((entry, idx) => ({
      id: `verbpron-${i + idx}`,
      type: 'pronunciation' as const,
      prompt: `${entry.lemma}\n${entry.english}`,
      correctAnswer: entry.lemma,
      audioPrompt: entry.lemma,
      english: entry.english,
    })),
  });
}

export const testVerbPronounce: Test = {
  id: 'test-verb-pronounce',
  title: 'Verbs – Pronunciation',
  lessonId: 'verbs',
  description: 'Listen to the pronunciation (press 🔊), then speak and get scored.',
  pages,
};