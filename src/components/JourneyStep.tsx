import React, { useState, memo } from 'react';
import { useProfile } from '../contexts/ProfileContext';
import LearnFlow from './LearnFlow';
import TestFlow from './TestFlow';
import type { QuestionResult } from './TestFlow';

interface JourneyStepConfig {
  id: string;
  type: 'learn' | 'test';
  title: string;
  filter: any;
}

interface Props {
  step: JourneyStepConfig;
  unlocked: boolean;
  completed: boolean;
  words: string[];
  onComplete: (results?: { correct: string[]; incorrect: string[]; questionResults?: QuestionResult[] }) => void;
  questionResults?: QuestionResult[];
  incorrectWords?: string[];
  activeJourneyId: string;
}

const JourneyStep: React.FC<Props> = memo(({
  step,
  unlocked,
  completed,
  words,
  onComplete,
  questionResults,
  incorrectWords = [],
  activeJourneyId,
}) => {
  const { profile, updateJourneyProgress } = useProfile();
  const [active, setActive] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);

  if (!unlocked) {
    return (
      <div className={`path-step locked`}>
        <div className="step-icon">🔒</div>
        <div className="step-label">{step.title}</div>
      </div>
    );
  }

  if (completed) {
    const hasStoredResults = questionResults && questionResults.length > 0;

    return (
      <>
        <div className={`path-step completed`} onClick={() => setShowResults(true)}>
          <div className="step-icon">✅</div>
          <div className="step-label">{step.title}</div>
        </div>
        {showResults && (
          <div className="modal-overlay" onClick={() => setShowResults(false)}>
            <div className="modal-content question-results-modal" onClick={e => e.stopPropagation()}>
              {hasStoredResults ? (
                <>
                  <h3>Test Results</h3>
                  <ul className="question-results-list">
                    {questionResults!.map((result, idx) => (
                      <li key={idx} className={`result-item ${result.isCorrect ? 'correct' : 'incorrect'}`}>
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
                </>
              ) : (
                <>
                  <h3>Words in this step</h3>
                  <ul className="word-status-list">
                    {words.map(word => {
                      const status = profile?.wordStatus?.[word];
                      const translation = profile?.vocabulary?.find(v => v.word === word)?.translation ?? '';
                      return (
                        <li key={word} className="word-status-item">
                          <span className="word-status-icon">
                            {status === 'correct' ? '✅' : status === 'incorrect' ? '❌' : '⬜'}
                          </span>
                          <span className="word-text">
                            {word}
                            {translation && <span className="word-translation"> – {translation}</span>}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}

              {incorrectWords.length > 0 && (
                <button
                  className="review-btn"
                  onClick={() => {
                    setReviewMode(true);
                    setShowResults(false);
                  }}
                >
                  Review Incorrect Words ({incorrectWords.length})
                </button>
              )}
              <button onClick={() => setShowResults(false)} className="cancel-btn">Close</button>
            </div>
          </div>
        )}

        {/* Review mode – real test on incorrect words */}
        {reviewMode && incorrectWords.length > 0 && (
          <div className="modal-overlay" onClick={() => setReviewMode(false)}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <TestFlow
                words={incorrectWords}
                onComplete={(results) => {
                  const currentProgress = profile?.journeyProgress?.[activeJourneyId];
                  if (currentProgress) {
                    const updatedProgress = { ...currentProgress };

                    // Update incorrect words for this step
                    const newIncorrect = results.incorrect;
                    if (newIncorrect.length === 0) {
                      const newIncorrectWords = { ...updatedProgress.incorrectWords };
                      delete newIncorrectWords[step.id];
                      updatedProgress.incorrectWords = newIncorrectWords;
                    } else {
                      updatedProgress.incorrectWords = {
                        ...updatedProgress.incorrectWords,
                        [step.id]: newIncorrect,
                      };
                    }

                    // Merge the review test's questionResults into the original results
                    if (results.questionResults && questionResults) {
                      const reviewResultsMap = new Map(
                        results.questionResults.map(r => [r.question.id, r])
                      );
                      const mergedResults = questionResults.map(orig =>
                        reviewResultsMap.get(orig.question.id) || orig
                      );
                      // Also add any completely new questions (shouldn't happen, but safe)
                      results.questionResults.forEach(r => {
                        if (!mergedResults.some(m => m.question.id === r.question.id)) {
                          mergedResults.push(r);
                        }
                      });
                      updatedProgress.questionResults = {
                        ...updatedProgress.questionResults,
                        [step.id]: mergedResults,
                      };
                    }

                    // Update review queue: remove words that are now correct
                    updatedProgress.reviewQueue = updatedProgress.reviewQueue.filter(
                      w => !results.correct.includes(w)
                    );

                    updateJourneyProgress(activeJourneyId, updatedProgress);
                  }
                  setReviewMode(false);
                  setShowResults(true);
                }}
                onCancel={() => setReviewMode(false)}
              />
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <>
      <div className={`path-step`} onClick={() => setActive(true)}>
        <div className="step-icon">⭐</div>
        <div className="step-label">{step.title}</div>
      </div>

      {active && (
        <div className="modal-overlay" onClick={() => setActive(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            {step.type === 'learn' ? (
              <LearnFlow
                words={words}
                onComplete={() => { onComplete(); setActive(false); }}
                onCancel={() => setActive(false)}
              />
            ) : (
              <TestFlow
                words={words}
                onComplete={(results) => { onComplete(results); setActive(false); }}
                onCancel={() => setActive(false)}
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}, (prevProps, nextProps) => {
  return (
    prevProps.step.id === nextProps.step.id &&
    prevProps.unlocked === nextProps.unlocked &&
    prevProps.completed === nextProps.completed &&
    prevProps.words === nextProps.words &&
    prevProps.questionResults === nextProps.questionResults &&
    prevProps.incorrectWords === nextProps.incorrectWords &&
    prevProps.activeJourneyId === nextProps.activeJourneyId
  );
});

export default JourneyStep;