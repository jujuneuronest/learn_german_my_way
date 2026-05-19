import type { Lesson } from '../../../types';

export const lessonAdverbs: Lesson = {
  id: 'adverbs',
  title: 'German Adverbs',
  description: 'Learn high-frequency German adverbs grouped by topic, suffix, and type.',
  explanationPages: [
    {
      id: 'intro',
      title: 'What are Adverbs?',
      content:
        'Adverbs modify verbs, adjectives, or other adverbs. They describe **how**, **when**, **where**, or **to what degree** something happens.\n\n' +
        'In German, many adverbs look like adjectives (e.g., *schnell* = fast / quickly) and never change their form – no endings, no cases.\n' +
        'This makes adverbs one of the easiest word types to learn!',
    },
    {
      id: 'types',
      title: 'Types of Adverbs',
      content:
        'German adverbs fall into several categories:\n\n' +
        '**Temporal (time):** heute, morgen, jetzt, oft\n' +
        '**Local (place):** hier, dort, oben, draußen\n' +
        '**Modal (manner):** gern, vielleicht, leider\n' +
        '**Degree:** sehr, ziemlich, fast\n' +
        '**Cause/conjunction:** deshalb, trotzdem\n' +
        '**Sentence adverbs:** leider, hoffentlich\n' +
        '**Interrogative:** wann, wo, warum',
    },
    {
      id: 'endings',
      title: 'Adverb Endings & Suffixes',
      content:
        'Many adverbs end in distinctive suffixes that signal their type:\n\n' +
        '**‑weise:** normalerweise, glücklicherweise (often “‑ly” equivalents)\n' +
        '**‑wärts:** vorwärts, rückwärts (direction)\n' +
        '**‑halber / ‑halben:** sicherheitshalber (reason)\n' +
        '**‑seits:** meinerseits (perspective)\n' +
        '**‑mal / ‑mals:** einmal, mehrmals (frequency)\n' +
        '**‑dings:** allerdings, neuerdings',
    },
    {
      id: 'modalpartikeln',
      title: 'Modal Particles – A Unique German Feature',
      content:
        'German has small words called **modal particles** that add emotional flavour or emphasis:\n' +
        '**ja** – Das ist **ja** toll! (That’s really great! – implies known fact)\n' +
        '**doch** – Komm **doch** mit! (Come along! – encouragement)\n' +
        '**halt** – So ist es **halt**. (That’s just how it is – resignation)\n' +
        '**mal** – Warte **mal**. (Wait a sec – softening)\n' +
        '**eigentlich** – Was ist **eigentlich** los? (What’s going on? – filler/question marker)',
    },
    {
      id: 'exceptions',
      title: 'Watch Out – Adverb or Adjective?',
      content:
        'Some words are both adjectives and adverbs in German (like English).\n' +
        'As an adjective: Das **schnelle** Auto. (takes an ending)\n' +
        'As an adverb: Das Auto fährt **schnell**. (no ending)\n\n' +
        'A few adverbs have irregular comparisons:\n' +
        'gern → lieber → am liebsten\n' +
        'bald → eher → am ehesten\n' +
        'oft → öfter / häufiger → am häufigsten',
    },
  ],
  testIds: ['test-adv-german', 'test-adv-english', 'test-adv-pronounce'],
};