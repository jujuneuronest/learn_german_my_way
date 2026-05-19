import type { Test } from '../../../../types';
import { adverbLemmas } from '../../lemmas/5Adverbs400';

const chunkSize = 5;
const pages = [];

for (let i = 0; i < adverbLemmas.length; i += chunkSize) {
  const chunk = adverbLemmas.slice(i, i + chunkSize);
  pages.push({
    id: `advpron-p${i / chunkSize + 1}`,
    questions: chunk.map((entry, idx) => ({
      id: `advpron-${i + idx}`,
      type: 'pronunciation' as const,
      prompt: `${entry.lemma}\n${entry.english}`,
      correctAnswer: entry.lemma,
      audioPrompt: entry.lemma,
      english: entry.english,
    })),
  });
}

export const testAdvPronounce: Test = {
  id: 'test-adv-pronounce',
  title: 'Adverbs – Pronunciation',
  lessonId: 'adverbs',
  description: 'Listen to the pronunciation (press 🔊), then speak and get scored.',
  pages,
};