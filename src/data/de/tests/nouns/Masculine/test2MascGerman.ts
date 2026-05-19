import type { Test } from '../../../../../types';
import { masculineLemmas } from '../../../lemmas/1MascNouns400';

const chunkSize = 10;
const pages = [];

for (let i = 0; i < masculineLemmas.length; i += chunkSize) {
  const chunk = masculineLemmas.slice(i, i + chunkSize);
  pages.push({
    id: `german-p${i / chunkSize + 1}`,
    questions: chunk.map((entry, idx) => ({
      id: `german-${i + idx}`,
      type: 'fill-blank' as const,
      prompt: `**Write the German word**\n${entry.english}\n___`,
      correctAnswer: entry.lemma, 
      language: 'de' as const,
      english: entry.english,
    })),
  });
}

export const testMascGerman: Test = {
  id: 'test-masc-german',
  title: 'Masculine Nouns – German Writing',
  lessonId: 'masculine-nouns',
  description: 'Write the correct German word (including the article) for each English word.',
  pages,
};