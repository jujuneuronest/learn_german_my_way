import type { Lesson } from '../../../types';

export const lessonAdjectives: Lesson = {
  id: 'adjectives',
  title: 'German Adjectives',
  description: 'Learn how adjectives work in German, including common endings, rules, and exceptions.',
  explanationPages: [
    {
      id: 'intro',
      title: 'What are Adjectives?',
      content:
        'Adjectives describe nouns. In English they never change form: a **red** car, the **red** house.\n\n' +
        'German adjectives **do** change form depending on whether they stand alone or come before a noun.\n' +
        'Example:\n' +
        'Das Auto ist **rot**. (predicate – no ending)\n' +
        'Das **rote** Auto. (attributive – with ending)',
    },
    {
      id: 'endings',
      title: 'Adjective Endings – The Basics',
      content:
        'When an adjective comes before a noun (attributive), it takes an ending that depends on:\n' +
        '- The gender of the noun\n' +
        '- The case\n' +
        '- Whether a determiner is present and what kind\n\n' +
        'These endings follow the same strong/weak patterns you know from the noun case chart.\n' +
        'But many common adjectives are learned simply in their base form – especially as standalone vocabulary.',
    },
    {
      id: 'groups',
      title: 'Semantic Groups',
      content:
        'You can learn adjectives by topic to build vocabulary quickly:\n\n' +
        '**Colours:** rot, blau, grün, gelb …\n' +
        '**Shapes:** rund, eckig, quadratisch …\n' +
        '**Sizes:** groß, klein, riesig, winzig …\n' +
        '**Emotions:** glücklich, traurig, wütend …\n' +
        '**Personality:** freundlich, fleißig, schüchtern …\n' +
        '**Sensory qualities:** laut, leise, weich, hart, süß, sauer …',
    },
    {
      id: 'suffixes',
      title: 'Typical Adjective Endings (Suffixes)',
      content:
        'Many German adjectives end in predictable suffixes:\n\n' +
        '**‑ig:** hungrig, durstig, kräftig\n' +
        '**‑lich:** natürlich, möglich, täglich\n' +
        '**‑isch:** praktisch, technisch, kindisch\n' +
        '**‑bar:** sichtbar, essbar, verfügbar\n' +
        '**‑los:** kostenlos, arbeitslos (note: means “‑less”)\n' +
        '**‑voll:** wertvoll, liebevoll (note: means “‑ful”)\n' +
        '**‑sam:** gemeinsam, aufmerksam\n' +
        '**‑haft:** heldenhaft, märchenhaft\n\n' +
        'These suffixes can help you guess the meaning of new adjectives.',
    },
    {
      id: 'exceptions',
      title: 'Watch Out – Irregular Adjectives',
      content:
        'A few adjectives are irregular in their base form or have special comparative/superlative forms:\n' +
        'gut → besser → am besten\n' +
        'viel → mehr → am meisten\n' +
        'hoch → höher → am höchsten\n' +
        'nah → näher → am nächsten\n\n' +
        'Also note: some adjectives don’t take an ending in certain fixed expressions.\n' +
        'But for this vocabulary lesson, we focus on the base forms only.',
    },
  ],
  testIds: ['test-adj-german', 'test-adj-english', 'test-adj-pronounce'],
};