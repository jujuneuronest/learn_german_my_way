import type { Lesson } from '../../../types';

export const lessonMasculineNouns: Lesson = {
  id: 'masculine-nouns',
  title: 'Masculine Nouns',
  description: 'Learn how to recognise masculine nouns by their groups, typical endings, and the N‑Deklination.',
  explanationPages: [
    {
      id: 'intro',
      title: 'Why Masculine Nouns Matter',
      content:
        'Over 50% of German nouns are masculine. Knowing them helps you always use the correct article **der** (nominative) and **den** (accusative).\n\n' +
        'Many masculine nouns follow clear patterns – you can often guess the gender just by looking at the word!',
    },
    {
      id: 'groups',
      title: 'Semantic Groups',
      content:
        'Nouns belonging to certain meaning groups are almost always masculine:\n\n' +
        '**Days, months, seasons:** der Montag, der Januar, der Sommer\n' +
        '**Directions:** der Norden, der Osten\n' +
        '**Weather phenomena:** der Regen, der Wind, der Schnee\n' +
        '**Alcoholic drinks:** der Wein, der Sekt, der Whisky (except: das Bier!)\n' +
        '**Fruits & vegetables:** der Apfel, der Spinat (but: die Banane)\n' +
        '**Animals (male):** der Hund, der Hahn, der Stier\n' +
        '**Rivers outside Germany:** der Nil, der Amazonas',
    },
    {
      id: 'endings',
      title: 'Typical Masculine Endings',
      content:
        'These suffixes almost always mark a masculine noun:\n\n' +
        '**‑ling:** der Lehrling, der Schmetterling\n' +
        '**‑ismus:** der Kapitalismus, der Tourismus\n' +
        '**‑ant:** der Musikant, der Praktikant\n' +
        '**‑ent:** der Student, der Patient\n' +
        '**‑er:** der Lehrer, der Computer (but many ‑er nouns can also be neuter, e.g. das Messer)',
    },
    {
      id: 'ndeclension',
      title: 'N‑Deklination (Weak Masculine Nouns)',
      content:
        'A small group of masculine nouns adds **‑en** or **‑n** in all cases except the nominative singular.\n\n' +
        'Examples:\n' +
        'der Junge → den Jungen, dem Jungen, des Jungen\n' +
        'der Herr → den Herrn, dem Herrn, des Herrn\n\n' +
        'These nouns often refer to people or animals: der Mensch, der Held, der Bär, der Nachbar.',
    },
    {
      id: 'exceptions',
      title: 'Watch Out – Not All Nouns Follow the Rules',
      content:
        'Some nouns are masculine despite ending in **‑e** (usually feminine):\n' +
        'der Käse, der Name, der Gedanke\n\n' +
        'Others look like they could be neuter but are masculine:\n' +
        'der Tisch, der Stuhl, der Berg\n\n' +
        'Always learn the article together with the noun!',
    },
  ],
  testIds: ['test-masc-german', 'test-masc-english', 'test-masc-pronounce'],
};