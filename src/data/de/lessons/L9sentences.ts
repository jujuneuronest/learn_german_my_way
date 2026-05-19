import type { Lesson } from '../../../types';

export const lessonSentences: Lesson = {
  id: 'sentences',
  title: 'German Sentences',
  description: 'Learn to build German sentences using the correct cases, verbs, and vocabulary.',
  explanationPages: [
    {
      id: 'intro',
      title: 'Sentence Building',
      content:
        'In this lesson you will practise **building entire sentences** in German.\n' +
        'You will see the English meaning and need to provide the correct German words or whole sentences.\n\n' +
        '**Vocabulary:** The sentences in this category cover basic introductions. You will learn nouns, verbs, adjectives, and prepositions.\n' +
        'Each correctly completed sentence adds its new words to your vocabulary list.',
    },
    {
      id: 'howto',
      title: 'How the Test Works',
      content:
        'Some sentences have **missing words** – you fill in just those blanks.\n' +
        'Others ask you to **write the entire sentence** from scratch.\n\n' +
        'All sentences are shown with their English translation so you always know what to say.\n' +
        'If you answer correctly, any new vocabulary words (not already in your list) are added automatically.',
    },
  ],
  testIds: ['test-sentence-intro'],
};