import { lessonGermanCases } from './lessons/L1germanCases';
import { lessonMasculineNouns } from './lessons/L2masculineNouns';
import { lessonFeminineNouns } from './lessons/L3feminineNouns';
import { lessonNeuterNouns } from './lessons/L4neuterNouns';
import { lessonAdjectives } from './lessons/L5adjectives';
import { lessonAdverbs } from './lessons/L7adverbs';
import { lessonVerbs } from './lessons/L6verbs';
import { lessonEveryday } from './lessons/L8everyday';
import { lessonSentences } from './lessons/L9sentences';
import type { Test } from '../../types';
import { filterLemmas } from './lemmas';

export const lessons = [
  lessonGermanCases,
  lessonMasculineNouns,
  lessonFeminineNouns,
  lessonNeuterNouns,
  lessonAdjectives,
  lessonVerbs,
  lessonAdverbs,
  lessonEveryday,
  lessonSentences,
];

// ---------- Lightweight test summaries ----------
export interface TestSummary {
  id: string;
  title: string;
  lessonId: string;
  description: string;
  totalQuestions: number;
}

export const testSummaries: TestSummary[] = [
  { id: 'test-1a',             title: 'Test 1A: Nominative & Accusative',  lessonId: 'german-cases',    description: 'Identify subjects and direct objects, choose the correct definite and indefinite articles in nominative and accusative.', totalQuestions: 40 },
  { id: 'test-1b',             title: 'Test 1B: Dative & Genitive',        lessonId: 'german-cases',    description: 'Practice the dative (indirect objects, dative prepositions) and genitive (possession) cases.', totalQuestions: 20 },
  { id: 'test-masc-german',    title: 'Masculine Nouns – German Writing',  lessonId: 'masculine-nouns', description: 'Write the correct German word (including the article) for each English word.', totalQuestions: 400 },
  { id: 'test-masc-english',   title: 'Masculine Nouns – English Translation', lessonId: 'masculine-nouns', description: 'Type the English meaning of each German masculine noun.', totalQuestions: 400 },
  { id: 'test-masc-pronounce', title: 'Masculine Nouns – Pronunciation',   lessonId: 'masculine-nouns', description: 'Listen to the pronunciation (press 🔊), then speak and get scored.', totalQuestions: 400 },
  { id: 'test-fem-german',     title: 'Feminine Nouns – German Writing',   lessonId: 'feminine-nouns',  description: 'Write the correct German word (including the article) for each English word.', totalQuestions: 400 },
  { id: 'test-fem-english',    title: 'Feminine Nouns – English Translation', lessonId: 'feminine-nouns', description: 'Type the English meaning of each German feminine noun.', totalQuestions: 400 },
  { id: 'test-fem-pronounce',  title: 'Feminine Nouns – Pronunciation',    lessonId: 'feminine-nouns',  description: 'Listen to the pronunciation (press 🔊), then speak and get scored.', totalQuestions: 400 },
  { id: 'test-neut-german',    title: 'Neuter Nouns – German Writing',     lessonId: 'neuter-nouns',    description: 'Write the correct German word (including the article) for each English word.', totalQuestions: 400 },
  { id: 'test-neut-english',   title: 'Neuter Nouns – English Translation', lessonId: 'neuter-nouns',   description: 'Type the English meaning of each German neuter noun.', totalQuestions: 400 },
  { id: 'test-neut-pronounce', title: 'Neuter Nouns – Pronunciation',      lessonId: 'neuter-nouns',    description: 'Listen to the pronunciation (press 🔊), then speak and get scored.', totalQuestions: 400 },
  { id: 'test-adj-german',     title: 'Adjectives – German Writing',       lessonId: 'adjectives',      description: 'Write the correct German adjective for each English word.', totalQuestions: 400 },
  { id: 'test-adj-english',    title: 'Adjectives – English Translation',  lessonId: 'adjectives',      description: 'Type the English meaning of each German adjective.', totalQuestions: 400 },
  { id: 'test-adj-pronounce',  title: 'Adjectives – Pronunciation',        lessonId: 'adjectives',      description: 'Listen to the pronunciation (press 🔊), then speak and get scored.', totalQuestions: 400 },
  { id: 'test-verb-german',    title: 'Verbs – German Writing',            lessonId: 'verbs',           description: 'Write the correct German verb (infinitive form) for each English meaning.', totalQuestions: 400 },
  { id: 'test-verb-english',   title: 'Verbs – English Translation',       lessonId: 'verbs',           description: 'Type the English meaning of each German verb.', totalQuestions: 400 },
  { id: 'test-verb-pronounce', title: 'Verbs – Pronunciation',             lessonId: 'verbs',           description: 'Listen to the pronunciation (press 🔊), then speak and get scored.', totalQuestions: 400 },
  { id: 'test-verb-conjugation', title: 'Verb Conjugations – Present Tense', lessonId: 'verbs', description: 'Conjugate 400 German verbs in the present tense.', totalQuestions: 400 },
  { id: 'test-adv-german',     title: 'Adverbs – German Writing',          lessonId: 'adverbs',         description: 'Write the correct German adverb for each English meaning.', totalQuestions: 400 },
  { id: 'test-adv-english',    title: 'Adverbs – English Translation',     lessonId: 'adverbs',         description: 'Type the English meaning of each German adverb.', totalQuestions: 400 },
  { id: 'test-adv-pronounce',  title: 'Adverbs – Pronunciation',           lessonId: 'adverbs',         description: 'Listen to the pronunciation (press 🔊), then speak and get scored.', totalQuestions: 400 },
  { id: 'test-everyday-german',    title: 'Everyday Vocabulary – German Writing',  lessonId: 'everyday', description: 'Write the correct German word for each English term.', totalQuestions: 207 },
  { id: 'test-everyday-english',   title: 'Everyday Vocabulary – English Translation', lessonId: 'everyday', description: 'Type the English meaning of each German word.', totalQuestions: 207 },
  { id: 'test-everyday-pronounce', title: 'Everyday Vocabulary – Pronunciation',      lessonId: 'everyday', description: 'Listen to the pronunciation (press 🔊), then speak and get scored.', totalQuestions: 207 },
  { id: 'test-sentence-intro', title: 'Sentences – Introducing Yourself', lessonId: 'sentences', description: 'Complete German sentences about introducing yourself.', totalQuestions: 25 },
];

