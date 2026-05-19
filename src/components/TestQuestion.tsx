import React, { useState } from 'react';
import type { TestQuestion as QType } from '../types';
import { getAudioService } from '../services/audioService';

interface Props {
  question: QType;
  userAnswer: string;
  onAnswerChange: (questionId: string, answer: string) => void;
  onCorrect: (question: QType) => void;
  onWordResult?: (word: string, isCorrect: boolean) => void;
  isCorrect?: boolean;
}

function renderPromptToHtml(md: string): string {
  let html = md
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\n/g, '<br>');
  return html;
}

const audio = getAudioService();

// ---------- Pronunciation sub‑component ----------
const PronunciationQuestion: React.FC<{
  questionId: string;
  germanWord: string;
  englishWord?: string;
  correctAnswer: string;
  english?: string;
  onAnswerChange: (id: string, answer: string) => void;
  onCorrect: (question: QType) => void;
  onWordResult?: (word: string, isCorrect: boolean) => void;
  isCorrect?: boolean;
}> = ({ questionId, germanWord, englishWord, correctAnswer, english, onAnswerChange, onCorrect, onWordResult, isCorrect }) => {
  const [feedback, setFeedback] = useState<string | null>(null);
  const [listening, setListening] = useState(false);

  const handleSpeak = () => {
    audio.speak(correctAnswer.trim());
  };

  const handleRecord = async () => {
    setListening(true);
    const dummyBlob = new Blob();
    const result = await audio.assessPronunciation(dummyBlob, correctAnswer);
    setFeedback(result.feedback);

    if (result.score === 1) {
      onAnswerChange(questionId, correctAnswer.trim());
      onCorrect({
        id: questionId,
        type: 'pronunciation',
        prompt: `${germanWord}\n${englishWord || ''}`,
        correctAnswer: correctAnswer,
        language: undefined,
        english: english,
      } as QType);
    } else {
      const match = result.feedback.match(/^You said "(.*)"\./);
      const transcript = match ? match[1] : '';
      onAnswerChange(questionId, transcript);
    }
    if (onWordResult) {
      onWordResult(correctAnswer.trim(), result.score === 1);
    }
    setListening(false);
  };

  const questionClass = `question pronunciation-card ${isCorrect ? 'question-correct' : ''}`;

  return (
    <div className={questionClass}>
      <div className="pronunciation-words">
        <span className="german-word">{germanWord.trim()}</span>
        {englishWord && <span className="english-word">{englishWord.trim()}</span>}
      </div>
      <div className="pronunciation-buttons">
        <button onClick={handleSpeak}>🔊 Listen</button>
        <button onClick={handleRecord} disabled={listening}>
          {listening ? '🎤 Listening...' : '🎤 Speak'}
        </button>
      </div>
      {feedback && <p className="feedback-msg">{feedback}</p>}
    </div>
  );
};

