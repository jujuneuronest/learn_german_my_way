import type { Test } from '../../../../types';
import { adverbLemmas } from '../../lemmas/5Adverbs400';

const chunkSize = 10;
const pages = [];

for (let i = 0; i < adverbLemmas.length; i += chunkSize) {
  const chunk = adverbLemmas.slice(i, i + chunkSize);
  pages.push({
    id: `advgerman-p${i / chunkSize + 1}`,
    questions: chunk.map((entry, idx) => ({
      id: `advgerman-${i + idx}`,
      type: 'fill-blank' as const,
      prompt: `**Write the German adverb**\n${entry.english}\n___`,
      correctAnswer: entry.lemma,
      language: 'de' as const,
      english: entry.english,
    })),
  });
}

export const testAdvGerman: Test = {
  id: 'test-adv-german',
  title: 'Adverbs – German Writing',
  lessonId: 'adverbs',
  description: 'Write the correct German adverb for each English meaning.',
  pages,
};