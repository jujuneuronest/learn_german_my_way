import React, { useState, useEffect, useCallback } from 'react';
import { getLemma } from '../data/de/lemmas';
import { useProfile } from '../contexts/ProfileContext';

// ── Types ────────────────────────────────────
export interface QuestionResult {
  question: {
    id: string;
    prompt: string;
    correctAnswer: string;
    options?: string[];
    type: string;
  };
  userAnswer: string;
  isCorrect: boolean;
}

interface Props {
  words: string[];
  onComplete: (results: {
    correct: string[];
    incorrect: string[];
    questionResults?: QuestionResult[];
  }) => void;
  onCancel: () => void;
}

interface Question {
  id: string;
  prompt: string;
  correctAnswer: string;
  options?: string[];
  type: 'gender' | 'plural' | 'translation' | 'verbConj' | 'adjComp';
}

// ── Question generator – every word appears ──
async function generateQuestions(words: string[]): Promise<Question[]> {
  const lemmaPromises = words.map(w => getLemma(w));
  const lemmas = await Promise.all(lemmaPromises);

  const allQuestions: Question[] = [];
  const guaranteed: Question[] = [];

  for (const lemma of lemmas) {
    if (!lemma) continue;
    const lemmaStr = lemma.lemma;
    const typesForThisLemma: Question[] = [];

    // 1. Gender (nouns)
    if (lemma.type === 'noun' && lemma.gender) {
      const correct = lemma.gender;
      const genders = ['masculine', 'feminine', 'neuter'].filter(g => g !== correct);
      typesForThisLemma.push({
        id: `${lemmaStr}-gender`,
        prompt: `What is the gender of "${lemmaStr}"?`,
        correctAnswer: correct,
        options: shuffle([correct, ...genders.slice(0, 2)]),
        type: 'gender',
      });
    }

    // 2. Plural (nouns – skip uncountable / plural‑only)
    if (
      lemma.type === 'noun' &&
      lemma.nounForms?.pluralNominative &&
      lemma.nounForms.pluralNominative !== '—' &&
      lemma.nounForms.pluralNominative.trim() !== '' &&
      !lemma.wordform?.includes('uncountable') &&
      !lemma.wordform?.includes('plural-only')
    ) {
      typesForThisLemma.push({
        id: `${lemmaStr}-plural`,
        prompt: `What is the plural of "${lemmaStr}"?`,
        correctAnswer: lemma.nounForms.pluralNominative,
        type: 'plural',
      });
    }

    // 3. Translation (English → German)
    if (lemma.english) {
      typesForThisLemma.push({
        id: `${lemmaStr}-trans`,
        prompt: `Translate: "${lemma.english}"`,
        correctAnswer: lemmaStr,
        type: 'translation',
      });
    }

    // 4. Verb conjugation (er/sie/es)
    if (lemma.type === 'verb' && lemma.verbForms?.present?.['er/sie/es']) {
      typesForThisLemma.push({
        id: `${lemmaStr}-verb`,
        prompt: `Conjugate "${lemmaStr}" for "er/sie/es"`,
        correctAnswer: lemma.verbForms.present['er/sie/es'],
        type: 'verbConj',
      });
    }

    // 5. Adjective comparative
    if (lemma.type === 'adjective' && lemma.adjectiveForms?.comparative) {
      typesForThisLemma.push({
        id: `${lemmaStr}-adj`,
        prompt: `What is the comparative of "${lemmaStr}"?`,
        correctAnswer: lemma.adjectiveForms.comparative,
        type: 'adjComp',
      });
    }

    if (typesForThisLemma.length > 0) {
      const guaranteedOne = shuffle(typesForThisLemma)[0];
      guaranteed.push(guaranteedOne);
      const rest = typesForThisLemma.filter(q => q !== guaranteedOne);
      allQuestions.push(...rest);
    }
  }

  const combined = [...guaranteed, ...shuffle(allQuestions)];
  return combined.slice(0, 10);
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ── Component ────────────────────────────────
const TestFlow: React.FC<Props> = ({ words, onComplete, onCancel }) => {
  const { recordWordResult, addVocabulary } = useProfile();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState({ correct: 0, incorrect: 0 });
  const [incorrectLemmas, setIncorrectLemmas] = useState<string[]>([]);
  const [correctLemmas, setCorrectLemmas] = useState<string[]>([]);
  const [questionResults, setQuestionResults] = useState<QuestionResult[]>([]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    generateQuestions(words).then(qs => {
      if (!cancelled) {
        setQuestions(qs);
        setLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, [words]);

  const currentQuestion = questions[currentIdx];

  const selectAnswer = (answer: string) => {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: answer }));
  };

  const nextQuestion = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(idx => idx + 1);
    } else {
      finishTest();
    }
  };

  const finishTest = useCallback(async () => {
    const correctWords = new Set<string>();
    const incorrectWords = new Set<string>();
    let correct = 0;

    const results: QuestionResult[] = questions.map(q => {
      const userAnswer = answers[q.id] ?? '';
      const isCorrect = userAnswer.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();
      if (isCorrect) {
        correct++;
        correctWords.add(q.id.split('-')[0]);
      } else {
        incorrectWords.add(q.id.split('-')[0]);
      }
      return {
        question: {
          id: q.id,
          prompt: q.prompt,
          correctAnswer: q.correctAnswer,
          options: q.options,
          type: q.type,
        },
        userAnswer,
        isCorrect,
      };
    });

    for (const w of incorrectWords) {
      correctWords.delete(w);
    }

    const correctArr = Array.from(correctWords);
    const incorrectArr = Array.from(incorrectWords);

    for (const w of words) {
      if (correctWords.has(w)) {
        recordWordResult(w, true);
      } else if (incorrectWords.has(w)) {
        recordWordResult(w, false);
      }
      const lemma = await getLemma(w);
      if (lemma?.english) {
        addVocabulary(w, lemma.english);
      }
    }

    setScore({ correct, incorrect: questions.length - correct });
    setCorrectLemmas(correctArr);
    setIncorrectLemmas(incorrectArr);
    setQuestionResults(results);
    setSubmitted(true);
  }, [answers, questions, recordWordResult, addVocabulary, words]);

  if (loading) return <div className="test-flow">Generating questions…</div>;

  if (questions.length === 0) {
    return (
      <div className="test-flow">
        <p>Not enough data to generate questions for these words.</p>
        <button onClick={() => onComplete({ correct: [], incorrect: [] })}>Continue</button>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="test-flow">
        <div className="test-results">
          <h3>Test Complete</h3>
          <p>Score: {score.correct} / {questions.length}</p>

          <ul className="question-results-list">
            {questionResults.map((result) => (
              <li key={result.question.id} className={`result-item ${result.isCorrect ? 'correct' : 'incorrect'}`}>
                <span className="result-icon">{result.isCorrect ? '✅' : '❌'}</span>
                <div className="result-content">
                  <span className="result-prompt">{result.question.prompt}</span>
                  {!result.isCorrect && (
                    <span className="result-wrong-answer">
                      You said: <strong>{result.userAnswer || '(no answer)'}</strong>
                    </span>
                  )}
                  {!result.isCorrect && (
                    <span className="result-correct-answer">
                      Correct: <strong>{result.question.correctAnswer}</strong>
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>

          {incorrectLemmas.length > 0 && (
            <button
              className="review-btn"
              onClick={() =>
                onComplete({
                  correct: correctLemmas,
                  incorrect: incorrectLemmas,
                  questionResults,
                })
              }
            >
              Review Incorrect Words ({incorrectLemmas.length})
            </button>
          )}
          <button
            onClick={() =>
              onComplete({
                correct: correctLemmas,
                incorrect: incorrectLemmas,
                questionResults,
              })
            }
          >
            Continue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="test-flow">
      <div className="question-card">
        <div className="question-number">Question {currentIdx + 1} of {questions.length}</div>
        <div className="question-prompt">{currentQuestion.prompt}</div>
        {currentQuestion.options ? (
          <div className="options-grid">
            {currentQuestion.options.map(opt => (
              <button
                key={opt}
                className={`option-btn ${answers[currentQuestion.id] === opt ? 'selected' : ''}`}
                onClick={() => selectAnswer(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        ) : (
          <input
            type="text"
            value={answers[currentQuestion.id] || ''}
            onChange={e => selectAnswer(e.target.value)}
            placeholder="Type your answer"
            autoFocus
          />
        )}
        <div className="test-actions">
          <button onClick={nextQuestion} disabled={!answers[currentQuestion.id]}>
            {currentIdx + 1 === questions.length ? 'Finish' : 'Next'}
          </button>
          <button className="cancel-btn" onClick={onCancel}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default TestFlow;