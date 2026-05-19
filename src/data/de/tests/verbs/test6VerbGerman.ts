import type { Test } from '../../../../types';
import { verbLemmas } from '../../lemmas/6Verbs400';

const chunkSize = 10;
const pages = [];

for (let i = 0; i < verbLemmas.length; i += chunkSize) {
  const chunk = verbLemmas.slice(i, i + chunkSize);
  pages.push({
    id: `verbgerman-p${i / chunkSize + 1}`,
    questions: chunk.map((entry, idx) => ({
      id: `verbgerman-${i + idx}`,
      type: 'fill-blank' as const,
      prompt: `**Write the German verb**\n${entry.english}\n___`,
      correctAnswer: entry.lemma,
      language: 'de' as const,
      english: entry.english,
    })),
  });
}

export const testVerbGerman: Test = {
  id: 'test-verb-german',
  title: 'Verbs – German Writing',
  lessonId: 'verbs',
  description: 'Write the correct German verb (infinitive form) for each English meaning.',
  pages,
};