import type { Test } from '../../../../types';
import { verbLemmas } from '../../lemmas/6Verbs400';

const pronouns = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'Sie', 'sie'];

const pages = verbLemmas
  .filter(v => v.verbForms?.present)   // only verbs with conjugation data
  .map((verb, index) => ({
    id: `conj-${index}`,
    questions: [
      {
        id: `conj-${verb.lemma}`,
        type: 'conjugation' as const,
        prompt: `${verb.lemma} – ${verb.english}`,
        correctAnswer: verb.verbForms!.present,
        pronouns,
        english: verb.english,
      },
    ],
  }));

export const testVerbConjugation: Test = {
  id: 'test-verb-conjugation',
  title: 'Verb Conjugations – Present Tense',
  lessonId: 'verbs',
  description: 'Conjugate 400 German verbs in the present tense. Fill in the correct form for each pronoun.',
  pages,
};