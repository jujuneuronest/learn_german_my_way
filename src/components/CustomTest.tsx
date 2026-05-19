import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../contexts/ProfileContext';
import { getCategoryTree } from '../data/de/lemmas';
import { generateCustomTest } from '../data/de';

const CEFR_LEVELS = [
  { value: '', label: 'All Levels' },
  { value: 'A1', label: 'A1' },
  { value: 'A2', label: 'A2' },
  { value: 'B1', label: 'B1' },
  { value: 'B2', label: 'B2' },
  { value: 'C1', label: 'C1' },
];

const WORD_TYPES = [
  { value: 'masculine', label: 'Masculine Nouns' },
  { value: 'feminine',  label: 'Feminine Nouns' },
  { value: 'neuter',    label: 'Neuter Nouns' },
  { value: 'adjective', label: 'Adjectives' },
  { value: 'adverb',    label: 'Adverbs' },
  { value: 'verb',      label: 'Verbs' },
  { value: 'preposition', label: 'Prepositions' },
  { value: 'conjunction', label: 'Conjunctions' },
  { value: 'pronoun',    label: 'Pronouns' },
];

const TEST_TYPES = [
  { value: 'german',   label: 'German Writing' },
  { value: 'english',  label: 'English Translation' },
  { value: 'pronounce', label: 'Pronunciation' },
] as const;

function isActualWordform(tag: string): boolean {
  const explicit = new Set([
    '-chen', '-lein', '-ung', '-heit', '-keit', '-schaft', '-ei', '-tät',
    '-ur', '-ment', '-um', '-ium', '-nis', '-tum', '-zeug', '-werk',
    '-ling', '-ismus', '-ant', '-ent', '-ist', '-ik', '-ie', '-ei',
    '-ieren', '-eln', '-ern', '-ig', '-lich', '-isch', '-bar', '-haft',
    '-los', '-voll', '-sam', '-weise', '-halber', '-seits', '-dings',
    '-wärts',
    'ge-', 'be-', 'ver-', 'ent-', 'er-', 'zer-',
    'modal-verb', 'modal-particle', 'n-declension',
    'substantivized-infinitive', 'personal-pronoun',
    'reflexive-pronoun', 'possessive-determiner',
    'demonstrative-determiner', 'indefinite-determiner',
    'interrogative-determiner', 'indefinite-pronoun',
    'pronominal-adverb', 'auxiliary',
    'prefix-verb', 'verb-suffix', 'noun-suffix', 'adjective-suffix',
    'plural-only', 'uncountable', 'collective', 'diminutive',
  ]);
  if (tag.startsWith('-') || explicit.has(tag)) return true;
  if (tag.startsWith('prefix-')) return true;
  return false;
}

function capitalizeFirst(s: string) {
  if (!s) return s;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const CustomTestInner: React.FC = () => {
  const navigate = useNavigate();
  const [cefrLevel, setCefrLevel] = useState('');   // empty string = all levels
  const [wordType, setWordType] = useState('masculine');
  const [topic, setTopic] = useState('');
  const [wordform, setWordform] = useState('');
  const [testType, setTestType] = useState<'german' | 'english' | 'pronounce'>('german');
  const [categoryTree, setCategoryTree] = useState<Record<string, string[]>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getCategoryTree().then(setCategoryTree);
  }, []);

  const topics = useMemo(() => {
    const raw = Object.keys(categoryTree);
    raw.sort();
    return raw.map(key => ({
      value: key,
      label: capitalizeFirst(key),
    }));
  }, [categoryTree]);

  const showWordform = topic === 'grammar';
  const allWordforms = showWordform ? (categoryTree['grammar'] || []) : [];
  const displayedWordforms = useMemo(() => {
    if (!showWordform) return [];
    return allWordforms.filter(isActualWordform);
  }, [showWordform, allWordforms]);

  const handleStart = async () => {
    setLoading(true);
    setError('');
    try {
      const testId = await generateCustomTest({
        wordType,
        parent: topic || undefined,
        child: wordform || undefined,
        testType,
        cefrLevel: cefrLevel || undefined,   // pass CEFR level
      });
      if (testId) {
        navigate(`/test/${testId}`);
      } else {
        setError('No words match your selection. Try adjusting the filters.');
      }
    } catch (err) {
      setError('Could not generate test. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="custom-test-page">
      <h1>Custom Test</h1>
      <div className="filter-bar" style={{ position: 'static' }}>
        {/* CEFR Level filter – first in order */}
        <div className="filter-group">
          <label>CEFR Level</label>
          <select value={cefrLevel} onChange={e => setCefrLevel(e.target.value)}>
            {CEFR_LEVELS.map(lvl => (
              <option key={lvl.value} value={lvl.value}>{lvl.label}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Word Type</label>
          <select value={wordType} onChange={e => setWordType(e.target.value)}>
            {WORD_TYPES.map(wt => (
              <option key={wt.value} value={wt.value}>{wt.label}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Topic</label>
          <select
            value={topic}
            onChange={e => {
              setTopic(e.target.value);
              setWordform('');
            }}
          >
            <option value="">All</option>
            {topics.map(t => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>

        {showWordform && displayedWordforms.length > 0 && (
          <div className="filter-group">
            <label>Wordform</label>
            <select value={wordform} onChange={e => setWordform(e.target.value)}>
              <option value="">All grammar wordforms</option>
              {displayedWordforms.map(w => (
                <option key={w} value={w}>{w}</option>
              ))}
            </select>
          </div>
        )}

        <div className="filter-group">
          <label>Test Type</label>
          <select value={testType} onChange={e => setTestType(e.target.value as any)}>
            {TEST_TYPES.map(tt => (
              <option key={tt.value} value={tt.value}>{tt.label}</option>
            ))}
          </select>
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}

      {showWordform && wordform && (
        <p className="filter-hint">
          💡 If no words are found, try changing the <strong>Word Type</strong> –{' '}
          many grammar forms are specific to certain parts of speech.
        </p>
      )}

      <button
        className="start-test-btn"
        onClick={handleStart}
        disabled={loading}
        style={{ marginTop: '20px' }}
      >
        {loading ? 'Generating...' : 'Start Test'}
      </button>
    </div>
  );
};

const CustomTest: React.FC = () => {
  const { profile } = useProfile();
  if (!profile) {
    return (
      <div className="dashboard">
        <p>Please log in to create custom tests.</p>
      </div>
    );
  }
  return <CustomTestInner />;
};

export default CustomTest;