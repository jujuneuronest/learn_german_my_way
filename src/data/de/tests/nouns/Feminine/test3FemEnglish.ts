import type { Test } from '../../../../../types';
import { feminineLemmas } from '../../../lemmas/2FemNouns400';

const chunkSize = 10;
const pages = [];

for (let i = 0; i < feminineLemmas.length; i += chunkSize) {
  const chunk = feminineLemmas.slice(i, i + chunkSize);
  pages.push({
    id: `femenglish-p${i / chunkSize + 1}`,
    questions: chunk.map((entry, idx) => ({
      id: `femenglish-${i + idx}`,
      type: 'fill-blank' as const,
      prompt: `**Write the English translation**\n${entry.lemma}\n___`,
      correctAnswer: entry.english,
      language: 'en' as const,
      english: entry.english,
    })),
  });
}

export const testFemEnglish: Test = {
  id: 'test-fem-english',
  title: 'Feminine Nouns – English Translation',
  lessonId: 'feminine-nouns',
  description: 'Type the English meaning of each German feminine noun.',
  pages,
};