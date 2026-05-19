import type { Test } from '../../../../types';
import { adjectiveLemmas } from '../../lemmas/4Adjectives400';

const chunkSize = 10;
const pages = [];

for (let i = 0; i < adjectiveLemmas.length; i += chunkSize) {
  const chunk = adjectiveLemmas.slice(i, i + chunkSize);
  pages.push({
    id: `adjenglish-p${i / chunkSize + 1}`,
    questions: chunk.map((entry, idx) => ({
      id: `adjenglish-${i + idx}`,
      type: 'fill-blank' as const,
      prompt: `**Write the English translation**\n${entry.lemma}\n___`,
      correctAnswer: entry.english,
      language: 'en' as const,
      english: entry.english,
    })),
  });
}

export const testAdjEnglish: Test = {
  id: 'test-adj-english',
  title: 'Adjectives – English Translation',
  lessonId: 'adjectives',
  description: 'Type the English meaning of each German adjective.',
  pages,
};