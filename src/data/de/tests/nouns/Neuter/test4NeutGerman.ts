import type { Test } from '../../../../../types';
import { neuterLemmas } from '../../../lemmas/3NeuNouns400';

const chunkSize = 10;
const pages = [];

for (let i = 0; i < neuterLemmas.length; i += chunkSize) {
  const chunk = neuterLemmas.slice(i, i + chunkSize);
  pages.push({
    id: `neutgerman-p${i / chunkSize + 1}`,
    questions: chunk.map((entry, idx) => ({
      id: `neutgerman-${i + idx}`,
      type: 'fill-blank' as const,
      prompt: `**Write the German word**\n${entry.english}\n___`,
      correctAnswer: entry.lemma,
      language: 'de' as const,
      english: entry.english,
    })),
  });
}

export const testNeutGerman: Test = {
  id: 'test-neut-german',
  title: 'Neuter Nouns – German Writing',
  lessonId: 'neuter-nouns',
  description: 'Write the correct German word (including the article) for each English word.',
  pages,
};