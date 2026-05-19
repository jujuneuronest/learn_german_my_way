import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { useProfile, PROFILE_SERVER_BASE } from '../contexts/ProfileContext';
import { loadFile } from '../data/de/lemmas';
import type { Lemma } from '../types';
import JourneyStep from './JourneyStep';
import type { JourneyProgress } from '../contexts/ProfileContext';
import type { QuestionResult } from './TestFlow';
import '../styles/Journey.css';

/* ── Types ─────────────────────────────────── */
interface JourneyConfig {
  id: string;
  label: string;
  cefrLevel: string;
  wordsPerStep: number;
  sections?: JourneySection[];       // ★ optional custom sections
}

interface JourneyStepConfig {
  id: string;
  type: 'learn' | 'test';
  title: string;
  filter: { lemmas: string[] };
}

interface JourneySection {
  id: string;
  label: string;
  steps: JourneyStepConfig[];
}

/* ── Topic ordering ────────────────────────── */
const TOPIC_ORDER = [
  'people', 'social', 'food', 'clothing', 'body', 'daily-routine',
  'time', 'household', 'transport', 'place', 'weather', 'nature',
  'animal', 'communication', 'cognition', 'emotion', 'sensory',
  'degree', 'measurement', 'number', 'colour', 'direction', 'language',
  'noun', 'verb', 'adjective', 'preposition', 'adverb', 'conjunction', 'pronoun'
];

/* ── Dynamic step builder ──────────────────── */
async function buildJourneySections(
  cefrLevel: string,
  wordsPerStep: number
): Promise<JourneySection[]> {
  const allFiles = [
    'masculine', 'feminine', 'neuter', 'adjectives', 'adverbs',
    'verbs', 'prepositions', 'conjunctions', 'pronouns',
  ] as const;

  const allLemmas: Lemma[] = [];
  for (const key of allFiles) {
    const arr = await loadFile(key);
    allLemmas.push(...arr.filter(l => l.cefrLevel === cefrLevel));
  }

  const topicGroups = new Map<string, Lemma[]>();
  const grammarGroups = new Map<string, Lemma[]>();

  for (const lemma of allLemmas) {
    if (lemma.topic) {
      if (!topicGroups.has(lemma.topic)) topicGroups.set(lemma.topic, []);
      topicGroups.get(lemma.topic)!.push(lemma);
    } else {
      const isGrammar = ['noun', 'verb', 'adjective', 'preposition', 'adverb', 'conjunction', 'pronoun'].includes(lemma.type);
      if (isGrammar) {
        if (!grammarGroups.has(lemma.type)) grammarGroups.set(lemma.type, []);
        grammarGroups.get(lemma.type)!.push(lemma);
      } else {
        if (!topicGroups.has('other')) topicGroups.set('other', []);
        topicGroups.get('other')!.push(lemma);
      }
    }
  }

  const freqOrder: Record<string, number> = { high: 0, medium: 1, low: 2 };
  const sections: JourneySection[] = [];

  for (const topic of TOPIC_ORDER.filter(t => !['noun','verb','adjective','preposition','adverb','conjunction','pronoun'].includes(t))) {
    const group = topicGroups.get(topic);
    if (!group || group.length === 0) continue;
    const sorted = group.sort((a, b) => (freqOrder[a.frequency] ?? 2) - (freqOrder[b.frequency] ?? 2) || a.lemma.localeCompare(b.lemma));
    const steps = createStepPairs(sorted, topic, wordsPerStep);
    sections.push({ id: `${cefrLevel}-${topic}`, label: capitalizeTopic(topic), steps });
    topicGroups.delete(topic);
  }
  for (const [topic, lemmas] of topicGroups.entries()) {
    const sorted = lemmas.sort((a, b) => a.lemma.localeCompare(b.lemma));
    sections.push({ id: `${cefrLevel}-${topic}`, label: capitalizeTopic(topic), steps: createStepPairs(sorted, topic, wordsPerStep) });
  }
  for (const type of ['noun', 'verb', 'adjective', 'preposition', 'adverb', 'conjunction', 'pronoun']) {
    const group = grammarGroups.get(type);
    if (!group || group.length === 0) continue;
    const sorted = group.sort((a, b) => (freqOrder[a.frequency] ?? 2) - (freqOrder[b.frequency] ?? 2) || a.lemma.localeCompare(b.lemma));
    const steps = createStepPairs(sorted, capitalizeType(type), wordsPerStep);
    sections.push({ id: `${cefrLevel}-grammar-${type}`, label: `Grammar – ${capitalizeType(type)}`, steps });
  }
  return sections;
}

function capitalizeTopic(t: string) { return t.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' '); }
function capitalizeType(t: string) { return t[0].toUpperCase() + t.slice(1) + 's'; }

function createStepPairs(lemmas: Lemma[], base: string, wordsPerStep: number): JourneyStepConfig[] {
  const steps: JourneyStepConfig[] = [];
  let idx = 1;
  for (let i = 0; i < lemmas.length; i += wordsPerStep) {
    const chunk = lemmas.slice(i, i + wordsPerStep).map(l => l.lemma);
    const slug = base.replace(/\s+/g, '-').toLowerCase();
    steps.push({ id: `${slug}-learn-${idx}`, type: 'learn', title: `Learn: ${base}`, filter: { lemmas: chunk } });
    steps.push({ id: `${slug}-test-${idx}`, type: 'test', title: `Test: ${base}`, filter: { lemmas: chunk } });
    idx++;
  }
  return steps;
}

