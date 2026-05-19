import type { Test } from '../../../../types';
import { verbLemmas } from '../../lemmas/6Verbs400';

const chunkSize = 10;
const pages = [];

for (let i = 0; i < verbLemmas.length; i += chunkSize) {
  const chunk = verbLemmas.slice(i, i + chunkSize);
  pages.push({
    id: `verbenglish-p${i / chunkSize + 1}`,
    questions: chunk.map((entry, idx) => ({
      id: `verbenglish-${i + idx}`,
      type: 'fill-blank' as const,
      prompt: `**Write the English translation**\n${entry.lemma}\n___`,
      correctAnswer: entry.english,
      language: 'en' as const,
      english: entry.english,
    })),
  });
}

export const testVerbEnglish: Test = {
  id: 'test-verb-english',
  title: 'Verbs – English Translation',
  lessonId: 'verbs',
  description: 'Type the English meaning of each German verb.',
  pages,
};