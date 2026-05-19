import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..', '..');
const lemmasDir = path.join(projectRoot, 'src', 'data', 'de', 'lemmas');
const csvPath = path.join(projectRoot, 'A2_B2_Levels.csv');
const notMatchedPath = path.join(projectRoot, 'not_matched.csv');
const backupRoot = path.join(projectRoot, '..', `lemmas_backup_${Date.now()}`);

// ── Backup ──────────────────────────────────────────
console.log(`📦 Backing up lemmas to ${backupRoot}`);
fs.cpSync(lemmasDir, backupRoot, { recursive: true });

// ── Parse CSV – Map key = "id::english" (both lowercase) ──
function parseCSV(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split(/\r?\n/).filter(Boolean);
  if (lines.length === 0) return new Map();

  const header = lines[0].split(',');
  const germanIdx = header.findIndex(h => h.trim() === 'German');
  const englishIdx = header.findIndex(h => h.trim() === 'English');
  const levelIdx = header.findIndex(h => h.trim() === 'Level');

  if (germanIdx === -1 || englishIdx === -1 || levelIdx === -1) {
    console.error('CSV header must contain German, English, Level columns');
    process.exit(1);
  }

  const map = new Map();
  for (let i = 1; i < lines.length; i++) {
    const cols = parseCSVLine(lines[i]);
    if (cols.length <= Math.max(germanIdx, englishIdx, levelIdx)) continue;
    const german = (cols[germanIdx] || '').trim();
    const english = (cols[englishIdx] || '').trim();
    const level = (cols[levelIdx] || '').trim();
    if (german && english && level) {
      // Key: lowercase German + lowercase English
      const key = `${german.toLowerCase()}::${english.toLowerCase()}`;
      map.set(key, { level, german, english });
    }
  }
  return map;
}

function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (const ch of line) {
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

const csvEntries = parseCSV(csvPath);
const matchedKeys = new Set();
console.log(`📋 Loaded ${csvEntries.size} entries from CSV\n`);

// ── Helpers ─────────────────────────────────────────
function extractEnclosingBlockLines(lines, startLineIdx) {
  let openIdx = -1;
  for (let i = startLineIdx; i >= 0; i--) {
    if (lines[i].includes('{')) { openIdx = i; break; }
  }
  if (openIdx === -1) return { start: -1, end: -1 };

  let braceCount = 0;
  let closeIdx = -1;
  for (let i = openIdx; i < lines.length; i++) {
    for (const ch of lines[i]) {
      if (ch === '{') braceCount++;
      else if (ch === '}') {
        braceCount--;
        if (braceCount === 0) { closeIdx = i; break; }
      }
    }
    if (closeIdx !== -1) break;
  }
  return { start: openIdx, end: closeIdx };
}

function replaceProperty(lines, start, end, propName, newValue) {
  const regex = new RegExp(`^(\\s*${propName}:\\s*['\"])[^'\"]*(['\"]\\s*,?\\s*)$`);
  for (let i = start; i <= end; i++) {
    const match = lines[i].match(regex);
    if (match) {
      lines[i] = `${match[1]}${newValue}${match[2]}`;
      return true;
    }
  }
  return false;
}

function processFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  let updatedEntriesInFile = 0;

  let i = 0;
  while (i < lines.length) {
    const idMatch = lines[i].match(/^\s*id:\s*['"]([^'"]+)['"]\s*,?\s*$/);
    if (idMatch) {
      const id = idMatch[1].trim();
      const block = extractEnclosingBlockLines(lines, i);
      if (block.start === -1) { i++; continue; }

      let currentCefr = '';
      let currentFreq = '';
      let currentEnglish = '';
      for (let j = block.start; j <= block.end; j++) {
        const cefrMatch = lines[j].match(/cefrLevel:\s*['"]([^'"]+)['"]/);
        if (cefrMatch) currentCefr = cefrMatch[1];
        const freqMatch = lines[j].match(/frequency:\s*['"]([^'"]+)['"]/);
        if (freqMatch) currentFreq = freqMatch[1];
        const engMatch = lines[j].match(/english:\s*['"]([^'"]+)['"]/);
        if (engMatch) currentEnglish = engMatch[1].trim();
      }

      // Only update if cefrLevel = A2 AND frequency = medium
      if (currentCefr === 'A2' && currentFreq === 'medium') {
        // Build lookup key with lowercase English, same as CSV map
        const lookupKey = `${id.toLowerCase()}::${currentEnglish.toLowerCase()}`;
        const csvEntry = csvEntries.get(lookupKey);
        if (csvEntry) {
          matchedKeys.add(lookupKey);

          const csvLevel = csvEntry.level;
          let newCefr = currentCefr;
          let newFreq = currentFreq;
          if (csvLevel === 'A2') {
            newFreq = 'high';
          } else if (csvLevel === 'B1') {
            newCefr = 'B1';
            newFreq = 'high';
          } else {
            i = block.end + 1;
            continue;
          }

          replaceProperty(lines, block.start, block.end, 'cefrLevel', newCefr);
          replaceProperty(lines, block.start, block.end, 'frequency', newFreq);
          updatedEntriesInFile++;
          console.log(`  ✅ ${id} (${currentEnglish}) – updated to ${newCefr} / ${newFreq}`);
        }
      }
      i = block.end + 1;
    } else {
      i++;
    }
  }

  if (updatedEntriesInFile > 0) {
    fs.writeFileSync(filePath, lines.join('\n'), 'utf-8');
  }
  return { changed: updatedEntriesInFile > 0, entryCount: updatedEntriesInFile };
}

// ── Process all lemma files ──────────────────────────
const lemmaFiles = fs.readdirSync(lemmasDir).filter(f => f.endsWith('.ts') && f !== 'index.ts');
let totalWordsUpdated = 0;
let filesChanged = 0;
for (const file of lemmaFiles) {
  const fullPath = path.join(lemmasDir, file);
  const { changed, entryCount } = processFile(fullPath);
  if (changed) {
    filesChanged++;
    totalWordsUpdated += entryCount;
  }
}

console.log(`\n✅ Finished. Updated ${totalWordsUpdated} words across ${filesChanged} lemma files.`);

// ── Write unmatched CSV entries ──────────────────────
const unmatched = [];
for (const entry of csvEntries.values()) {
  const key = `${entry.german.toLowerCase()}::${entry.english.toLowerCase()}`;
  if (!matchedKeys.has(key)) {
    unmatched.push(entry);
  }
}

if (unmatched.length > 0) {
  const header = 'German,English,Level';
  const rows = unmatched.map(e => `"${e.german}","${e.english}",${e.level}`);
  fs.writeFileSync(notMatchedPath, header + '\n' + rows.join('\n') + '\n', 'utf-8');
  console.log(`\n⚠️  ${unmatched.length} words not matched – written to not_matched.csv`);
} else {
  console.log(`\n🎉 All CSV words were matched!`);
}