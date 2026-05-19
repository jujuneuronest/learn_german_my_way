import type { Test } from '../../../types';
import { everydayWords } from '../../wordbank-everyday';

const chunkSize = 10;
const pages = [];

for (let i = 0; i < everydayWords.length; i += chunkSize) {
  const chunk = everydayWords.slice(i, i + chunkSize);
  pages.push({
    id: `everydayeng-p${i / chunkSize + 1}`,
    questions: chunk.map((entry, idx) => ({
      id: `everydayeng-${i + idx}`,
      type: 'fill-blank' as const,
      prompt: `**Write the English translation**\n${entry.german}\n___`,
      correctAnswer: entry.english,
      language: 'en' as const,
      english: entry.english,
    })),
  });
}

export const testEverydayEnglish: Test = {
  id: 'test-everyday-english',
  title: 'Everyday Vocabulary – English Translation',
  lessonId: 'everyday',
  description: 'Type the English meaning of each German word.',
  pages,
};