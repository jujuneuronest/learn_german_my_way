import type { Lemma, NounForms } from '../../../types';

// ── Lazy‑load lemma files by part of speech ──────────
const lemmaModules = {
  masculine:    () => import('./1MascNouns400'),
  feminine:     () => import('./2FemNouns400'),
  neuter:       () => import('./3NeuNouns400'),
  adjectives:   () => import('./4Adjectives400'),
  adverbs:      () => import('./5Adverbs400'),
  verbs:        () => import('./6Verbs400'),
  prepositions: () => import('./7Prepositions'),
  conjunctions: () => import('./8Conjunctions'),
  pronouns:     () => import('./9Pronouns'),
} as const;

const cache = new Map<string, Lemma[]>();

export async function loadFile(key: keyof typeof lemmaModules): Promise<Lemma[]> {
  if (cache.has(key)) return cache.get(key)!;
  const mod = await lemmaModules[key]();
  const arr = Object.values(mod).find(Array.isArray) as Lemma[];
  cache.set(key, arr);
  return arr;
}

// ── Lemma lookup ──────────────────────────────────────
function fileKeysForLemma(lemmaText: string): (keyof typeof lemmaModules)[] {
  if (lemmaText.startsWith('der ')) return ['masculine'];
  if (lemmaText.startsWith('die ')) return ['feminine'];
  if (lemmaText.startsWith('das ')) return ['neuter'];
  // fallback – search all files
  return [
    'adjectives', 'adverbs', 'verbs', 'prepositions',
    'conjunctions', 'pronouns', 'masculine', 'feminine', 'neuter',
  ];
}

export async function getLemma(lemmaText: string): Promise<Lemma | null> {
  const files = fileKeysForLemma(lemmaText);
  for (const file of files) {
    const arr = await loadFile(file);
    const match = arr.find(l => l.lemma === lemmaText);
    if (match) return match.language ? match : { ...match, language: 'de' };
  }
  return null;
}

// ── Noun form helper ──────────────────────────────────
export function getNounFormSync(
  lemma: Lemma,
  caseName: string,
  number: 'singular' | 'plural'
): string | null {
  if (!lemma.nounForms) return null;
  const forms: NounForms = lemma.nounForms;
  const key = number === 'plural'
    ? `plural${capitalize(caseName)}`
    : caseName;
  return (forms as unknown as Record<string, string>)[key] ?? null;
}

function capitalize(s: string) { return s.charAt(0).toUpperCase() + s.slice(1); }

// ── Type → file key mapping ───────────────────────────
export function typeToFiles(type: string): (keyof typeof lemmaModules)[] {
  switch (type) {
    case 'masculine':   return ['masculine'];
    case 'feminine':    return ['feminine'];
    case 'neuter':      return ['neuter'];
    case 'adjective':   return ['adjectives'];
    case 'adverb':      return ['adverbs'];
    case 'verb':        return ['verbs'];
    case 'preposition': return ['prepositions'];
    case 'conjunction': return ['conjunctions'];
    case 'pronoun':     return ['pronouns'];
    default:            return [];
  }
}

// ── Filtering with topic / wordform / cefrLevel ──────
export async function filterLemmas(
  type: string,
  topic?: string,
  wordform?: string,
  cefrLevel?: string,        // ★ added
): Promise<Lemma[]> {
  const keys = typeToFiles(type);
  const results: Lemma[] = [];
  for (const key of keys) {
    const arr = await loadFile(key);
    results.push(...arr.filter(l => {
      if (topic && l.topic !== topic) return false;
      if (wordform && !l.wordform?.includes(wordform)) return false;
      if (cefrLevel && l.cefrLevel !== cefrLevel) return false;   // ★ filter by CEFR
      return true;
    }));
  }
  return results;
}

// ── Topic → wordform tree ────────────────────────────
/**
 * Returns a record where each key is a topic and the value is
 * a sorted list of wordform tags that appear in at least one
 * lemma belonging to that topic.
 */
export async function getTopicWordformTree(): Promise<Record<string, string[]>> {
  const allKeys = Object.keys(lemmaModules) as (keyof typeof lemmaModules)[];
  const topicWordformMap = new Map<string, Set<string>>();

  for (const key of allKeys) {
    const arr = await loadFile(key);
    for (const lemma of arr) {
      const topic = lemma.topic;
      const wf = lemma.wordform;
      if (!topic || !wf || wf.length === 0) continue;
      if (!topicWordformMap.has(topic)) {
        topicWordformMap.set(topic, new Set());
      }
      for (const tag of wf) {
        topicWordformMap.get(topic)!.add(tag);
      }
    }
  }

  const tree: Record<string, string[]> = {};
  for (const [topic, wordSet] of topicWordformMap.entries()) {
    tree[topic] = [...wordSet].sort();
  }
  return tree;
}

// ── Legacy compatibility (if still needed) ───────────
/** @deprecated Use getTopicWordformTree instead */
export async function getCategoryTree(): Promise<Record<string, string[]>> {
  return getTopicWordformTree();
}