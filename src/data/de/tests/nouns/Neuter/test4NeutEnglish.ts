import type { Test } from '../../../../../types';
import { neuterLemmas } from '../../../lemmas/3NeuNouns400';

const chunkSize = 10;
const pages = [];

for (let i = 0; i < neuterLemmas.length; i += chunkSize) {
  const chunk = neuterLemmas.slice(i, i + chunkSize);
  pages.push({
    id: `neutenglish-p${i / chunkSize + 1}`,
    questions: chunk.map((entry, idx) => ({
      id: `neutenglish-${i + idx}`,
      type: 'fill-blank' as const,
      prompt: `**Write the English translation**\n${entry.lemma}\n___`,
      correctAnswer: entry.english,
      language: 'en' as const,
      english: entry.english,
    })),
  });
}

export const testNeutEnglish: Test = {
  id: 'test-neut-english',
  title: 'Neuter Nouns – English Translation',
  lessonId: 'neuter-nouns',
  description: 'Type the English meaning of each German neuter noun.',
  pages,
};