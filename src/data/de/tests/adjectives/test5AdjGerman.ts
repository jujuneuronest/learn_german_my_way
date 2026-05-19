import type { Test } from '../../../../types';
import { adjectiveLemmas } from '../../lemmas/4Adjectives400';

const chunkSize = 10;
const pages = [];

for (let i = 0; i < adjectiveLemmas.length; i += chunkSize) {
  const chunk = adjectiveLemmas.slice(i, i + chunkSize);
  pages.push({
    id: `adjgerman-p${i / chunkSize + 1}`,
    questions: chunk.map((entry, idx) => ({
      id: `adjgerman-${i + idx}`,
      type: 'fill-blank' as const,
      prompt: `**Write the German adjective**\n${entry.english}\n___`,
      correctAnswer: entry.lemma,
      language: 'de' as const,
      english: entry.english,
    })),
  });
}

export const testAdjGerman: Test = {
  id: 'test-adj-german',
  title: 'Adjectives – German Writing',
  lessonId: 'adjectives',
  description: 'Write the correct German adjective for each English word.',
  pages,
};