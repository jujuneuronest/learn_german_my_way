import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useParams, Navigate, useNavigate } from 'react-router-dom';
import { useProfile } from '../contexts/ProfileContext';
import { getTest } from '../data/de';
import TestQuestion from './TestQuestion';
import DeclensionTable from './DeclensionTable';
import ResultsScreen from './ResultsScreen';
import { getLemma, getNounFormSync } from '../data/de/lemmas';
import type { TestQuestion as QType, Test, UserProfile, TestAttempt } from '../types';

// ── Helper: resolve all lemma‑based blanks in a test ──────────
async function resolveLemmas(test: Test): Promise<Test> {
  const updatedPages = await Promise.all(
    test.pages.map(async page => ({
      ...page,
      questions: await Promise.all(
        page.questions.map(async q => {
          if (q.sentenceBlanks?.some(b => b.lemmaAnswer)) {
            const resolvedBlanks = await Promise.all(
              q.sentenceBlanks!.map(async b => {
                if (b.lemmaAnswer) {
                  const lemma = await getLemma(b.lemmaAnswer.lemma);
                  if (lemma) {
                    const form = getNounFormSync(
                      lemma,
                      b.lemmaAnswer.case,
                      b.lemmaAnswer.number
                    );
                    return { ...b, correctAnswer: form ?? b.lemmaAnswer.lemma };
                  }
                }
                return b;
              })
            );
            return { ...q, sentenceBlanks: resolvedBlanks };
          }
          return q;
        })
      ),
    }))
  );
  return { ...test, pages: updatedPages };
}

// ── Inner component ──────────────────────────────────────────
interface TestRunnerInnerProps {
  profile: UserProfile;
  recordTestAttempt: (attempt: TestAttempt) => void;
  addVocabulary: (german: string, english: string) => void;
  saveResumableTest: (data: any) => void;
  clearResumableTest: (testId: string) => void;
  recordWordResult: (word: string, isCorrect: boolean) => void;
  syncNow: () => Promise<void>;
}

