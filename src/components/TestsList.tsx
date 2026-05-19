import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { testSummaries } from '../data/de';
import { useProfile } from '../contexts/ProfileContext';
import type { UserProfile } from '../types';
import '../styles/TestsList.css';

// ── Category mapping for preset tests ──────────────────────────
const CATEGORY_MAP: Record<string, string> = {
  'german-cases': 'Cases',
  'masculine-nouns': 'Nouns',
  'feminine-nouns': 'Nouns',
  'neuter-nouns': 'Nouns',
  'adjectives': 'Adjectives',
  'verbs': 'Verbs',
  'adverbs': 'Adverbs',
  'everyday': 'Other',
  'sentences': 'Sentences',
};

// ── Sentence topics (only used when sentence filter is active) ─
const SENTENCE_TOPICS: string[] = [
  'Introducing yourself', 'Talking about family', 'Ordering at a restaurant',
  'At the supermarket', 'Going to the bakery', 'At the butcher’s',
  'Buying clothes', 'Buying shoes', 'Returning an item',
  'At the pharmacy', 'Making a doctor’s appointment', 'Describing symptoms',
  'At the hospital', 'Calling emergency services', 'At the post office',
  'Going to the bank', 'Withdrawing money', 'Opening an account',
  'Complaining about a bill', 'Renting an apartment', 'Viewing a flat',
  'Signing a rental contract', 'Moving house', 'Problems with the landlord',
  'Setting up utilities', 'Talking about the weather', 'Making small talk',
  'Inviting someone out', 'Accepting an invitation', 'Declining politely',
  'Apologising', 'Giving compliments', 'Asking for directions',
  'Taking public transport', 'Buying a train ticket', 'At the airport',
  'Booking a flight', 'Checking into a hotel', 'Checking out of a hotel',
  'Complaining at a hotel', 'Ordering a taxi', 'Buying a car',
  'At the petrol station', 'Car repair / mechanic', 'Getting a driving licence',
  'Talking about hobbies', 'Talking about sports', 'Going to the cinema',
  'Planning a weekend trip', 'Talking about travel experiences',
  'Talking about your job', 'Job interview', 'Writing a CV / cover letter',
  'Calling in sick', 'Asking for a raise', 'Making a presentation',
  'Office small talk', 'Talking about computers / IT', 'Fixing a computer problem',
  'Buying electronics', 'Talking on the phone', 'Leaving a voicemail',
  'Texting / informal writing', 'Talking about social media', 'Ordering online',
  'Complaining about a delivery', 'At the hairdresser’s', 'At the beauty salon',
  'At the gym', 'Talking about diet and fitness', 'Cooking together',
  'Giving a recipe', 'Celebrating a birthday', 'Wishing someone well',
  'Funeral / condolences', 'Talking about education', 'Enrolling in a course',
  'Discussing exams', 'Planning a party', 'Asking for help', 'Offering help',
  'Making a reservation', 'Talking about the news', 'Discussing politics',
  'Talking about the environment', 'Giving an opinion', 'Agreeing and disagreeing',
  'Telling a story / anecdote', 'Expressing feelings', 'Solving a misunderstanding',
  'Borrowing / lending', 'Giving instructions', 'Making a complaint formally',
  'Talking about rules', 'Explaining a delay', 'Leaving a message with a receptionist',
  'Meeting new colleagues', 'Saying goodbye', 'Wishing luck', 'Small talk at a party',
];

// ── Helpers ─────────────────────────────────────────────────────
function timeAgo(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  const hours = Math.floor(mins / 60);
  if (hours > 0) return `${hours}h ago`;
  if (mins > 0) return `${mins}m ago`;
  return 'just now';
}

/** Parse a custom test ID into a human‑readable title */
function parseCustomTestId(testId: string): {
  wordType: string;
  topic: string;
  testType: string;
} | null {
  // Expected format: custom-{wordType}-{parent}-{child}-{testType}
  const parts = testId.split('-');
  if (parts.length < 5 || parts[0] !== 'custom') return null;
  // wordType is parts[1]
  // parent is parts[2]
  // child is parts[3] (we ignore for title)
  // testType is parts[4]
  return {
    wordType: parts[1],
    topic: parts[2],
    testType: parts[4],
  };
}

function formatCustomTitle(parsed: { wordType: string; topic: string; testType: string }): string {
  const typeLabels: Record<string, string> = {
    masculine: 'Masculine Nouns',
    feminine: 'Feminine Nouns',
    neuter: 'Neuter Nouns',
    adjective: 'Adjectives',
    adverb: 'Adverbs',
    verb: 'Verbs',
    preposition: 'Prepositions',
    conjunction: 'Conjunctions',
    pronoun: 'Pronouns',
  };
  const testTypeLabels: Record<string, string> = {
    german: 'German Writing',
    english: 'English Translation',
    pronounce: 'Pronunciation',
  };
  const wordTypeLabel = typeLabels[parsed.wordType] || parsed.wordType;
  const testTypeLabel = testTypeLabels[parsed.testType] || parsed.testType;
  const topicLabel = parsed.topic === 'all' ? 'All' : parsed.topic.charAt(0).toUpperCase() + parsed.topic.slice(1);
  return `Custom: ${wordTypeLabel} – ${topicLabel} (${testTypeLabel})`;
}

