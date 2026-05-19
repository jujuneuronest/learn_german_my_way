import type { Test } from '../../../types';
import { everydayWords } from '../../wordbank-everyday';

const chunkSize = 10;
const pages = [];

for (let i = 0; i < everydayWords.length; i += chunkSize) {
  const chunk = everydayWords.slice(i, i + chunkSize);
  pages.push({
    id: `everydayger-p${i / chunkSize + 1}`,
    questions: chunk.map((entry, idx) => ({
      id: `everydayger-${i + idx}`,
      type: 'fill-blank' as const,
      prompt: `**Write the German word**\n${entry.english}\n___`,
      correctAnswer: entry.german,
      language: 'de' as const,
      english: entry.english,
    })),
  });
}

export const testEverydayGerman: Test = {
  id: 'test-everyday-german',
  title: 'Everyday Vocabulary – German Writing',
  lessonId: 'everyday',
  description: 'Write the correct German word for each English term.',
  pages,
};