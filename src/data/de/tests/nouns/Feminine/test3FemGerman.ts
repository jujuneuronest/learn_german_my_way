import type { Test } from '../../../../../types';
import { feminineLemmas } from '../../../lemmas/2FemNouns400';

const chunkSize = 10;
const pages = [];

for (let i = 0; i < feminineLemmas.length; i += chunkSize) {
  const chunk = feminineLemmas.slice(i, i + chunkSize);
  pages.push({
    id: `femgerman-p${i / chunkSize + 1}`,
    questions: chunk.map((entry, idx) => ({
      id: `femgerman-${i + idx}`,
      type: 'fill-blank' as const,
      prompt: `**Write the German word**\n${entry.english}\n___`,
      correctAnswer: entry.lemma,
      language: 'de' as const,
      english: entry.english,
    })),
  });
}

export const testFemGerman: Test = {
  id: 'test-fem-german',
  title: 'Feminine Nouns – German Writing',
  lessonId: 'feminine-nouns',
  description: 'Write the correct German word (including the article) for each English word.',
  pages,
};