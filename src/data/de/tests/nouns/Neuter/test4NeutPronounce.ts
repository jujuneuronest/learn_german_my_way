import type { Test } from '../../../../../types';
import { neuterLemmas } from '../../../lemmas/3NeuNouns400';

const chunkSize = 5;
const pages = [];

for (let i = 0; i < neuterLemmas.length; i += chunkSize) {
  const chunk = neuterLemmas.slice(i, i + chunkSize);
  pages.push({
    id: `neutpron-p${i / chunkSize + 1}`,
    questions: chunk.map((entry, idx) => ({
      id: `neutpron-${i + idx}`,
      type: 'pronunciation' as const,
      prompt: `${entry.lemma}\n${entry.english}`,
      correctAnswer: entry.lemma,
      audioPrompt: entry.lemma,
      english: entry.english,
    })),
  });
}

export const testNeutPronounce: Test = {
  id: 'test-neut-pronounce',
  title: 'Neuter Nouns – Pronunciation',
  lessonId: 'neuter-nouns',
  description: 'Listen to the pronunciation (press 🔊), then speak and get scored.',
  pages,
};