// ---------- Explicit test file loaders (unchanged paths) ----------
const testLoaders: Record<string, () => Promise<Test>> = {
  'test-1a':                async () => (await import('./tests/test1aNomAkk')).test1aNomAkk,
  'test-1b':                async () => (await import('./tests/test1bDatGen')).test1bDatGen,
  'test-masc-german':       async () => (await import('./tests/nouns/Masculine/test2MascGerman')).testMascGerman,
  'test-masc-english':      async () => (await import('./tests/nouns/Masculine/test2MascEnglish')).testMascEnglish,
  'test-masc-pronounce':    async () => (await import('./tests/nouns/Masculine/test2MascPronounce')).testMascPronounce,
  'test-fem-german':        async () => (await import('./tests/nouns/Feminine/test3FemGerman')).testFemGerman,
  'test-fem-english':       async () => (await import('./tests/nouns/Feminine/test3FemEnglish')).testFemEnglish,
  'test-fem-pronounce':     async () => (await import('./tests/nouns/Feminine/test3FemPronounce')).testFemPronounce,
  'test-neut-german':       async () => (await import('./tests/nouns/Neuter/test4NeutGerman')).testNeutGerman,
  'test-neut-english':      async () => (await import('./tests/nouns/Neuter/test4NeutEnglish')).testNeutEnglish,
  'test-neut-pronounce':    async () => (await import('./tests/nouns/Neuter/test4NeutPronounce')).testNeutPronounce,
  'test-adj-german':        async () => (await import('./tests/adjectives/test5AdjGerman')).testAdjGerman,
  'test-adj-english':       async () => (await import('./tests/adjectives/test5AdjEnglish')).testAdjEnglish,
  'test-adj-pronounce':     async () => (await import('./tests/adjectives/test5AdjPronounce')).testAdjPronounce,
  'test-verb-german':       async () => (await import('./tests/verbs/test6VerbGerman')).testVerbGerman,
  'test-verb-english':      async () => (await import('./tests/verbs/test6VerbEnglish')).testVerbEnglish,
  'test-verb-pronounce':    async () => (await import('./tests/verbs/test6VerbPronounce')).testVerbPronounce,
  'test-verb-conjugation':  async () => (await import('./tests/verbs/test6VerbConjugation')).testVerbConjugation,
  'test-adv-german':        async () => (await import('./tests/adverbs/test7AdvGerman')).testAdvGerman,
  'test-adv-english':       async () => (await import('./tests/adverbs/test7AdvEnglish')).testAdvEnglish,
  'test-adv-pronounce':     async () => (await import('./tests/adverbs/test7AdvPronounce')).testAdvPronounce,
  'test-everyday-german':   async () => (await import('./tests/test8EverydayGerman')).testEverydayGerman,
  'test-everyday-english':  async () => (await import('./tests/test8EverydayEnglish')).testEverydayEnglish,
  'test-everyday-pronounce': async () => (await import('./tests/test8EverydayPronounce')).testEverydayPronounce,
  'test-sentence-intro':    async () => (await import('./tests/sentences/test9SentenceIntro')).testSentenceIntro,
};

