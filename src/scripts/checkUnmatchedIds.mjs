import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..', '..');
const lemmasDir = path.join(projectRoot, 'src', 'data', 'de', 'lemmas');
const inputCsv = path.join(projectRoot, 'not_matched.csv');
const mismatchCsv = path.join(projectRoot, 'english_mismatch.csv');
const missingCsv = path.join(projectRoot, 'truly_missing.csv');
const alreadyOkCsv = path.join(projectRoot, 'already_ok.csv');

// ── 1. Parse CSV – extract all rows, keep unique by German lowercase ──
function parseCSV(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split(/\r?\n/).filter(Boolean);
  if (lines.length < 2) return { rows: [], uniqueMap: new Map() };

  const header = lines[0].split(',');
  const germanIdx = header.findIndex(h => h.trim() === 'German');
  const englishIdx = header.findIndex(h => h.trim() === 'English');
  const levelIdx = header.findIndex(h => h.trim() === 'Level');
  if (germanIdx === -1 || englishIdx === -1 || levelIdx === -1) {
    console.error('CSV must contain German, English, Level columns');
    process.exit(1);
  }

  const rows = [];
  const uniqueMap = new Map(); // key = german lowercase → { german, english, level }
  for (let i = 1; i < lines.length; i++) {
    const cols = parseCSVLine(lines[i]);
    if (cols.length <= Math.max(germanIdx, englishIdx, levelIdx)) continue;
    const german = (cols[germanIdx] || '').trim();
    const english = (cols[englishIdx] || '').trim();
    const level = (cols[levelIdx] || '').trim();
    if (german && english && level) {
      const row = { german, english, level };
      rows.push(row);
      const key = german.toLowerCase();
      if (!uniqueMap.has(key)) uniqueMap.set(key, row);
    }
  }
  return { rows, uniqueMap };
}

function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (const ch of line) {
    if (ch === '"') { inQuotes = !inQuotes; }
    else if (ch === ',' && !inQuotes) { result.push(current.trim()); current = ''; }
    else { current += ch; }
  }
  result.push(current.trim());
  return result;
}

// ── 2. Build lemma ID → English map from lemma files ──
function buildLemmaEnglishMap() {
  const map = new Map();
  const files = fs.readdirSync(lemmasDir).filter(f => f.endsWith('.ts') && f !== 'index.ts');
  for (const file of files) {
    const content = fs.readFileSync(path.join(lemmasDir, file), 'utf-8');
    const idRegex = /id:\s*['"]([^'"]+)['"]/g;
    let idMatch;
    while ((idMatch = idRegex.exec(content)) !== null) {
      const id = idMatch[1].trim().toLowerCase();
      const pos = idMatch.index;
      let openIdx = -1;
      for (let j = pos; j >= 0; j--) {
        if (content[j] === '{') { openIdx = j; break; }
      }
      if (openIdx === -1) continue;
      let braceCount = 0;
      let closeIdx = -1;
      for (let j = openIdx; j < content.length; j++) {
        if (content[j] === '{') braceCount++;
        else if (content[j] === '}') {
          braceCount--;
          if (braceCount === 0) { closeIdx = j; break; }
        }
      }
      if (closeIdx === -1) continue;
      const block = content.slice(openIdx, closeIdx + 1);
      const englishMatch = block.match(/english:\s*['"]([^'"]+)['"]/);
      if (englishMatch && !map.has(id)) {
        // Store the English as‑is (for output), but comparisons will be case‑insensitive
        map.set(id, englishMatch[1].trim());
      }
    }
  }
  return map;
}

// ── 3. Main ─────────────────────────────────────────
const { rows, uniqueMap } = parseCSV(inputCsv);
console.log(`📋 Loaded ${rows.length} rows (${uniqueMap.size} unique German words)`);

const lemmaEnglishMap = buildLemmaEnglishMap();
console.log(`📖 Found ${lemmaEnglishMap.size} unique lemma IDs`);

let uniqueMatchingId = 0;
let uniqueTrulyMissing = 0;

const mismatches = [];       // ID matches, English differs (case‑insensitive)
const alreadyOk = [];        // ID matches, English also matches
const trulyMissingRows = [];

for (const [germanLower, row] of uniqueMap.entries()) {
  if (lemmaEnglishMap.has(germanLower)) {
    uniqueMatchingId++;
    const lemmaEnglish = lemmaEnglishMap.get(germanLower);
    // Case‑insensitive comparison
    if (lemmaEnglish.toLowerCase() !== row.english.toLowerCase()) {
      mismatches.push({
        id: row.german,
        englishCsv: row.english,
        englishLemma: lemmaEnglish,
        level: row.level,
      });
    } else {
      alreadyOk.push({
        id: row.german,
        englishCsv: row.english,
        englishLemma: lemmaEnglish,
        level: row.level,
      });
    }
  } else {
    uniqueTrulyMissing++;
    trulyMissingRows.push(row);
  }
}

console.log(`\n${uniqueMatchingId} of the unmatched words have matching IDs in the lemma files.`);
console.log(`${uniqueTrulyMissing} are truly missing.`);
if (alreadyOk.length > 0) {
  console.log(`(${alreadyOk.length} of the matched ones also have the correct English – no changes needed)`);
}

// ── 4. Write output files ──────────────────────────
function writeCsv(filePath, columns, data) {
  const header = columns.join(',');
  const lines = data.map(row => columns.map(c => `"${row[c]}"`).join(','));
  fs.writeFileSync(filePath, header + '\n' + lines.join('\n') + '\n', 'utf-8');
}

if (alreadyOk.length > 0) {
  writeCsv(alreadyOkCsv, ['id', 'englishCsv', 'englishLemma', 'level'], alreadyOk);
  console.log(`\n✅ ${alreadyOk.length} already‑correct entries → already_ok.csv`);
}

if (mismatches.length > 0) {
  writeCsv(mismatchCsv, ['id', 'englishCsv', 'englishLemma', 'level'], mismatches);
  console.log(`🔀 ${mismatches.length} English mismatches (case‑insensitive) → english_mismatch.csv`);
} else {
  console.log('✅ No English mismatches found.');
}

if (trulyMissingRows.length > 0) {
  writeCsv(missingCsv, ['german', 'english', 'level'], trulyMissingRows);
  console.log(`❌ ${trulyMissingRows.length} truly missing → truly_missing.csv`);
} else {
  console.log('✅ All words exist as IDs.');
}