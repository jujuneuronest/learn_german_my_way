import React, { useState, useMemo } from 'react';
import { useProfile } from '../contexts/ProfileContext';
import { getAudioService } from '../services/audioService';
import type { UserProfile } from '../types';
import '../styles/VocabularyList.css';

/* ── Helper: extract sorted lists from profile ── */
interface VocabEntry {
  word: string;
  translation: string;
}

function getLists(profile: UserProfile): {
  incorrect: VocabEntry[];
  correct: VocabEntry[];
  learning: VocabEntry[];
} {
  const translationMap = new Map<string, string>();
  profile.vocabulary.forEach(({ word, translation }) => {
    translationMap.set(word, translation);
  });

  const incorrect: VocabEntry[] = [];
  const correct: VocabEntry[] = [];
  const learning: VocabEntry[] = [];

  // All words that have been added to vocabulary
  for (const [word, translation] of translationMap.entries()) {
    const status = profile.wordStatus?.[word];
    if (status === 'incorrect') {
      incorrect.push({ word, translation });
    } else if (status === 'correct') {
      correct.push({ word, translation });
    } else {
      // No status yet → learning / unreviewed
      learning.push({ word, translation });
    }
  }

  return { incorrect, correct, learning };
}

/* ── Inner component ───────────────────────────────── */
interface VocabularyListInnerProps {
  profile: UserProfile;
}

const VocabularyListInner: React.FC<VocabularyListInnerProps> = ({ profile }) => {
  const audio = getAudioService();
  const [feedback, setFeedback] = useState<Record<string, string>>({});
  const [activeTab, setActiveTab] = useState<'incorrect' | 'correct' | 'learning'>('incorrect');

  const { incorrect, correct, learning } = useMemo(() => getLists(profile), [profile]);

  const handleHear = (word: string) => {
    audio.speak(word);
  };

  const handlePractice = async (word: string) => {
    setFeedback(prev => ({ ...prev, [word]: 'Listening...' }));
    try {
      const dummyBlob = new Blob();
      const result = await audio.assessPronunciation(dummyBlob, word);
      setFeedback(prev => ({
        ...prev,
        [word]:
          result.score === 1
            ? `✅ ${result.feedback}`
            : `❌ ${result.feedback}`,
      }));
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      setFeedback(prev => ({
        ...prev,
        [word]: `⚠️ ${message}`,
      }));
    }
  };

  const displayedEntries = activeTab === 'incorrect' ? incorrect :
                           activeTab === 'correct' ? correct : learning;

  const totalTouched = incorrect.length + correct.length + learning.length;

  if (totalTouched === 0) {
    return (
      <div>
        <h1>My Vocabulary</h1>
        <p>No words yet. Complete a lesson to add words!</p>
      </div>
    );
  }

  const incorrectPercent = (incorrect.length / totalTouched) * 100;
  const correctPercent = (correct.length / totalTouched) * 100;
  const learningPercent = (learning.length / totalTouched) * 100;

  return (
    <div>
      <h1>My Vocabulary</h1>

      {/* ── Summary progress bar ── */}
      <div className="vocab-progress-summary">
        <div className="vocab-progress-bar">
          <div
            className="vocab-progress-fill incorrect-fill"
            style={{ width: `${incorrectPercent}%` }}
          />
          <div
            className="vocab-progress-fill correct-fill"
            style={{ width: `${correctPercent}%` }}
          />
          <div
            className="vocab-progress-fill learning-fill"
            style={{ width: `${learningPercent}%` }}
          />
        </div>
        <div className="vocab-progress-labels">
          <span className="incorrect-label">{incorrect.length} incorrect</span>
          <span className="correct-label">{correct.length} correct</span>
          <span className="learning-label">{learning.length} learning</span>
        </div>
      </div>

      {/* ── Tab buttons ── */}
      <div className="vocab-tabs">
        <button
          className={`vocab-tab ${activeTab === 'learning' ? 'active' : ''}`}
          onClick={() => setActiveTab('learning')}
        >
          Learning ({learning.length})
        </button>
        <button
          className={`vocab-tab ${activeTab === 'incorrect' ? 'active' : ''}`}
          onClick={() => setActiveTab('incorrect')}
        >
          Incorrect ({incorrect.length})
        </button>
        <button
          className={`vocab-tab ${activeTab === 'correct' ? 'active' : ''}`}
          onClick={() => setActiveTab('correct')}
        >
          Correct ({correct.length})
        </button>
      </div>

      {/* ── Word rows ── */}
      {displayedEntries.length === 0 ? (
        <p className="empty-list-message">None yet – keep studying! 🎉</p>
      ) : (
        <div className="vocab-rows">
          {displayedEntries.map(entry => (
            <div
              key={entry.word}
              className={`vocab-row ${activeTab === 'incorrect' ? 'incorrect' : activeTab === 'correct' ? 'correct' : 'learning'}`}
            >
              <div className="vocab-row-main">
                <strong>{entry.word}</strong>
                <span className="vocab-translation">{entry.translation}</span>
                {feedback[entry.word] && (
                  <span className="feedback-msg">{feedback[entry.word]}</span>
                )}
              </div>
              <div className="vocab-actions">
                <button onClick={() => handleHear(entry.word)}>🔊 Hear</button>
                <button onClick={() => handlePractice(entry.word)}>🎤 Practice</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ── Public component with guard ──────────────────── */
const VocabularyList: React.FC = () => {
  const { profile } = useProfile();
  if (!profile) {
    return (
      <div className="dashboard">
        <p>Please log in to view your vocabulary.</p>
      </div>
    );
  }
  return <VocabularyListInner profile={profile} />;
};

export default VocabularyList;