/* ── Component ────────────────────────────── */
const Journey: React.FC = () => {
  const { profile, updateJourneyProgress } = useProfile();
  const [configs, setConfigs] = useState<Record<string, JourneyConfig>>({});
  const [activeJourneyId, setActiveJourneyId] = useState<string | null>(null);
  const [sections, setSections] = useState<JourneySection[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${PROFILE_SERVER_BASE}/journeys`)
      .then(r => r.json())
      .then(data => {
        setConfigs(data);
        const firstId = profile?.journeyProgress
          ? Object.keys(profile.journeyProgress).find(id => data[id]) || 'A1-journey'
          : 'A1-journey';
        setActiveJourneyId(firstId);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!activeJourneyId || !configs[activeJourneyId]) return;
    const cfg = configs[activeJourneyId];
    let cancelled = false;
    setLoading(true);

    const loadSections = async () => {
      // Use stored custom sections if present
      if (cfg.sections && cfg.sections.length > 0) {
        return cfg.sections;
      }
      // Otherwise auto‑generate
      return buildJourneySections(cfg.cefrLevel, cfg.wordsPerStep);
    };

    loadSections()
      .then(secs => {
        if (!cancelled) {
          setSections(secs);
          setLoading(false);
        }
      });

    return () => { cancelled = true; };
  }, [activeJourneyId, configs]);

  const progress: JourneyProgress = useMemo(() => {
    const stored = activeJourneyId ? profile?.journeyProgress?.[activeJourneyId] : undefined;
    return {
      journeyId: stored?.journeyId || activeJourneyId || '',
      completedSteps: stored?.completedSteps || [],
      incorrectWords: stored?.incorrectWords || {},
      reviewQueue: stored?.reviewQueue || [],
      questionResults: stored?.questionResults || {},
    };
  }, [profile, activeJourneyId]);

  const reviewSteps: JourneyStepConfig[] = useMemo(() => {
    if (progress.reviewQueue.length === 0) return [];
    return [{
      id: 'review-dynamic',
      type: 'test',
      title: `Review (${progress.reviewQueue.length} words)`,
      filter: { lemmas: [...progress.reviewQueue] },
    }];
  }, [progress.reviewQueue]);

  const handleStepComplete = useCallback(
    (stepId: string, stepType: 'learn' | 'test', _words: string[], results?: { correct: string[]; incorrect: string[]; questionResults?: QuestionResult[] }) => {
      if (!activeJourneyId) return;
      const updated: JourneyProgress = { ...progress };

      if (!updated.completedSteps.includes(stepId)) {
        updated.completedSteps = [...updated.completedSteps, stepId];
      }

      if (stepType === 'test' && results) {
        updated.incorrectWords = { ...updated.incorrectWords, [stepId]: results.incorrect };
        if (results.questionResults) {
          updated.questionResults = { ...updated.questionResults, [stepId]: results.questionResults };
        }
        let newQueue = [...updated.reviewQueue];
        if (stepId === 'review-dynamic') {
          newQueue = newQueue.filter(w => !results.correct.includes(w));
        } else {
          results.incorrect.forEach(w => { if (!newQueue.includes(w)) newQueue.push(w); });
        }
        updated.reviewQueue = newQueue;
      }

      updateJourneyProgress(activeJourneyId, updated);
    },
    [activeJourneyId, progress, updateJourneyProgress]
  );

  const handleLevelChange = (journeyId: string) => {
    setActiveJourneyId(journeyId);
  };

  if (!profile) return <div className="dashboard"><p>Please log in to view your journey.</p></div>;
  if (loading || !activeJourneyId) return <div className="journey-loading">Loading…</div>;
  if (!configs[activeJourneyId]) return <div className="journey-error">No journey found for this level.</div>;

  const allSteps = sections.flatMap(sec => sec.steps);
  const unlockedMap = new Map<string, boolean>();
  let prevUnlocked = true;
  for (const step of allSteps) {
    unlockedMap.set(step.id, prevUnlocked);
    if (!progress.completedSteps.includes(step.id)) prevUnlocked = false;
  }

  return (
    <div className="journey">
      <div className="journey-header">
        <h1>{configs[activeJourneyId].label}</h1>
        <select value={activeJourneyId} onChange={e => handleLevelChange(e.target.value)}>
          {Object.keys(configs).map(id => (
            <option key={id} value={id}>{id}</option>
          ))}
        </select>
      </div>

      <div className="pathway">
        {sections.map(section => (
          <div key={section.id} className="path-section">
            <h2 className="section-header">{section.label}</h2>
            <div className="path-timeline">
              {section.steps.map((step, idx) => {
                const isUnlocked = unlockedMap.get(step.id) ?? (idx === 0);
                const isCompleted = progress.completedSteps.includes(step.id);
                return (
                  <JourneyStep
                    key={step.id}
                    step={step}
                    unlocked={isUnlocked}
                    completed={isCompleted}
                    words={step.filter.lemmas}
                    onComplete={results => handleStepComplete(step.id, step.type, step.filter.lemmas, results)}
                    questionResults={progress.questionResults?.[step.id]}
                    incorrectWords={progress.incorrectWords?.[step.id]}
                    activeJourneyId={activeJourneyId || ''}
                  />
                );
              })}
            </div>
          </div>
        ))}
        {reviewSteps.length > 0 && (
          <div className="path-section review-section">
            <h2 className="section-header">🔁 Review Needed</h2>
            <div className="path-timeline">
              {reviewSteps.map(step => (
                <JourneyStep
                  key={step.id}
                  step={step}
                  unlocked={true}
                  completed={false}
                  words={step.filter.lemmas}
                  onComplete={results => handleStepComplete(step.id, step.type, [], results)}
                  questionResults={undefined}
                  incorrectWords={[]}
                  activeJourneyId={activeJourneyId || ''}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Journey;