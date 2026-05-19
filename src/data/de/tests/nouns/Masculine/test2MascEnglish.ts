import type { Test } from '../../../../../types';
import { masculineLemmas } from '../../../lemmas/1MascNouns400';

const chunkSize = 10;
const pages = [];

for (let i = 0; i < masculineLemmas.length; i += chunkSize) {
  const chunk = masculineLemmas.slice(i, i + chunkSize);
  pages.push({
    id: `english-p${i / chunkSize + 1}`,
    questions: chunk.map((entry, idx) => ({
      id: `english-${i + idx}`,
      type: 'fill-blank' as const,
      prompt: `**Write the English translation**\n${entry.lemma}\n___`,
      correctAnswer: entry.english,
      language: 'en' as const,
      english: entry.english,
    })),
  });
}

export const testMascEnglish: Test = {
  id: 'test-masc-english',
  title: 'Masculine Nouns – English Translation',
  lessonId: 'masculine-nouns',
  description: 'Type the English meaning of each German masculine noun.',
  pages,
};