// ---------- Main TestQuestion component ----------
const TestQuestionComp: React.FC<Props> = ({ question, userAnswer, onAnswerChange, onCorrect, onWordResult, isCorrect }) => {
  const questionClass = `question ${isCorrect ? 'question-correct' : ''}`;

  // ---- Pronunciation ----
  if (question.type === 'pronunciation') {
    const [germanWord, englishWord] = question.prompt.split('\n');
    return (
      <PronunciationQuestion
        questionId={question.id}
        germanWord={germanWord}
        englishWord={englishWord}
        correctAnswer={question.correctAnswer as string}
        english={question.english}
        onAnswerChange={onAnswerChange}
        onCorrect={onCorrect}
        onWordResult={onWordResult}
        isCorrect={isCorrect}
      />
    );
  }

  // ---- Sentence ----
  if (question.type === 'sentence') {
    if (question.fullSentence) {
      const handleSentenceChange = (value: string) => {
        onAnswerChange(question.id, value);
        if (value.trim() === (question.germanSentence || '').trim()) {
          onCorrect(question);
        }
      };

      return (
        <div className={questionClass}>
          <p className="sentence-prompt">{question.prompt}</p>
          <textarea
            className="sentence-textarea"
            value={userAnswer || ''}
            onChange={e => handleSentenceChange(e.target.value)}
            placeholder="Type the German sentence…"
          />
        </div>
      );
    }

    // Fill‑blank mode
    const blanks = question.sentenceBlanks || [];
    let userAnswers: string[] = [];
    try { userAnswers = JSON.parse(userAnswer || '[]'); } catch { /* ignore parse errors */ }

    const handleBlankChange = (blankIndex: number, value: string) => {
      const updated = [...userAnswers];
      updated[blankIndex] = value;
      onAnswerChange(question.id, JSON.stringify(updated));
      const allCorrect = blanks.every(b => (updated[b.index] || '').trim() === b.correctAnswer.trim());
      if (allCorrect) onCorrect(question);
    };

    return (
      <div className={questionClass}>
        <p className="sentence-prompt">{question.prompt}</p>
        <div className="sentence-fill">
          {(question.sentenceParts || []).map((part, i) =>
            part.blankIndex !== undefined ? (
              <input
                key={i}
                className="sentence-blank-input"
                value={userAnswers[part.blankIndex] || ''}
                onChange={e => handleBlankChange(part.blankIndex!, e.target.value)}
                placeholder="…"
              />
            ) : (
              <span key={i} className="sentence-text">{part.text}</span>
            )
          )}
        </div>
      </div>
    );
  }

  // ---- Conjugation ----
  if (question.type === 'conjugation') {
    const conjugations = (question.correctAnswer as Record<string, string>) || {};
    const pronouns = question.pronouns || [];
    let userAnswers: Record<string, string> = {};
    try {
      userAnswers = JSON.parse(userAnswer) as Record<string, string>;
    } catch {
      userAnswers = {};
    }

    const handlePronounChange = (pronoun: string, value: string) => {
      const updated = { ...userAnswers, [pronoun]: value };
      onAnswerChange(question.id, JSON.stringify(updated));

      const allCorrect = Object.keys(conjugations).every(
        p => (updated[p] || '').trim().toLowerCase() === conjugations[p].trim().toLowerCase()
      );
      if (allCorrect) {
        onCorrect(question);
      }
    };

    return (
      <div className={questionClass}>
        <p dangerouslySetInnerHTML={{ __html: renderPromptToHtml(question.prompt) }} />
        <table className="conjugation-table">
          <tbody>
            {pronouns.map(pronoun => (
              <tr key={pronoun}>
                <td className="pronoun-label">{pronoun}</td>
                <td>
                  <input
                    className="conjugation-input"
                    type="text"
                    value={userAnswers[pronoun] || ''}
                    onChange={(e) => handlePronounChange(pronoun, e.target.value)}
                    placeholder="..."
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // ---- Fill‑blank ----
  if (question.type === 'fill-blank') {
    const handleChange = (value: string) => {
      onAnswerChange(question.id, value);
      const isCorrect = value.trim().toLowerCase() === (question.correctAnswer as string).trim().toLowerCase();
      if (isCorrect) {
        onCorrect(question);
        if (onWordResult && question.language !== 'en') {
          onWordResult((question.correctAnswer as string).trim(), true);
        }
      }
    };

    const parts = question.prompt.split('___');
    if (parts.length === 1) {
      return (
        <div className={questionClass}>
          <p dangerouslySetInnerHTML={{ __html: renderPromptToHtml(question.prompt) }} />
          <input
            className="inline-input standalone-input"
            type="text"
            value={userAnswer || ''}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Type your answer..."
          />
        </div>
      );
    }

    return (
      <div className={questionClass}>
        <p>
          {parts.map((part, idx) => (
            <React.Fragment key={idx}>
              <span dangerouslySetInnerHTML={{ __html: renderPromptToHtml(part) }} />
              {idx < parts.length - 1 && (
                <input
                  className="inline-input"
                  type="text"
                  value={userAnswer || ''}
                  onChange={(e) => handleChange(e.target.value)}
                  placeholder="..."
                />
              )}
            </React.Fragment>
          ))}
        </p>
      </div>
    );
  }

  // ---- Multiple choice ----
  const handleChoice = (opt: string) => {
    onAnswerChange(question.id, opt);
    const isCorrect = opt.trim().toLowerCase() === (question.correctAnswer as string).trim().toLowerCase();
    if (isCorrect) {
      onCorrect(question);
      if (onWordResult && question.language !== 'en') {
        onWordResult((question.correctAnswer as string).trim(), true);
      }
    }
  };

  return (
    <div className={questionClass}>
      <p dangerouslySetInnerHTML={{ __html: renderPromptToHtml(question.prompt) }} />
      {question.options?.map(opt => (
        <label key={opt}>
          <input
            type="radio"
            name={question.id}
            value={opt}
            checked={userAnswer === opt}
            onChange={() => handleChoice(opt)}
          />
          {opt}
        </label>
      ))}
    </div>
  );
};

export default TestQuestionComp;