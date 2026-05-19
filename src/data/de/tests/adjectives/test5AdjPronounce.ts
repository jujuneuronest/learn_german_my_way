import type { Test } from '../../../../types';
import { adjectiveLemmas } from '../../lemmas/4Adjectives400';

const chunkSize = 5;
const pages = [];

for (let i = 0; i < adjectiveLemmas.length; i += chunkSize) {
  const chunk = adjectiveLemmas.slice(i, i + chunkSize);
  pages.push({
    id: `adjpron-p${i / chunkSize + 1}`,
    questions: chunk.map((entry, idx) => ({
      id: `adjpron-${i + idx}`,
      type: 'pronunciation' as const,
      prompt: `${entry.lemma} - ${entry.english}`,
      correctAnswer: entry.lemma,
      audioPrompt: entry.lemma,
      english: entry.english,
    })),
  });
}

export const testAdjPronounce: Test = {
  id: 'test-adj-pronounce',
  title: 'Adjectives – Pronunciation',
  lessonId: 'adjectives',
  description: 'Listen to the pronunciation (press 🔊), then speak and get scored.',
  pages,
};