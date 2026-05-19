import type { Lesson } from '../../../types';

export const lessonGermanCases: Lesson = {
  id: 'german-cases',
  title: 'German Noun Cases',
  description: 'Master the four German cases – nominative, accusative, dative, genitive.',
  explanationPages: [
    {
      id: 'intro', title: '1. What is a Case?',
      content:
        'Every German noun has a **job** in the sentence, and its **case** tells you what that job is.\n\n' +
        'In English, word order shows the job:\n' +
        '- **The man** sees the dog. (subject)\n' +
        '- The man sees **the dog**. (direct object)\n\n' +
        'German uses **declensions** – small changes on the words in front of the noun – to show the case. This means word order is flexible.\n' +
        '**Der Stein** ist schwer. (The stone is heavy.)\n' +
        'Ich sehe **den Stein**. (I see the stone.)\n' +
        'The article changed from *der* to *den*, so you still know *Stein* is the direct object, even if the word order changes.',
    },
    {
      id: 'how-cases-work', title: '2. How Cases Work in German',
      content:
        'German is an **inflected** language: the words before the noun get tiny “grammar flags” called **declensions** that show the case.\n\n' +
        'Look at how the article for *Stein* changes:\n' +
        '- **der Stein** (subject – nominative)\n' +
        '- **den Stein** (direct object – accusative)\n' +
        '- **dem Stein** (indirect object – dative)\n' +
        '- **des Steines** (possessive – genitive)\n\n' +
        'These changes “flag” the noun’s role, so we can move parts of the sentence around without losing meaning. English relies on strict word order; German relies on declensions.',
    },
    {
      id: 'determiners-and-adjectives', title: '3. Words that Need Declensions',
      content:
        '**Not the noun itself** (usually) takes the declension, but the words in front of it. There are two groups:\n\n' +
        '**Determiners** tell us *which* or *how many*:\n' +
        '- Definite article: **der, die, das** (the)\n' +
        '- Indefinite article: **ein, eine** (a/an)\n' +
        '- Other: **dieser, jeder, welcher, kein**, possessive like **mein, dein** …\n\n' +
        'Determiners are split into:\n' +
        '- **der-words**: most determiners (der, dieser, jener, welcher …)\n' +
        '- **ein-words**: ein, kein, and all possessive pronouns (mein, dein, sein …)\n\n' +
        '**Adjectives** describe the noun (*groß* = big, *klein* = small).\n' +
        'When you put an adjective in front of a noun, it also takes a declension.\n' +
        '- Predicate adjective (stand‑alone): Das Kind ist **groß**. (no ending)\n' +
        '- Attributive adjective (before noun): Das **große** Kind. (added -e)',
    },
    {
      id: 'declension-chart', title: '4. Strong & Weak Declensions – The All‑in‑One Chart',
      content:
        '**Strong declensions** show the gender/case clearly (they’re varied).\n' +
        '**Weak declensions** are vague (only -e or -en).\n\n' +
        'Below is the single chart you’ll use for all determiners and adjectives. Hover over the cells to see which endings belong where.\n' +
        'The standard rule: add an **‑e‑** behind the ending if it isn’t already an **‑e**. For example, masculine nominative needs **‑er** (so *der*). The feminine nominative has an **‑e** already, so no extra vowel.\n\n' +
        'Special exceptions:\n' +
        '- Feminine/Plural nominative & accusative: the article becomes **die**.\n' +
        '- Neuter nominative & accusative: the article becomes **das**.\n\n' +
        'Remember: this chart shows the **ending** you need; it’s 19 little flags for all situations!',
      example: 'Chart',
    },
    {
      id: 'four-patterns', title: '5. The 4 Declension Patterns',
      content:
        'There are only **four** patterns for how determiners and adjectives take endings.\n\n' +
        '1. **Pattern #1**: Determiner takes strong, adjective(s) take weak.\n' +
        '2. **Pattern #2** (oddball): When an **ein-word** determiner gets **no ending** (in 3 special spots), the following adjective takes strong.\n' +
        '3. **Pattern #3**: No determiner, just adjective(s) → adjective(s) take strong.\n' +
        '4. **Pattern #4**: Certain plural determiners (like *viele*, *manche*) take strong, and adjectives also take strong.\n\n' +
        '**Priority rule**: The strong declension wants to be used somewhere. If the determiner doesn’t have it, the adjective must.',
    },
    {
      id: 'oddball-pattern2', title: '6. Oddball Pattern #2 – Ein‑Words',
      content:
        'In **three** spots on the chart, an **ein-word** determiner takes **no ending** at all:\n' +
        '- Masculine **nominative**\n' +
        '- Neuter **nominative**\n' +
        '- Neuter **accusative**\n\n' +
        'Examples:\n' +
        '- **Ein** Mann (a man) – no ending on *ein*\n' +
        '- Mein **kleiner** Mann (my short man) – adjective takes the strong **‑er**\n' +
        '- Ein **großes** Kind (a tall child) – strong **‑es** on adjective\n\n' +
        'In these spots, the adjective takes over the strong ending. Everywhere else, ein‑words behave just like der‑words.',
    },
    {
      id: 'nominative', title: '7. Nominative – The Subject',
      content:
        'The **nominative** marks the subject (the doer of the action).\n' +
        'Determiner/adjective endings according to the chart:\n\n' +
        'With **der‑words**:\n' +
        '- **Der** pummelige Junge (The chubby boy)\n' +
        '- **Die** reiche Frau (The rich woman)\n' +
        '- **Das** große Kind (The tall child)\n\n' +
        'With **ein‑words**:\n' +
        '- **Ein** pummeliger Junge (A chubby boy) – no ending on *ein*, strong on adjective\n' +
        '- **Eine** reiche Frau (A rich woman)\n' +
        '- **Ein** großes Kind (A tall child) – again, *ein* bare, strong on adjective',
    },
    {
      id: 'accusative', title: '8. Accusative – The Direct Object',
      content:
        'The **accusative** marks the direct object (the thing being acted upon).\n\n' +
        'Only **masculine** changes noticeably: **der → den**, **ein → einen**.\n' +
        'Feminine, neuter, and plural stay identical to nominative.\n\n' +
        'Examples:\n' +
        '- Ich sehe **den** pummeligen Jungen (I see the chubby boy)\n' +
        '- Ich sehe **die** reiche Frau (I see the rich woman)\n' +
        '- Ich sehe **das** große Kind (I see the tall child)\n' +
        '- Ich sehe **einen** pummeligen Jungen (I see a chubby boy) – strong ending on *einen*\n' +
        '- Ich sehe **ein** großes Kind (I see a tall child) – no ending on *ein*, strong on adjective',
    },
    {
      id: 'dative', title: '9. Dative – The Indirect Object',
      content:
        'The **dative** marks the indirect object (to/for whom something is done).\n' +
        'All determiners and adjectives work identically – no more oddball spots.\n\n' +
        'Masculine/Neuter: **dem** / **einem** + weak adjective ending **‑en**\n' +
        'Feminine: **der** / **einer** + weak adjective **‑en**\n' +
        'Plural: **den** / **-en** (adjective also -en)\n\n' +
        'Examples:\n' +
        '- Ich helfe **dem** pummeligen Jungen (I help the chubby boy)\n' +
        '- Ich helfe **der** reichen Frau (I help the rich woman)\n' +
        '- Ich helfe **dem** großen Kind (I help the tall child)\n' +
        '- Ich helfe **einem** pummeligen Jungen (I help a chubby boy)\n' +
        '- Ich helfe **einer** reichen Frau (I help a rich woman)',
    },
    {
      id: 'genitive', title: '10. Genitive – Possession',
      content:
        'The **genitive** shows ownership or a close connection between two nouns.\n' +
        'Masculine/Neuter: **des** + noun ending **‑(e)s** (der Mann → des Mannes)\n' +
        'Feminine/Plural: **der** (the article remains *der*, but the noun doesn’t change).\n\n' +
        'Examples:\n' +
        '- Der Vater **des** pummeligen Jungen (The chubby boy’s father)\n' +
        '- Der Vater **der** reichen Frau (The rich woman’s father)\n' +
        '- Der Vater **des** großen Kindes (The tall child’s father)\n' +
        '- Der Vater **eines** pummeligen Jungen (A chubby boy’s father)\n' +
        '- Der Vater **einer** reichen Frau (A rich woman’s father)\n\n' +
        '**Note**: The genitive is often replaced with dative in spoken German (*dem Jungen sein Vater*), but it’s still important in writing.',
    },
    {
      id: 'how-to-pick', title: '11. How to Pick the Right Case',
      content:
        'Use this simple decision tree:\n\n' +
        '1. **Nominative first** – always the subject.\n' +
        '2. **Accusative next** – direct object, or after accusative prepositions (*durch, für, gegen, ohne, um*).\n' +
        '3. **Dative** – indirect object, after dative verbs (*helfen, danken, geben …*) and dative prepositions (*mit, nach, von, zu …*).\n' +
        '4. **Genitive** – possession, after genitive prepositions (*während, wegen, trotz …*) – but you can often rephrase.\n\n' +
        '**Sentence‑construction shortcuts**:\n' +
        '- Most verbs take accusative; a small list takes dative.\n' +
        '- Learn the fixed preposition‑case pairings.\n' +
        '- Two‑way prepositions (*in, an, auf …*) take accusative for movement, dative for location.\n\n' +
        'You’ve now got everything you need to tackle German cases!',
    },
  ],
  testIds: ['test-1a', 'test-1b'],
};