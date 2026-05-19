import React, { useMemo } from 'react';
import { useProfile } from '../contexts/ProfileContext';
import { testSummaries } from '../data/de';
import type { TestSummary } from '../data/de';
import {
  NOUN_COUNT,
  VERB_COUNT,
  ADJECTIVE_COUNT,
  ADVERB_COUNT,
  PREPOSITION_COUNT,
  CONJUNCTION_COUNT,
  PRONOUN_COUNT,
  CEFR_BREAKDOWN,
  MASCULINE_LEMMAS,
  FEMININE_LEMMAS,
  NEUTER_LEMMAS,
  VERB_LEMMAS,
  ADJECTIVE_LEMMAS,
  ADVERB_LEMMAS,
  PREPOSITION_LEMMAS,
  CONJUNCTION_LEMMAS,
  PRONOUN_LEMMAS,
  LEMMA_CEFR_MAP,
} from '../data/totalVocabCount';
import '../styles/Dashboard.css';

const CEFR_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'] as const;

const Dashboard: React.FC = () => {
  const { profile } = useProfile();

  if (!profile) {
    return (
      <div className="dashboard">
        <p>Please log in to view your dashboard.</p>
      </div>
    );
  }

  // ── Test Stats ──────────────────────────────────────
  const testStats = useMemo(() => {
    const totalTests = testSummaries.length;
    let started = 0,
      paused = 0,
      completed = 0;
    testSummaries.forEach((test: TestSummary) => {
      const attempts = profile.testHistory[test.id];
      const isPaused = profile.resumableTests?.[test.id] !== undefined;
      const isCompleted = attempts && attempts.length > 0;
      if (isPaused) paused++;
      if (isCompleted) completed++;
      if (isPaused || isCompleted) started++;
    });
    return { totalTests, started, paused, completed, notStarted: totalTests - started };
  }, [profile]);

  const customTestsCompleted = useMemo(() => {
    const testIds = Object.keys(profile.testHistory || {});
    return testIds.filter(id => id.startsWith('custom-')).length;
  }, [profile.testHistory]);

  const vocabStats = useMemo(() => {
    const wordStatus = profile.wordStatus ?? {};
    const words = Object.entries(wordStatus);
    const correct = words.filter(([, status]) => status === 'correct').length;
    const incorrect = words.length - correct;
    return { total: words.length, correct, incorrect };
  }, [profile.wordStatus]);

  // ── Dynamic Level Thresholds (cumulative vocabulary totals) ──
  const levels = useMemo(() => {
    // Build cumulative totals
    const cumA1 = CEFR_BREAKDOWN.A1?.total ?? 0;
    const cumA2 = cumA1 + (CEFR_BREAKDOWN.A2?.total ?? 0);
    const cumB1 = cumA2 + (CEFR_BREAKDOWN.B1?.total ?? 0);
    const cumB2 = cumB1 + (CEFR_BREAKDOWN.B2?.total ?? 0);
    const cumC1 = cumB2 + (CEFR_BREAKDOWN.C1?.total ?? 0);

    return [
      { name: 'A1', minWords: cumA1, minSentences: 200, color: '#ef4444' },
      { name: 'A2', minWords: cumA2, minSentences: 400, color: '#f97316' },
      { name: 'B1', minWords: cumB1, minSentences: 800, color: '#eab308' },
      { name: 'B2', minWords: cumB2, minSentences: 1600, color: '#84cc16' },
      { name: 'C1', minWords: cumC1, minSentences: 2400, color: '#22c55e' },
    ];
  }, []);

  const levelInfo = useMemo(() => {
    const correctWords = vocabStats.correct;
    const sentences = profile.correctSentences ?? 0;
    let current = { name: 'A1', color: '#94a3b8', next: levels[0] as typeof levels[0] | null };
    for (let i = levels.length - 1; i >= 0; i--) {
      if (correctWords >= levels[i].minWords && sentences >= levels[i].minSentences) {
        current = { name: levels[i].name, color: levels[i].color, next: levels[i + 1] ?? null };
        break;
      }
    }
    return current;
  }, [vocabStats.correct, profile.correctSentences, levels]);

  const nextLevel = levelInfo.next;
  const wordsNeeded = nextLevel ? Math.max(0, nextLevel.minWords - vocabStats.correct) : 0;
  const sentNeeded = nextLevel
    ? Math.max(0, nextLevel.minSentences - (profile.correctSentences ?? 0))
    : 0;
  const isMaxLevel = levelInfo.name === 'C1' && !nextLevel;

  const levelProgress = useMemo(() => {
    const target = nextLevel ?? null;
    if (!target) return 100;
    const wordsWeight = target.minWords > 0
      ? Math.min(1, vocabStats.correct / target.minWords)
      : 0;
    const sentWeight = target.minSentences > 0
      ? Math.min(1, (profile.correctSentences ?? 0) / target.minSentences)
      : 0;
    return ((wordsWeight + sentWeight) / 2) * 100;
  }, [vocabStats.correct, profile.correctSentences, nextLevel]);

  const ringColor = nextLevel ? nextLevel.color : levelInfo.color;

  // ── Per‑CEFR progress ───────────────────────────────
  const cefrProgress = useMemo(() => {
    const wordStatus = profile.wordStatus ?? {};
    const masteredByLevel: Record<string, number> = {};

    for (const [lemma, status] of Object.entries(wordStatus)) {
      if (status !== 'correct') continue;
      const level = LEMMA_CEFR_MAP[lemma];
      if (level && level in CEFR_BREAKDOWN) {
        const key = level as keyof typeof CEFR_BREAKDOWN;
        masteredByLevel[key] = (masteredByLevel[key] || 0) + 1;
      }
    }

    let cumulativeMastered = 0;
    let cumulativeTotal = 0;

    return CEFR_LEVELS
      .filter(level => (CEFR_BREAKDOWN[level]?.total ?? 0) > 0)   // only show levels that have words
      .map(level => {
        const total = CEFR_BREAKDOWN[level]?.total ?? 0;
        const mastered = masteredByLevel[level] || 0;
        cumulativeMastered += mastered;
        cumulativeTotal += total;
        return {
          level,
          total: cumulativeTotal,
          mastered: cumulativeMastered,
        };
      });
  }, [profile.wordStatus]);

  const currentCefrLevel = levelInfo.name;

  // ── Word‑type progress ──────────────────────────────
  const learnedCount = (lemmaSet: readonly string[]) =>
    lemmaSet.filter(lemma => profile.wordStatus?.[lemma] === 'correct').length;

  const nounLearned =
    learnedCount(MASCULINE_LEMMAS) + learnedCount(FEMININE_LEMMAS) + learnedCount(NEUTER_LEMMAS);
  const verbLearned = learnedCount(VERB_LEMMAS);
  const adjLearned = learnedCount(ADJECTIVE_LEMMAS);
  const advLearned = learnedCount(ADVERB_LEMMAS);
  const prepLearned = learnedCount(PREPOSITION_LEMMAS);
  const conjLearned = learnedCount(CONJUNCTION_LEMMAS);
  const pronLearned = learnedCount(PRONOUN_LEMMAS);

  const pct = (learned: number, total: number) => (total > 0 ? (learned / total) * 100 : 0);

  return (
    <div className="dashboard">
      <h1 className="dashboard-title">Your Language Journey</h1>

      {/* ── Hero card ── */}
      <div className="hero-card" style={{ '--level-color': ringColor } as React.CSSProperties}>
        <div className="hero-grid">
          <div className="hero-left">
            <div
              className="level-ring"
              style={{
                borderColor: ringColor,
                background: `conic-gradient(${ringColor} ${levelProgress * 3.6}deg, transparent 0deg)`,
              }}
            >
              <span className="level-name" style={{ color: ringColor }}>
                {nextLevel ? nextLevel.name : levelInfo.name}
              </span>
            </div>
          </div>
          <div className="hero-right">
            <div className="next-level">
              {isMaxLevel ? (
                <p>🏆 Highest level achieved – incredible!</p>
              ) : nextLevel ? (
                <p>
                  {wordsNeeded > 0 && sentNeeded > 0
                    ? `${Math.round(wordsNeeded)} more words & ${sentNeeded} more sentences to reach ${nextLevel.name} Proficiency.`
                    : wordsNeeded > 0
                    ? `${Math.round(wordsNeeded)} more words to reach ${nextLevel.name} Proficiency.`
                    : sentNeeded > 0
                    ? `${sentNeeded} more sentences to reach ${nextLevel.name} Proficiency.`
                    : `You are now at ${levelInfo.name} – keep going!`}
                </p>
              ) : (
                <p>Start learning to reach A1!</p>
              )}
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <div className={`hero-stat-number ${vocabStats.correct > 0 ? 'green-stat' : ''}`}>
                  {vocabStats.correct.toLocaleString()}
                </div>
                <div className="hero-stat-label">words mastered</div>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-stat">
                <div
                  className={`hero-stat-number ${testStats.completed > 0 ? 'green-stat' : 'red-stat'}`}
                >
                  {testStats.completed}
                </div>
                <div className="hero-stat-label">tests passed</div>
              </div>
              {customTestsCompleted > 0 && (
                <>
                  <div className="hero-stat-divider" />
                  <div className="hero-stat">
                    <div className="hero-stat-number green-stat">
                      {customTestsCompleted}
                    </div>
                    <div className="hero-stat-label">custom tests</div>
                  </div>
                </>
              )}
              {testStats.paused > 0 && (
                <>
                  <div className="hero-stat-divider" />
                  <div className="hero-stat">
                    <div className="hero-stat-number orange-stat">
                      {testStats.paused}
                    </div>
                    <div className="hero-stat-label">paused</div>
                  </div>
                </>
              )}
            </div>
            <div className="hero-progress cefr-progress-stack">
              {cefrProgress.map(({ level, total, mastered }) => {
                const isCurrent = level === currentCefrLevel;
                const label = isCurrent ? 'Current Level' : `${level} Progress`;
                const percent = total > 0 ? (mastered / total) * 100 : 0;
                return (
                  <div key={level} className="mini-progress" style={{ marginBottom: 6 }}>
                    <span className="mini-progress-label">{label}</span>
                    <div className="mini-bar-track">
                      <div
                        className="mini-bar-fill green-fill"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <span className="mini-progress-value">
                      {mastered}/{total} ({Math.round(percent)}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ── Word Types – user progress ── */}
      <div className="section-card">
        <h2>Word Types</h2>
        <div className="word-types-grid">
          {[
            { label: 'Nouns', learned: nounLearned, total: NOUN_COUNT },
            { label: 'Verbs', learned: verbLearned, total: VERB_COUNT },
            { label: 'Adjectives', learned: adjLearned, total: ADJECTIVE_COUNT },
            { label: 'Adverbs', learned: advLearned, total: ADVERB_COUNT },
            { label: 'Prepositions', learned: prepLearned, total: PREPOSITION_COUNT },
            { label: 'Conjunctions', learned: conjLearned, total: CONJUNCTION_COUNT },
            { label: 'Pronouns', learned: pronLearned, total: PRONOUN_COUNT },
          ].map(row => (
            <div className="word-type-row" key={row.label}>
              <span className="wt-label">{row.label}</span>
              <span className="wt-value">{row.learned.toLocaleString()}</span>
              <span className="wt-total">/ {row.total.toLocaleString()}</span>
              <div className="wt-bar-wrapper">
                <div className="wt-bar">
                  <div
                    className={`wt-fill ${row.learned > 0 ? 'wt-fill-green' : ''}`}
                    style={{ width: `${pct(row.learned, row.total)}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── CEFR Breakdown chart (existing static chart) ── */}
      <div className="section-card">
        <h2>Vocabulary by CEFR Level</h2>
        <div className="cefr-chart">
          {Object.entries(CEFR_BREAKDOWN).map(([level, data]) => (
            <div key={level} className="cefr-row">
              <span className="cefr-level">{level}</span>
              <div className="cefr-bar-wrapper">
                <div className="cefr-bar">
                  <div
                    className="cefr-fill cefr-high"
                    style={{ width: `${(data.high / data.total) * 100}%` }}
                  />
                  <div
                    className="cefr-fill cefr-med"
                    style={{ width: `${(data.medium / data.total) * 100}%` }}
                  />
                  <div
                    className="cefr-fill cefr-low"
                    style={{ width: `${(data.low / data.total) * 100}%` }}
                  />
                </div>
              </div>
              <span className="cefr-value">{data.total.toLocaleString()}</span>
            </div>
          ))}
        </div>
        <div className="cefr-legend">
          <span><span className="legend-dot high" /> High</span>
          <span><span className="legend-dot med" /> Medium</span>
          <span><span className="legend-dot low" /> Low</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;