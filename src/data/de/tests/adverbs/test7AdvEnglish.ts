import type { Test } from '../../../../types';
import { adverbLemmas } from '../../lemmas/5Adverbs400';

const chunkSize = 10;
const pages = [];

for (let i = 0; i < adverbLemmas.length; i += chunkSize) {
  const chunk = adverbLemmas.slice(i, i + chunkSize);
  pages.push({
    id: `advenglish-p${i / chunkSize + 1}`,
    questions: chunk.map((entry, idx) => ({
      id: `advenglish-${i + idx}`,
      type: 'fill-blank' as const,
      prompt: `**Write the English translation**\n${entry.lemma}\n___`,
      correctAnswer: entry.english,
      language: 'en' as const,
      english: entry.english,
    })),
  });
}

export const testAdvEnglish: Test = {
  id: 'test-adv-english',
  title: 'Adverbs – English Translation',
  lessonId: 'adverbs',
  description: 'Type the English meaning of each German adverb.',
  pages,
};