const TestRunnerInner: React.FC<TestRunnerInnerProps> = ({
  profile,
  recordTestAttempt,
  addVocabulary,
  saveResumableTest,
  clearResumableTest,
  recordWordResult,
  syncNow,
}) => {
  const { testId } = useParams<{ testId: string }>();
  const navigate = useNavigate();

  const [test, setTest] = useState<Test | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Load test and resolve lemmas in one go – no separate effect
  useEffect(() => {
    let cancelled = false;
    if (!testId) return;

    const loadAndResolve = async () => {
      try {
        const found = await getTest(testId);
        if (cancelled) return;
        if (!found) {
          setTest(null);
          setLoading(false);
          return;
        }
        const resolved = await resolveLemmas(found);
        if (!cancelled) {
          setTest(resolved);
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          setTest(null);
          setLoading(false);
        }
      }
    };
    loadAndResolve();

    return () => {
      cancelled = true;
    };
  }, [testId]);

  // Saved session (pause/resume)
  const savedSession = profile.resumableTests?.[testId ?? ''] ?? null;
  const [currentPageIdx, setCurrentPageIdx] = useState(
    savedSession?.currentPageIdx ?? 0
  );
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>(
    savedSession?.userAnswers ?? {}
  );
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState<string[]>([]);
  const [mistakeDetails, setMistakeDetails] = useState<
    { id: string; prompt: string; yourAnswer: string; correctAnswer: string }[]
  >([]);
  const [resumeChoiceMade, setResumeChoiceMade] = useState(!savedSession);

  const pages = useMemo(() => test?.pages ?? [], [test]);

  const totalPages = useMemo(() => pages.length, [pages]);
  const currentPageNumber = currentPageIdx + 1;
  const totalQuestionCount = useMemo(
    () => pages.reduce((sum, p) => sum + p.questions.length, 0),
    [pages]
  );

  const questionCorrectness = useMemo(() => {
    const map: Record<string, boolean> = {};
    const currentQuestions = pages[currentPageIdx]?.questions ?? [];
    currentQuestions.forEach(q => {
      const userAns = userAnswers[q.id] || '';
      let correct = false;

      if (q.type === 'sentence') {
        if (q.fullSentence) {
          correct = userAns.trim() === (q.germanSentence || '').trim();
        } else {
          const blanks = q.sentenceBlanks || [];
          try {
            const userBlanks = JSON.parse(userAns || '[]');
            correct = blanks.every(
              b => (userBlanks[b.index] || '').trim() === b.correctAnswer.trim()
            );
          } catch { /* ignore */ }
        }
      } else if (q.type === 'conjugation') {
        try {
          const userObj = JSON.parse(userAns || '{}');
          const correctObj = q.correctAnswer as Record<string, string>;
          correct = Object.keys(correctObj).every(
            p =>
              (userObj[p] || '').trim().toLowerCase() ===
              correctObj[p].toLowerCase()
          );
        } catch { /* ignore */ }
      } else {
        correct =
          userAns.trim().toLowerCase() ===
          (typeof q.correctAnswer === 'string' ? q.correctAnswer : '').trim().toLowerCase();
      }

      map[q.id] = correct;
    });
    return map;
  }, [pages, currentPageIdx, userAnswers]);

  const showResumePrompt = !!savedSession && !resumeChoiceMade;

  const handleWordResult = useCallback(
    (word: string, isCorrect: boolean) => {
      recordWordResult(word, isCorrect);
    },
    [recordWordResult]
  );

  const addVocabForQuestion = useCallback(
    (q: QType) => {
      if (q.language === 'en' || !q.english) return;
      const german =
        typeof q.correctAnswer === 'string' ? q.correctAnswer.trim() : '';
      if (german && q.english) {
        addVocabulary(german, q.english);
        handleWordResult(german, true);
      }
    },
    [addVocabulary, handleWordResult]
  );

  const handleCorrectAnswer = useCallback(
    (q: QType) => {
      if (q.type === 'sentence') {
        (q.vocabularyWords || []).forEach(w => {
          addVocabulary(w.german, w.english);
          handleWordResult(w.german, true);
        });
      } else {
        addVocabForQuestion(q);
      }
    },
    [addVocabForQuestion, addVocabulary, handleWordResult]
  );

  const scoreConjugation = (
    userAnsStr: string,
    correct: Record<string, string>
  ): boolean => {
    try {
      const userAns = JSON.parse(userAnsStr) as Record<string, string>;
      return Object.keys(correct).every(
        pronoun =>
          (userAns[pronoun] || '').trim().toLowerCase() ===
          correct[pronoun].trim().toLowerCase()
      );
    } catch {
      return false;
    }
  };

  if (loading) return <div>Loading test…</div>;
  if (!test) return <Navigate to="/tests" replace />;

  const handleAnswerChange = (questionId: string, answer: string) => {
    setUserAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const pauseTest = async () => {
    setSaving(true);
    const currentQuestions = pages[currentPageIdx]?.questions ?? [];
    let lastWord: string | undefined;
    if (currentQuestions.length > 0) {
      const firstQ = currentQuestions[0];
      if (typeof firstQ.correctAnswer === 'string') {
        lastWord = firstQ.correctAnswer.trim();
      } else if (firstQ.type === 'conjugation') {
        const verbMatch = firstQ.prompt.match(/^([^\s–]+)/);
        lastWord = verbMatch ? verbMatch[1] : undefined;
      }
    }
    saveResumableTest({
      testId: test.id,
      currentPageIdx,
      userAnswers,
      lastWord,
      pausedAt: new Date().toISOString(),
    });
    await syncNow();
    setSaving(false);
    navigate('/tests');
  };

  const handleResume = (keep: boolean) => {
    setResumeChoiceMade(true);
    if (!keep) {
      setCurrentPageIdx(0);
      setUserAnswers({});
      clearResumableTest(test.id);
    } else {
      clearResumableTest(test.id);
    }
  };

  const handlePreviousPage = () => {
    if (currentPageIdx > 0) {
      setCurrentPageIdx(prev => prev - 1);
    }
  };

  const handleNextPage = () => {
    const isLastPage = currentPageIdx === pages.length - 1;
    if (!isLastPage) {
      setCurrentPageIdx(prev => prev + 1);
    } else {
      const allQuestions = pages.flatMap(p => p.questions);
      let correctCount = 0;
      const wrongIds: string[] = [];

      allQuestions.forEach(q => {
        if (q.type === 'sentence') {
          const userAns = userAnswers[q.id] || '';
          let isCorrect: boolean;
          if (q.fullSentence) {
            isCorrect = userAns.trim() === (q.germanSentence || '').trim();
          } else {
            const blanks = q.sentenceBlanks || [];
            const userBlanks = JSON.parse(userAns || '[]');
            isCorrect = blanks.every(
              b =>
                (userBlanks[b.index] || '').trim() === b.correctAnswer.trim()
            );
          }
          if (isCorrect) {
            correctCount++;
            (q.vocabularyWords || []).forEach(w => {
              addVocabulary(w.german, w.english);
              handleWordResult(w.german, true);
            });
          } else {
            wrongIds.push(q.id);
          }
        } else if (q.type === 'conjugation') {
          const correct = scoreConjugation(
            userAnswers[q.id] || '{}',
            q.correctAnswer as Record<string, string>
          );
          if (correct) correctCount++;
          else wrongIds.push(q.id);
        } else {
          const userAns = (userAnswers[q.id] || '').trim().toLowerCase();
          const correct = (
            typeof q.correctAnswer === 'string' ? q.correctAnswer : ''
          ).trim().toLowerCase();
          if (userAns === correct) correctCount++;
          else wrongIds.push(q.id);
        }
      });

      const percentage = (correctCount / allQuestions.length) * 100;
      setScore(percentage);
      setMistakes(wrongIds);

      setMistakeDetails(
        allQuestions
          .filter(q => wrongIds.includes(q.id))
          .map(q => ({
            id: q.id,
            prompt: q.prompt,
            yourAnswer:
              q.type === 'sentence'
                ? q.fullSentence
                  ? userAnswers[q.id] || '(no answer)'
                  : JSON.stringify(JSON.parse(userAnswers[q.id] || '[]'))
                : q.type === 'conjugation'
                ? JSON.stringify(JSON.parse(userAnswers[q.id] || '{}'))
                : userAnswers[q.id] || '(no answer)',
            correctAnswer:
              q.type === 'sentence'
                ? q.fullSentence
                  ? q.germanSentence || ''
                  : JSON.stringify(
                      (q.sentenceBlanks || []).map(b => b.correctAnswer)
                    )
                : q.type === 'conjugation'
                ? JSON.stringify(q.correctAnswer)
                : typeof q.correctAnswer === 'string'
                ? q.correctAnswer
                : JSON.stringify(q.correctAnswer),
          }))
      );

      recordTestAttempt({
        testId: test.id,
        lessonId: test.lessonId,
        date: new Date().toISOString(),
        score: percentage,
        mistakes: wrongIds,
      });

      clearResumableTest(test.id);
      setShowResults(true);
    }
  };

  const handleRetakeFull = () => {
    setCurrentPageIdx(0);
    setUserAnswers({});
    setShowResults(false);
    clearResumableTest(test.id);
  };

  if (showResumePrompt) {
    return (
      <div className="results" style={{ maxWidth: '500px', margin: '50px auto' }}>
        <h2>Resume Test?</h2>
        <p>
          You have a saved session for <strong>{test.title}</strong>.
        </p>
        <p>
          Current progress: Page {currentPageNumber} of {totalPages} (
          {totalQuestionCount} questions)
        </p>
        <button onClick={() => handleResume(true)}>Resume</button>
        <button
          onClick={() => handleResume(false)}
          style={{ marginLeft: 10 }}
        >
          Start Over
        </button>
      </div>
    );
  }

  const currentPage = pages[currentPageIdx];
  const isLastPage = currentPageIdx === pages.length - 1;

  return (
    <div className="lesson-view">
      <h2>{test.title}</h2>
      <div className="progress-bar">
        <span>
          Page {currentPageNumber} of {totalPages}
        </span>
        <progress value={currentPageIdx} max={totalPages} />
        <span className="progress-detail">
          ({totalQuestionCount} questions total)
        </span>
      </div>
      {!showResults ? (
        <div className="test-page">
          {currentPage.questions.map(q => (
            <TestQuestion
              key={q.id}
              question={q}
              userAnswer={userAnswers[q.id] || ''}
              onAnswerChange={handleAnswerChange}
              onCorrect={handleCorrectAnswer}
              onWordResult={handleWordResult}
              isCorrect={questionCorrectness[q.id]}
            />
          ))}
          <div style={{ display: 'flex', gap: '10px', marginTop: 20 }}>
            <button onClick={handlePreviousPage} disabled={currentPageIdx === 0}>
              ← Previous Page
            </button>
            <button onClick={handleNextPage}>
              {isLastPage ? 'Finish Test' : 'Next Page'}
            </button>
            <button onClick={pauseTest} disabled={saving} style={{ background: '#666' }}>
              {saving ? 'Saving...' : '⏸ Pause'}
            </button>
          </div>
        </div>
      ) : (
        <ResultsScreen
          score={score}
          mistakes={mistakes}
          mistakeDetails={mistakeDetails}
          onRetakeFull={handleRetakeFull}
          onRetakeMistakes={handleRetakeFull}
        />
      )}
      {test.lessonId === 'german-cases' && <DeclensionTable />}
    </div>
  );
};

// ── Public component with guard ──────────────────────────────
const TestRunner: React.FC = () => {
  const { profile, ...actions } = useProfile();
  if (!profile) {
    return (
      <div className="dashboard">
        <p>Please log in to run tests.</p>
      </div>
    );
  }
  return <TestRunnerInner profile={profile} {...actions} />;
};

export default TestRunner;