// ── Types for the merged test objects ──────────────────────────
type StatusFilter = 'all' | 'not-started' | 'paused' | 'completed';
type CategoryFilter = 'all' | 'Nouns' | 'Verbs' | 'Adverbs' | 'Adjectives' | 'Cases' | 'Sentences' | 'Other' | 'Custom';
type TypeFilter = 'all' | 'german' | 'english' | 'pronounce';

interface TestMeta {
  id: string;
  title: string;
  description?: string;
  lessonId: string;
  totalQuestions: number;    // 0 if unknown
  category: CategoryFilter;
  type: TypeFilter;
  status: StatusFilter;
  lastScore: number | null;
  isPaused: boolean;
  pausedSession?: any;
  answered: number;
  total: number;
  percent: number;
  lastWord?: string;
  pausedAt?: string;
  accuracy: number | null;
  isCustom: boolean;
}

// ── Component ───────────────────────────────────────────────────
interface TestsListInnerProps {
  profile: UserProfile;
}

const TestsListInner: React.FC<TestsListInnerProps> = ({ profile }) => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('not-started');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [topicFilter, setTopicFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  // ── Merge preset and custom tests ──────────────────────────
  const mergedTests = useMemo<TestMeta[]>(() => {
    const list: TestMeta[] = [];

    // Preset tests
    testSummaries.forEach(test => {
      const category = (CATEGORY_MAP[test.lessonId] || 'Other') as CategoryFilter;
      let type: TypeFilter = 'all';
      if (test.id.includes('german')) type = 'german';
      else if (test.id.includes('english')) type = 'english';
      else if (test.id.includes('pronounce')) type = 'pronounce';
      else if (test.id.includes('conjugation')) type = 'german';

      const attempts = profile.testHistory[test.id] || [];
      const lastScore = attempts.length > 0 ? attempts[attempts.length - 1].score : null;
      const pausedSession = profile.resumableTests?.[test.id];
      const isPaused = pausedSession !== undefined;
      const isCompleted = lastScore !== null;

      let status: StatusFilter = 'not-started';
      if (isPaused) status = 'paused';
      else if (isCompleted) status = 'completed';

      const total = test.totalQuestions ?? 0;
      let answered = 0;
      if (isPaused) {
        answered = Object.values(pausedSession.userAnswers ?? {}).filter(v => v !== undefined).length;
      } else if (isCompleted) {
        answered = total;
      }
      const percent = total > 0 ? (answered / total) * 100 : 0;

      list.push({
        id: test.id,
        title: test.title,
        description: test.description,
        lessonId: test.lessonId,
        totalQuestions: total,
        category,
        type,
        status,
        lastScore,
        isPaused,
        pausedSession,
        answered,
        total,
        percent,
        lastWord: pausedSession?.lastWord,
        pausedAt: pausedSession?.pausedAt,
        accuracy: isCompleted ? lastScore : null,
        isCustom: false,
      });
    });

    // Custom tests – collect unique IDs from both resumable and history
    const customIds = new Set<string>();
    Object.keys(profile.resumableTests || {}).forEach(id => {
      if (id.startsWith('custom-')) customIds.add(id);
    });
    Object.keys(profile.testHistory || {}).forEach(id => {
      if (id.startsWith('custom-')) customIds.add(id);
    });

    customIds.forEach(id => {
      const parsed = parseCustomTestId(id);
      const title = parsed ? formatCustomTitle(parsed) : id;
      const type: TypeFilter = parsed?.testType as TypeFilter || 'all';

      const pausedSession = profile.resumableTests?.[id];
      const attempts = profile.testHistory[id] || [];
      const lastScore = attempts.length > 0 ? attempts[attempts.length - 1].score : null;

      const isPaused = pausedSession !== undefined;
      const isCompleted = lastScore !== null;

      let status: StatusFilter = 'not-started';
      if (isPaused) status = 'paused';
      else if (isCompleted) status = 'completed';

      // We don't have totalQuestions for custom tests, set to 0 (unknown)
      let answered = 0;
      if (isPaused) {
        answered = Object.values(pausedSession.userAnswers ?? {}).filter(v => v !== undefined).length;
      }
      const total = 0; // unknown
      const percent = 0;

      list.push({
        id,
        title,
        description: '',
        lessonId: 'custom',
        totalQuestions: 0,
        category: 'Custom',
        type,
        status,
        lastScore,
        isPaused,
        pausedSession,
        answered,
        total,
        percent,
        lastWord: pausedSession?.lastWord,
        pausedAt: pausedSession?.pausedAt,
        accuracy: isCompleted ? lastScore : null,
        isCustom: true,
      });
    });

    return list;
  }, [profile]);

  // ── Apply filters ──────────────────────────────────────────
  const filteredTests = useMemo(() => {
    return mergedTests.filter(test => {
      if (statusFilter !== 'all' && test.status !== statusFilter) return false;
      if (categoryFilter !== 'all' && test.category !== categoryFilter) return false;
      if (typeFilter !== 'all' && test.type !== typeFilter) return false;
      return true;
    });
  }, [mergedTests, statusFilter, categoryFilter, typeFilter]);

  const activeFilterCount = [
    statusFilter !== 'all',
    categoryFilter !== 'all',
    typeFilter !== 'all',
  ].filter(Boolean).length;

  // ── Render ─────────────────────────────────────────────────
  return (
    <div className="tests-list-page">
      <h1>Tests</h1>

      {/* ── Status tabs ── */}
      <div className="status-tabs">
        {(['not-started', 'paused', 'completed'] as StatusFilter[]).map(status => (
          <button
            key={status}
            className={`status-tab ${statusFilter === status ? 'active' : ''}`}
            onClick={() => setStatusFilter(status)}
          >
            {status === 'not-started' ? 'Not Started' : status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* ── Filter toggle & bar ── */}
      <button
        className="filter-toggle-btn"
        onClick={() => setShowFilters(prev => !prev)}
      >
        {showFilters ? '▲ Hide Filters' : '▼ Filters'}
        {!showFilters && activeFilterCount > 0 && (
          <span className="filter-active-count"> ({activeFilterCount} active)</span>
        )}
      </button>

      {showFilters && (
        <div className="filter-bar">
          <div className="filter-group">
            <label htmlFor="category">Category</label>
            <select id="category" value={categoryFilter} onChange={e => setCategoryFilter(e.target.value as CategoryFilter)}>
              <option value="all">All</option>
              <option value="Nouns">Nouns</option>
              <option value="Verbs">Verbs</option>
              <option value="Adverbs">Adverbs</option>
              <option value="Adjectives">Adjectives</option>
              <option value="Cases">Cases</option>
              <option value="Sentences">Sentences</option>
              <option value="Custom">Custom</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="type">Type</label>
            <select id="type" value={typeFilter} onChange={e => setTypeFilter(e.target.value as TypeFilter)}>
              <option value="all">All</option>
              <option value="german">German Writing</option>
              <option value="english">English Translation</option>
              <option value="pronounce">Pronunciation</option>
            </select>
          </div>

          {categoryFilter === 'Sentences' && (
            <div className="filter-group">
              <label htmlFor="topic">Topic</label>
              <select id="topic" value={topicFilter} onChange={e => setTopicFilter(e.target.value)}>
                <option value="all">All Topics</option>
                {SENTENCE_TOPICS.map(topic => (
                  <option key={topic} value={topic}>{topic}</option>
                ))}
              </select>
            </div>
          )}
        </div>
      )}

      {/* ── Results list ── */}
      {filteredTests.length === 0 ? (
        <p className="no-results">No tests match your filters.</p>
      ) : (
        <div className="test-list">
          {filteredTests.map(test => (
            <div key={test.id} className={`test-list-item status-${test.status}`}>
              <div className="test-item-main">
                <span className={`badge badge-${test.status}`}>
                  {test.status === 'completed' ? '✓' : test.status === 'paused' ? '⏸' : '○'}
                </span>
                <div className="test-item-info">
                  <h3>{test.title}</h3>
                  {test.description && <p className="test-desc">{test.description}</p>}
                  <div className="test-item-tags">
                    <span className="tag-category">{test.category}</span>
                    {test.type !== 'all' && <span className="tag-type">{test.type}</span>}
                  </div>
                </div>
              </div>

              <div className="test-item-progress">
                {test.status === 'paused' && (
                  <>
                    <div className="mini-progress-test">
                      <div className="mini-progress-fill" style={{ width: `${test.percent}%` }} />
                    </div>
                    <span className="progress-text">
                      {test.answered} / {test.total > 0 ? test.total : '?'}
                    </span>
                  </>
                )}
                {test.status === 'completed' && test.accuracy != null && (
                  <span className="accuracy-text">Accuracy: {test.accuracy.toFixed(0)}%</span>
                )}
              </div>

              <div className="test-item-meta">
                {test.isPaused && (
                  <>
                    {test.pausedAt && <span>⏱ {timeAgo(test.pausedAt)}</span>}
                    {test.lastWord && <span>📖 {test.lastWord}</span>}
                  </>
                )}
              </div>

              <Link to={`/test/${test.id}`} className="test-action-btn">
                {test.status === 'paused' ? 'Resume' : test.status === 'completed' ? 'Retake' : 'Start'}
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const TestsList: React.FC = () => {
  const { profile } = useProfile();
  if (!profile) {
    return (
      <div className="dashboard">
        <p>Please log in to view tests.</p>
      </div>
    );
  }
  return <TestsListInner profile={profile} />;
};

export default TestsList;