// Cache for dynamically generated tests
const customTestCache = new Map<string, Test>();

/**
 * Generate a custom test based on user selections.
 * `parent` now acts as a topic filter, `child` as a wordform filter.
 * `cefrLevel` filters by CEFR level if provided.
 */
export async function generateCustomTest(options: {
  wordType: string;
  parent?: string;    // topic
  child?: string;     // wordform
  testType: 'german' | 'english' | 'pronounce';
  cefrLevel?: string;
}): Promise<string | null> {
  const lemmas = await filterLemmas(
    options.wordType,
    options.parent,
    options.child,
    options.cefrLevel,
  );

  if (!lemmas || lemmas.length === 0) return null;

  const chunkSize = options.testType === 'pronounce' ? 5 : 10;
  const pages: Test['pages'] = [];

  for (let i = 0; i < lemmas.length; i += chunkSize) {
    const chunk = lemmas.slice(i, i + chunkSize);
    pages.push({
      id: `custom-${options.wordType}-${options.parent || 'all'}-${options.child || 'all'}-${options.testType}-p${i / chunkSize + 1}`,
      questions: chunk.map((lemma, idx) => {
        const base = { id: `custom-${i + idx}`, english: lemma.english };
        if (options.testType === 'pronounce') {
          return {
            ...base,
            type: 'pronunciation' as const,
            prompt: `${lemma.lemma}\n${lemma.english}`,
            correctAnswer: lemma.lemma as string,
            audioPrompt: lemma.lemma as string,
          };
        } else if (options.testType === 'english') {
          // Simplified prompt – only the German word
          return {
            ...base,
            type: 'fill-blank' as const,
            prompt: `${lemma.lemma}\n___`,
            correctAnswer: lemma.english as string,
            language: 'en' as const,
          };
        } else {
          // Simplified prompt – only the English word
          return {
            ...base,
            type: 'fill-blank' as const,
            prompt: `${lemma.english}\n___`,
            correctAnswer: lemma.lemma as string,
            language: 'de' as const,
            english: lemma.english,
          };
        }
      }),
    });
  }

  const testId = `custom-${options.wordType}-${options.parent || 'all'}-${options.child || 'all'}-${options.testType}`;
  const test: Test = {
    id: testId,
    title: `Custom: ${options.wordType}${options.child ? ` (${options.child})` : options.parent ? ` (${options.parent})` : ''} – ${options.testType === 'german' ? 'German Writing' : options.testType === 'english' ? 'English Translation' : 'Pronunciation'}`,
    lessonId: 'custom',
    description: `Personalised test with ${lemmas.length} words.`,
    pages,
  };

  customTestCache.set(testId, test);
  return testId;
}

/**
 * Allow TestRunner to load a dynamically generated test
 */
export function getCustomTest(id: string): Test | null {
  return customTestCache.get(id) ?? null;
}

export async function getTest(id: string): Promise<Test | null> {
  // 1. Check dynamic tests
  const cached = getCustomTest(id);
  if (cached) return cached;

  // 2. Fallback to static test loaders
  const loader = testLoaders[id];
  if (!loader) return null;
  return loader();
}