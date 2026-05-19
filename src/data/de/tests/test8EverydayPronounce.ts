import type { Test } from '../../../types';
import { everydayWords } from '../../wordbank-everyday';

const chunkSize = 5;
const pages = [];

for (let i = 0; i < everydayWords.length; i += chunkSize) {
  const chunk = everydayWords.slice(i, i + chunkSize);
  pages.push({
    id: `everydaypron-p${i / chunkSize + 1}`,
    questions: chunk.map((entry, idx) => ({
      id: `everydaypron-${i + idx}`,
      type: 'pronunciation' as const,
      prompt: `${entry.german} - ${entry.english}`,
      correctAnswer: entry.german,
      audioPrompt: entry.german,
      english: entry.english,
    })),
  });
}

export const testEverydayPronounce: Test = {
  id: 'test-everyday-pronounce',
  title: 'Everyday Vocabulary – Pronunciation',
  lessonId: 'everyday',
  description: 'Listen to the pronunciation (press 🔊), then speak and get scored.',
  pages,
};