import React, { useState, useEffect, useCallback } from 'react';
import { useProfile, PROFILE_SERVER_BASE } from '../contexts/ProfileContext';
import { loadFile } from '../data/de/lemmas';
import type { Lemma } from '../types';
import '../styles/AdminDashboard.css';

interface JourneyConfig {
  id: string;
  label: string;
  cefrLevel: string;
  wordsPerStep: number;
  sections?: JourneySection[];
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

interface JourneyConfigsMap {
  [key: string]: JourneyConfig;
}

/* ── Dynamic section builder (same as Journey.tsx) ── */
const TOPIC_ORDER = [
  'people', 'social', 'food', 'clothing', 'body', 'daily-routine',
  'time', 'household', 'transport', 'place', 'weather', 'nature',
  'animal', 'communication', 'cognition', 'emotion', 'sensory',
  'degree', 'measurement', 'number', 'colour', 'direction', 'language',
  'noun', 'verb', 'adjective', 'preposition', 'adverb', 'conjunction', 'pronoun'
];

function capitalizeTopic(t: string) { return t.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' '); }
function capitalizeType(t: string) { return t[0].toUpperCase() + t.slice(1) + 's'; }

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

const AdminDashboard: React.FC = () => {
  const { username, isAdmin, password } = useProfile();
  const [configs, setConfigs] = useState<JourneyConfigsMap>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editJson, setEditJson] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    fetch(`${PROFILE_SERVER_BASE}/journeys`)
      .then(r => r.json())
      .then(data => setConfigs(data))
      .catch(console.error);
  }, []);

  const handleEdit = useCallback(async (id: string) => {
    setEditingId(id);
    setError('');
    setSuccessMsg('');

    const config = configs[id];
    // If the config already has sections, use them. Otherwise, auto‑generate.
    let sectionsToShow = config.sections;
    if (!sectionsToShow || sectionsToShow.length === 0) {
      // Auto‑generate the sections for preview
      sectionsToShow = await buildJourneySections(config.cefrLevel, config.wordsPerStep);
    }

    const fullConfig = {
      ...config,
      sections: sectionsToShow,
    };
    setEditJson(JSON.stringify(fullConfig, null, 2));
  }, [configs]);

  const handleSave = useCallback(async () => {
    setError('');
    setSuccessMsg('');

    let parsed: JourneyConfig;
    try {
      parsed = JSON.parse(editJson);
    } catch (e) {
      setError('Invalid JSON: ' + (e as Error).message);
      return;
    }

    if (!parsed.id || !parsed.label || !parsed.cefrLevel || !parsed.wordsPerStep) {
      setError('Missing required fields: id, label, cefrLevel, wordsPerStep');
      return;
    }

    // Ensure sections is either an array or omitted
    const cleanedConfig: JourneyConfig = {
      id: parsed.id,
      label: parsed.label,
      cefrLevel: parsed.cefrLevel,
      wordsPerStep: parsed.wordsPerStep,
      sections: parsed.sections || [],
    };

    const updatedConfigs = { ...configs, [parsed.id]: cleanedConfig };
    setConfigs(updatedConfigs);

    if (!username || !password) {
      setError('You must be logged in to save.');
      setConfigs(configs);
      return;
    }

    setSaving(true);
    try {
      const response = await fetch(
        `${PROFILE_SERVER_BASE}/journeys?user=${encodeURIComponent(username)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Profile-Password': password,
          },
          body: JSON.stringify(updatedConfigs),
        }
      );

      if (!response.ok) {
        const err = await response.json().catch(() => ({ error: 'Save failed' }));
        throw new Error(err.error || 'Save failed');
      }

      setSuccessMsg('Saved successfully!');
      setEditingId(null);
    } catch (e: any) {
      setError(e.message || 'Failed to save');
      setConfigs(configs);
    } finally {
      setSaving(false);
    }
  }, [editJson, configs, username, password]);

  if (!isAdmin) {
    return (
      <div className="dashboard">
        <p>Access denied. Admin only.</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>

      <section className="admin-section">
        <h2>Journey Configurations</h2>
        <p>Edit the full journey structure. You can see the auto‑generated steps and modify them.</p>

        <div className="journey-config-list">
          {Object.entries(configs).map(([id, config]) => (
            <div key={id} className="config-item">
              <div className="config-info">
                <strong>{config.label}</strong> ({id}) — CEFR: {config.cefrLevel}, Words per step: {config.wordsPerStep}
              </div>
              <button className="btn-primary" onClick={() => handleEdit(id)}>
                Edit JSON
              </button>
            </div>
          ))}
        </div>

        {editingId && (
          <div className="modal-overlay" onClick={() => setEditingId(null)}>
            <div className="modal-content admin-editor-modal" onClick={e => e.stopPropagation()}>
              <h3>Editing: {editingId}</h3>
              <textarea
                className="json-editor"
                value={editJson}
                onChange={e => setEditJson(e.target.value)}
                rows={20}
                spellCheck={false}
              />
              {error && <div className="error-message">{error}</div>}
              {successMsg && <div className="success-message">{successMsg}</div>}
              <div className="modal-actions">
                <button className="btn-secondary" onClick={() => setEditingId(null)}>Cancel</button>
                <button className="btn-primary" onClick={handleSave} disabled={saving}>
                  {saving ? 'Saving…' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default AdminDashboard;