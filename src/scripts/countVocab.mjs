import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..', '..');
const lemmasDir = path.join(projectRoot, 'src', 'data', 'de', 'lemmas');
const outputFile = path.join(projectRoot, 'src', 'data', 'totalVocabCount.ts');

const CEFR_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const FREQUENCIES = ['high', 'medium', 'low'];

// ── 1. Helper: find the object { … } containing a given position ──
function findEnclosingObject(content, pos) {
  let openIdx = -1;
  for (let i = pos; i >= 0; i--) {
    if (content[i] === '{') {
      openIdx = i;
      break;
    }
  }
  if (openIdx === -1) return '';

  let braceCount = 0;
  let closeIdx = -1;
  for (let i = openIdx; i < content.length; i++) {
    if (content[i] === '{') braceCount++;
    else if (content[i] === '}') {
      braceCount--;
      if (braceCount === 0) {
        closeIdx = i;
        break;
      }
    }
  }
  return closeIdx === -1 ? '' : content.slice(openIdx, closeIdx + 1);
}

// ── 2. Extract fields from an object block ──────────────
function field(block, name) {
  const re = new RegExp(`${name}:\\s*['"]([^'"]+)['"]`);
  const m = block.match(re);
  return m ? m[1] : null;
}

function optionalField(block, name) {
  return field(block, name) || undefined;
}

// ── 3. Process one file ────────────────────────────────
function processFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const entries = [];

  // Find every “lemma:” occurrence and get the enclosing object
  const lemmaRegex = /lemma:\s*['"]([^'"]+)['"]/g;
  let match;
  while ((match = lemmaRegex.exec(content)) !== null) {
    const lemmaText = match[1];
    const pos = match.index;
    const block = findEnclosingObject(content, pos);
    if (!block) continue;

    entries.push({
      lemma: lemmaText,
      english: field(block, 'english'),
      type: field(block, 'type'),
      gender: optionalField(block, 'gender'),
      cefrLevel: field(block, 'cefrLevel') || 'A1',
      frequency: field(block, 'frequency') || 'medium',
      fileName: path.basename(filePath),
    });
  }
  return entries;
}

// ── 4. Collect all entries ─────────────────────────────
console.log('🔍 Counting lemmas in', lemmasDir);
const files = fs.readdirSync(lemmasDir).filter(f => f.endsWith('.ts') && f !== 'index.ts');
const allEntries = [];

for (const file of files) {
  const entries = processFile(path.join(lemmasDir, file));
  allEntries.push(...entries);
  console.log(`  ${file}: ${entries.length} lemmas`);
}

// ── 5. Aggregate unique counts + CEFR breakdown ────────
const uniqueMap = new Map(); // key 'lemma::english'

const counts = {
  total: 0,
  noun: 0, verb: 0, adjective: 0, adverb: 0,
  preposition: 0, conjunction: 0, pronoun: 0,
  cefr: {},
};
for (const lvl of CEFR_LEVELS) {
  counts.cefr[lvl] = { total: 0 };
  for (const f of FREQUENCIES) counts.cefr[lvl][f] = 0;
}

const masculineLemmas = [];
const feminineLemmas = [];
const neuterLemmas = [];
const verbLemmas = [];
const adjectiveLemmas = [];
const adverbLemmas = [];
const prepositionLemmas = [];
const conjunctionLemmas = [];
const pronounLemmas = [];

const lemmaCefrMap = {};

for (const entry of allEntries) {
  const key = `${entry.lemma}::${entry.english}`;
  if (!uniqueMap.has(key)) {
    uniqueMap.set(key, { ...entry, files: [entry.fileName] });
  } else {
    uniqueMap.get(key).files.push(entry.fileName);
  }
}

