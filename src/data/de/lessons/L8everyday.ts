import type { Lesson } from '../../../types';

export const lessonEveryday: Lesson = {
  id: 'everyday',
  title: 'Everyday Vocabulary',
  description: 'A mixed collection of high-frequency words you will use daily: nouns, verbs, adjectives, adverbs, prepositions, and more.',
  explanationPages: [
    {
      id: 'intro',
      title: 'Your Daily German Toolkit',
      content:
        'This lesson brings together all the most common words you need for everyday conversation.\n' +
        'It covers several word types:\n' +
        '- **Nouns** (with articles)\n' +
        '- **Adjectives** (base form)\n' +
        '- **Verbs** (infinitive form)\n' +
        '- **Adverbs**\n' +
        '- **Prepositions**\n' +
        '- **Conjunctions**\n' +
        '- **Pronouns**\n\n' +
        'Learning these words will give you a solid foundation for speaking and understanding German.',
    },
    {
      id: 'nouns',
      title: 'Nouns – Always with the Article',
      content:
        'Every noun in this list includes its article (**der**, **die**, **das**).\n' +
        'Make sure you learn the article as part of the word!\n' +
        'Examples:\n' +
        '**der Mann** (man), **die Frau** (woman), **das Kind** (child)\n\n' +
        'Remember: the article tells you the gender, which affects adjective endings and pronouns.',
    },
    {
      id: 'verbs',
      title: 'Verbs – The Most Important Ones',
      content:
        'The verbs here are the absolute essentials:\n' +
        '- **sein** (to be), **haben** (to have), **werden** (to become)\n' +
        '- **können**, **müssen**, **dürfen** (modal verbs)\n' +
        '- Common action verbs: **machen**, **geben**, **nehmen**, **kommen**, **gehen**\n\n' +
        'These verbs are all irregular to some extent – their conjugation must be memorised.',
    },
    {
      id: 'other',
      title: 'Adjectives, Adverbs, and More',
      content:
        '**Adjectives** are in their base form (no endings). They describe how something is.\n' +
        '**Adverbs** modify verbs or adjectives and never change.\n' +
        '**Prepositions** show relationships – many take either dative or accusative.\n' +
        '**Conjunctions** connect sentences.\n' +
        '**Pronouns** replace nouns.\n\n' +
        'The best way to learn these is through practice and repetition.',
    },
  ],
  testIds: ['test-everyday-german', 'test-everyday-english', 'test-everyday-pronounce'],
};