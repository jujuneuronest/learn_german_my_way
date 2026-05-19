import type { JourneyProgress } from "../contexts/ProfileContext";

// ---------- Test and Lesson Content ----------
export interface ExplanationPage {
  id: string;
  title: string;
  content: string;
  example?: string;
}

export interface TestQuestion {
  id: string;
  type: 'fill-blank' | 'multiple-choice' | 'spot-case' | 'pronunciation' | 'conjugation' | 'sentence';
  prompt: string;
  correctAnswer?: string | Record<string, string>;
  options?: string[];
  caseHint?: string;
  targetWord?: string;
  language?: 'en' | 'de';
  audioPrompt?: string;
  english?: string;
  pronouns?: string[];
  sentenceParts?: { text: string; blankIndex?: number }[];
  sentenceBlanks?: {
    index: number;
    correctAnswer: string;
    lemmaAnswer?: {
      lemma: string;
      case: 'nominative' | 'accusative' | 'dative' | 'genitive';
      number: 'singular' | 'plural';
    };
  }[];
  vocabularyWords?: { german: string; english: string }[];
  fullSentence?: boolean;
  germanSentence?: string;
  lemmaAnswer?: {
    lemma: string;
    case: 'nominative' | 'accusative' | 'dative' | 'genitive';
    number: 'singular' | 'plural';
  };
}

export interface TestPage {
  id: string;
  questions: TestQuestion[];
}

export interface Test {
  id: string;
  title: string;
  lessonId: string;
  description?: string;
  pages: TestPage[];
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  explanationPages: ExplanationPage[];
  testIds: string[];
}

// ---------- User Profile ----------
export interface VocabularyEntry {
  word: string;
  translation: string;
}

export interface TestAttempt {
  testId: string;
  lessonId: string;
  date: string;
  score: number;
  mistakes: string[];
}

export interface UserProfile {
  vocabulary: VocabularyEntry[];
  testHistory: Record<string, TestAttempt[]>;
  resumableTests: Record<string, ResumableTest>;
  wordStatus: Record<string, 'correct' | 'incorrect'>;
  correctSentences: number;
  lastActive?: string;
  isAdmin?: boolean;
  journeyProgress?: Record<string, JourneyProgress>;
}

export interface ResumableTest {
  testId: string;
  currentPageIdx: number;
  userAnswers: Record<string, string>;
  lastWord?: string;
  pausedAt?: string;
}

export interface NounForms {
  nominative: string;
  accusative: string;
  dative: string;
  genitive: string;
  pluralNominative: string;
  pluralAccusative: string;
  pluralDative: string;
  pluralGenitive: string;
}

export interface AdjectiveForms {
  comparative: string;
  superlative: string;
}

export interface VerbForms {
  present: Record<string, string>;
}

export interface AdverbForms {
  comparative: string;
  superlative: string;
}

export interface Lemma {
  id: string;
  lemma: string;
  english: string;
  language?: string;

  // Extended type union
  type:
    | 'noun'
    | 'adjective'
    | 'verb'
    | 'adverb'
    | 'preposition'
    | 'conjunction'
    | 'pronoun'
    | 'interjection'
    | 'determiner'
    | 'prefix'
    | 'particle'
    | 'other';

  gender?: 'masculine' | 'feminine' | 'neuter';

  // Grammatical forms
  nounForms?: NounForms;
  adjectiveForms?: AdjectiveForms;
  verbForms?: VerbForms;
  adverbForms?: AdverbForms;

  // ── Metadata fields ──────────────────
  topic?: string;
  categories?: string[];
  subcategories?: string[];
  wordform?: string[];
  cefrLevel: 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
  frequency: 'high' | 'medium' | 'low';
  irregular: boolean;
  irregularNote?: string;
  synonyms?: string[];
  notes?: string;
}