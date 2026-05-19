import type { Lesson } from '../../../types';

export const lessonNeuterNouns: Lesson = {
  id: 'neuter-nouns',
  title: 'Neuter Nouns',
  description: 'Learn to recognise neuter nouns by their meaning groups, typical word endings, and the most important exceptions.',
  explanationPages: [
    {
      id: 'intro',
      title: 'Why Neuter Nouns Matter',
      content:
        'About 20% of German nouns are neuter. They always use the article **das** in nominative/accusative and **dem / des** in dative/genitive.\n\n' +
        'Neuter nouns are often predictable: many categories and endings strongly signal the neuter gender.',
    },
    {
      id: 'groups',
      title: 'Semantic Groups',
      content:
        'These meaning groups are usually neuter:\n\n' +
        '**Colours (as nouns):** das Rot, das Blau, das Grün\n' +
        '**Languages:** das Deutsch, das Englisch\n' +
        '**Metals & elements:** das Gold, das Eisen, das Helium\n' +
        '**Units of measurement:** das Gramm, das Meter, das Liter\n' +
        '**Young animals:** das Kalb, das Lamm, das Fohlen\n' +
        '**Collective nouns starting with Ge-:** das Gebirge, das Gewässer',
    },
    {
      id: 'endings',
      title: 'Typical Neuter Endings',
      content:
        'These suffixes almost always signal a neuter noun:\n\n' +
        '**‑chen / ‑lein (diminutives):** das Mädchen, das Häuschen\n' +
        '**‑nis (many):** das Ergebnis, das Geheimnis (some are feminine, e.g. die Erlaubnis)\n' +
        '**‑tum:** das Eigentum, das Christentum (but: der Reichtum, der Irrtum!)\n' +
        '**‑ment:** das Dokument, das Instrument\n' +
        '**‑um / ‑ium:** das Museum, das Studium\n' +
        '**‑o:** das Auto, das Kino, das Büro\n' +
        '**‑ma:** das Thema, das Drama\n' +
        '**‑ing:** das Meeting, das Training\n' +
        '**‑zeug:** das Flugzeug, das Werkzeug\n' +
        '**‑werk:** das Kunstwerk, das Netzwerk',
    },
    {
      id: 'exceptions',
      title: 'Watch Out – Tricky Neuters and Exceptions',
      content:
        'Some nouns look neuter but are masculine or feminine:\n' +
        'der Reichtum, der Irrtum (masculine, despite ‑tum)\n' +
        'die Erlaubnis, die Erkenntnis (feminine, despite ‑nis)\n\n' +
        'Short everyday neuter nouns must be memorised:\n' +
        'das Bett, das Brot, das Ei, das Haus, das Jahr',
    },
    {
      id: 'summary',
      title: 'Quick Reference',
      content:
        'If you see a noun ending in **‑chen**, **‑lein**, **‑ment**, **‑um**, **‑o**, **‑ma**, or **‑ing**, it is almost certainly neuter.\n\n' +
        'If it names a colour, a language, a metal, a unit, or a collective Ge‑ word, it is probably neuter.\n\n' +
        'Always learn the article with the noun!',
    },
  ],
  testIds: ['test-neut-german', 'test-neut-english', 'test-neut-pronounce'],
};