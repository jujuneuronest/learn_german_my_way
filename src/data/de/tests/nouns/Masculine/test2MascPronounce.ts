import type { Test } from '../../../../../types';
import { masculineLemmas } from '../../../lemmas/1MascNouns400';

const chunkSize = 5; // smaller chunks because pronunciation takes longer
const pages = [];

for (let i = 0; i < masculineLemmas.length; i += chunkSize) {
  const chunk = masculineLemmas.slice(i, i + chunkSize);
  pages.push({
    id: `pronounce-p${i / chunkSize + 1}`,
    questions: chunk.map((entry, idx) => ({
      id: `pronounce-${i + idx}`,
      type: 'pronunciation' as const,
      prompt: `${entry.lemma}\n${entry.english}`,
      correctAnswer: entry.lemma,
      audioPrompt: entry.lemma,
      english: entry.english,
    })),
  });
}

export const testMascPronounce: Test = {
  id: 'test-masc-pronounce',
  title: 'Masculine Nouns – Pronunciation',
  lessonId: 'masculine-nouns',
  description: 'Listen to the pronunciation (press 🔊), then speak and get scored.',
  pages,
};