const duplicates = [];
const uniqueEntries = [];
for (const [, record] of uniqueMap) {
  if (record.files.length > 1) duplicates.push(record);
  uniqueEntries.push(record);

  counts.total++;
  switch (record.type) {
    case 'noun': counts.noun++; break;
    case 'verb': counts.verb++; break;
    case 'adjective': counts.adjective++; break;
    case 'adverb': counts.adverb++; break;
    case 'preposition': counts.preposition++; break;
    case 'conjunction': counts.conjunction++; break;
    case 'pronoun': counts.pronoun++; break;
  }

  const lvl = record.cefrLevel || 'A1';
  const freq = record.frequency || 'medium';
  if (counts.cefr[lvl]) {
    counts.cefr[lvl].total++;
    if (counts.cefr[lvl][freq] !== undefined) counts.cefr[lvl][freq]++;
  }

  // lemma lists
  if (record.type === 'noun') {
    if (record.gender === 'masculine') masculineLemmas.push(record.lemma);
    else if (record.gender === 'feminine') feminineLemmas.push(record.lemma);
    else if (record.gender === 'neuter') neuterLemmas.push(record.lemma);
  } else if (record.type === 'verb') verbLemmas.push(record.lemma);
  else if (record.type === 'adjective') adjectiveLemmas.push(record.lemma);
  else if (record.type === 'adverb') adverbLemmas.push(record.lemma);
  else if (record.type === 'preposition') prepositionLemmas.push(record.lemma);
  else if (record.type === 'conjunction') conjunctionLemmas.push(record.lemma);
  else if (record.type === 'pronoun') pronounLemmas.push(record.lemma);

  if (record.lemma && record.cefrLevel) {
    lemmaCefrMap[record.lemma] = record.cefrLevel;
  }
}

// ── 6. Print duplicates ────────────────────────────────
if (duplicates.length > 0) {
  console.log('\n🔁 Duplicate lemmas (same German AND same English):');
  for (const dup of duplicates) {
    console.log(`  "${dup.lemma}" (${dup.english}) → ${dup.files.join(', ')}`);
  }
  console.log(`  (${duplicates.length} overlapping)\n`);
} else {
  console.log('\n✅ No duplicate lemmas found.\n');
}

// ── 7. Write output file ───────────────────────────────
function dedup(arr) { return [...new Set(arr)]; }

const lines = [
  '// Auto‑generated by scripts/countVocab.mjs',
  '// Do not edit manually',
  '',
  `export const NOUN_COUNT = ${counts.noun};`,
  `export const VERB_COUNT = ${counts.verb};`,
  `export const ADJECTIVE_COUNT = ${counts.adjective};`,
  `export const ADVERB_COUNT = ${counts.adverb};`,
  `export const PREPOSITION_COUNT = ${counts.preposition};`,
  `export const CONJUNCTION_COUNT = ${counts.conjunction};`,
  `export const PRONOUN_COUNT = ${counts.pronoun};`,
  '',
  `export const CEFR_BREAKDOWN = {`,
];
for (const lvl of CEFR_LEVELS) {
  lines.push(`  ${lvl}: {`);
  lines.push(`    total: ${counts.cefr[lvl].total},`);
  for (const f of FREQUENCIES) {
    lines.push(`    ${f}: ${counts.cefr[lvl][f]},`);
  }
  lines.push(`  },`);
}
lines.push(`};`, '');

lines.push(`export const MASCULINE_LEMMAS = ${JSON.stringify(dedup(masculineLemmas))};`);
lines.push(`export const FEMININE_LEMMAS  = ${JSON.stringify(dedup(feminineLemmas))};`);
lines.push(`export const NEUTER_LEMMAS    = ${JSON.stringify(dedup(neuterLemmas))};`);
lines.push(`export const VERB_LEMMAS      = ${JSON.stringify(dedup(verbLemmas))};`);
lines.push(`export const ADJECTIVE_LEMMAS = ${JSON.stringify(dedup(adjectiveLemmas))};`);
lines.push(`export const ADVERB_LEMMAS    = ${JSON.stringify(dedup(adverbLemmas))};`);
lines.push(`export const PREPOSITION_LEMMAS = ${JSON.stringify(dedup(prepositionLemmas))};`);
lines.push(`export const CONJUNCTION_LEMMAS = ${JSON.stringify(dedup(conjunctionLemmas))};`);
lines.push(`export const PRONOUN_LEMMAS    = ${JSON.stringify(dedup(pronounLemmas))};`);
lines.push('');
lines.push(`export const LEMMA_CEFR_MAP: Record<string, string> = ${JSON.stringify(lemmaCefrMap, null, 2)};`);

const content = lines.join('\n') + '\n';
fs.writeFileSync(outputFile, content, 'utf8');

console.log(`\n✅ Wrote stats to ${outputFile}`);
console.log(`   Total unique: ${counts.total}`);
console.log(`   Nouns: ${counts.noun} (M:${masculineLemmas.length} F:${feminineLemmas.length} N:${neuterLemmas.length})`);
console.log(`   Verbs: ${counts.verb}`);
console.log(`   Adjectives: ${counts.adjective}`);
console.log(`   Adverbs: ${counts.adverb}`);
console.log(`   Prepositions: ${counts.preposition}`);
console.log(`   Conjunctions: ${counts.conjunction}`);
console.log(`   Pronouns: ${counts.pronoun}`);

process.exit(0);