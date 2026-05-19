import type { Lesson } from '../../../types';

export const lessonFeminineNouns: Lesson = {
  id: 'feminine-nouns',
  title: 'Feminine Nouns',
  description: 'Learn to recognise feminine nouns by their meaning groups, typical word endings, and the exceptions.',
  explanationPages: [
    {
      id: 'intro',
      title: 'Why Feminine Nouns Matter',
      content:
        'Almost half of all German nouns are feminine. Knowing the patterns helps you use the correct article **die** (nominative/accusative) and **der** (dative/genitive) effortlessly.\n\n' +
        'Feminine nouns are often easy to spot: many have distinctive endings, and whole topic groups are feminine.',
    },
    {
      id: 'groups',
      title: 'Semantic Groups',
      content:
        'Certain meaning categories are overwhelmingly feminine:\n\n' +
        '**Female people & animals:** die Mutter, die Frau, die Kuh\n' +
        '**Many fruits & flowers:** die Banane, die Rose, die Lilie\n' +
        '**Numbers used as nouns:** die Eins, die Zwei\n' +
        '**Ships & aircraft:** die Titanic, die Boeing\n' +
        '**Trees (many):** die Eiche, die Tanne, die Birke (but: der Ahorn)',
    },
    {
      id: 'endings',
      title: 'Typical Feminine Endings',
      content:
        'These suffixes are almost always feminine:\n\n' +
        '**‑ung:** die Zeitung, die Wohnung, die Übung\n' +
        '**‑heit / ‑keit:** die Schönheit, die Möglichkeit\n' +
        '**‑tion / ‑sion:** die Nation, die Explosion\n' +
        '**‑schaft:** die Freundschaft, die Wissenschaft\n' +
        '**‑ei / ‑ie:** die Bäckerei, die Theorie\n' +
        '**‑ik:** die Musik, die Politik\n' +
        '**‑tät:** die Universität, die Qualität\n' +
        '**‑ur:** die Natur, die Glasur\n\n' +
        'Many short, everyday feminine nouns end in **‑e**: die Lampe, die Tasse, die Katze.',
    },
    {
      id: 'exceptions',
      title: 'Watch Out – Fake Feminine Nouns',
      content:
        'Not every noun ending in **‑e** is feminine!\n' +
        'Masculine exceptions: der Junge, der Name, der Wille\n' +
        'Neuter exceptions: das Auge, das Ende, das Interesse\n\n' +
        'Some feminine nouns have no obvious marker and must be memorised: die Hand, die Wand, die Tür, die Macht.',
    },
  ],
  testIds: ['test-fem-german', 'test-fem-english', 'test-fem-pronounce'],
};