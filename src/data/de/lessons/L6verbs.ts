import type { Lesson } from '../../../types';

export const lessonVerbs: Lesson = {
  id: 'verbs',
  title: 'German Verbs',
  description: 'Learn high-frequency German verbs in their infinitive form, grouped by topic and by prefix or suffix.',
  explanationPages: [
    {
      id: 'intro',
      title: 'What are Verbs?',
      content:
        'Verbs describe actions, states, or processes. In German, every verb has an infinitive form that ends in **‑en** or **‑n** (e.g., *gehen*, *sein*).\n\n' +
        'Learning verbs is crucial for building sentences. This lesson helps you recognise verbs by:\n' +
        '- **Topic** (movement, communication, emotions …)\n' +
        '- **Prefix** (be‑, ver‑, ent‑, er‑, zer‑)\n' +
        '- **Suffix** (‑ieren, ‑eln)',
    },
    {
      id: 'prefixes',
      title: 'Verbs with Prefixes',
      content:
        'Many German verbs are formed by adding a prefix to a base verb. These prefixes change the meaning in predictable ways:\n\n' +
        '**be‑** often makes a verb transitive or intensifies its meaning:\n' +
        '*kommen* → *bekommen* (to receive)\n' +
        '*nutzen* → *benutzen* (to use)\n\n' +
        '**ver‑** often indicates a change, an error, or a negative outcome:\n' +
        '*stehen* → *verstehen* (to understand)\n' +
        '*kaufen* → *verkaufen* (to sell)\n\n' +
        '**ent‑** often expresses removal or beginning:\n' +
        '*decken* → *entdecken* (to discover)\n' +
        '*fernen* → *entfernen* (to remove)\n\n' +
        '**er‑** often expresses achievement or result:\n' +
        '*finden* → *erfinden* (to invent)\n' +
        '*reichen* → *erreichen* (to reach)\n\n' +
        '**zer‑** indicates destruction or breaking apart:\n' +
        '*stören* → *zerstören* (to destroy)\n' +
        '*brechen* → *zerbrechen* (to break into pieces)',
    },
    {
      id: 'suffixes',
      title: 'Verbs with Suffixes',
      content:
        'Two common suffixes make verbs easy to spot:\n\n' +
        '**‑ieren** – often corresponds to English *‑ate* or *‑ify*:\n' +
        'studieren, informieren, diskutieren\n\n' +
        '**‑eln** – frequently describes repetitive or small actions:\n' +
        'lächeln, basteln, segeln',
    },
    {
      id: 'groups',
      title: 'Semantic Groups',
      content:
        'Learning verbs by topic helps you remember them:\n\n' +
        '**Movement:** gehen, laufen, schwimmen\n' +
        '**Communication:** sagen, fragen, erzählen\n' +
        '**Senses:** sehen, hören, fühlen\n' +
        '**Daily activities:** essen, trinken, schlafen\n' +
        '**Emotions:** lieben, hassen, weinen\n' +
        '**Learning & thinking:** lernen, denken, verstehen',
    },
    {
      id: 'conjugation',
      title: 'A Note on Conjugation',
      content:
        'Verbs change their endings depending on the subject:\n' +
        'ich **gehe**, du **gehst**, er/sie/es **geht**, wir **gehen**, ihr **geht**, sie **gehen**\n\n' +
        'Some verbs are irregular (strong verbs) and change their stem vowel:\n' +
        'ich **sehe**, du **siehst**, er **sieht** – stem change e → ie\n\n' +
        'For this vocabulary lesson, we focus on the **infinitive form** (the dictionary entry). You\'ll learn conjugations separately.',
    },
  ],
  testIds: ['test-verb-german', 'test-verb-english', 'test-verb-pronounce'],
};