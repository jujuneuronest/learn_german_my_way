import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..', '..');
const lemmasDir = path.join(projectRoot, 'src', 'data', 'de', 'lemmas');
const csvPath = path.join(projectRoot, 'update_english.csv');
const unmatchedPath = path.join(projectRoot, 'unable_update_english.csv');
const backupRoot = path.join(projectRoot, '..', `lemmas_backup_${Date.now()}`);

// ── Backup ──────────────────────────────────────────
console.log(`📦 Backing up lemmas to ${backupRoot}`);
fs.cpSync(lemmasDir, backupRoot, { recursive: true });

// ── Parse CSV (columns: id, english, level) ─────────
function parseCSV(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split(/\r?\n/).filter(Boolean);
  if (lines.length < 2) return [];
  const header = lines[0].split(',');
  const idIdx = header.findIndex(h => h.trim() === 'id');
  const engIdx = header.findIndex(h => h.trim() === 'english');
  const lvlIdx = header.findIndex(h => h.trim() === 'level');
  if (idIdx === -1 || engIdx === -1 || lvlIdx === -1) {
    console.error('CSV must contain id, english, level columns');
    process.exit(1);
  }

  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = parseCSVLine(lines[i]);
    if (cols.length <= Math.max(idIdx, engIdx, lvlIdx)) continue;
    const id = (cols[idIdx] || '').trim();
    const english = (cols[engIdx] || '').trim();
    const level = (cols[lvlIdx] || '').trim();
    if (id && english && level) {
      rows.push({ id, english, level });
    }
  }
  return rows;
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

const csvRows = parseCSV(csvPath);
console.log(`📋 Loaded ${csvRows.length} entries from update_english.csv`);

// ── Build a map of lemma IDs to their file and block position ──
// We'll collect all lemma IDs across all files and remember which file each ID is in.
// Since some IDs might appear in multiple files (unlikely), we'll store the first occurrence.
const lemmaIdLocations = new Map(); // lowercase id → { file, startLine, endLine }

const files = fs.readdirSync(lemmasDir).filter(f => f.endsWith('.ts') && f !== 'index.ts');
for (const file of files) {
  const content = fs.readFileSync(path.join(lemmasDir, file), 'utf-8');
  const lines = content.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const idMatch = lines[i].match(/^\s*id:\s*['"]([^'"]+)['"]\s*,?\s*$/);
    if (idMatch) {
      const id = idMatch[1].trim().toLowerCase();
      // Find enclosing block to know boundaries
      let openIdx = -1;
      for (let j = i; j >= 0; j--) {
        if (lines[j].includes('{')) { openIdx = j; break; }
      }
      if (openIdx === -1) continue;
      let braceCount = 0;
      let closeIdx = -1;
      for (let j = openIdx; j < lines.length; j++) {
        for (const ch of lines[j]) {
          if (ch === '{') braceCount++;
          else if (ch === '}') {
            braceCount--;
            if (braceCount === 0) { closeIdx = j; break; }
          }
        }
        if (closeIdx !== -1) break;
      }
      if (closeIdx === -1) continue;
      // Store only the first occurrence of this ID to avoid ambiguity
      if (!lemmaIdLocations.has(id)) {
        lemmaIdLocations.set(id, { file: path.join(lemmasDir, file), startLine: openIdx, endLine: closeIdx });
      }
    }
  }
}
console.log(`📖 Found ${lemmaIdLocations.size} unique lemma IDs across all files`);

// ── Process each CSV row ───────────────────────────
function replacePropertyInBlock(lines, start, end, propName, newValue) {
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

let updateCount = 0;
const unmatched = [];

// We'll cache the file contents to avoid re-reading the same file many times
const fileCache = new Map();

for (const row of csvRows) {
  const lookupId = row.id.toLowerCase();
  const location = lemmaIdLocations.get(lookupId);
  if (!location) {
    unmatched.push(row);
    continue;
  }

  // Load the file content (cached)
  if (!fileCache.has(location.file)) {
    fileCache.set(location.file, fs.readFileSync(location.file, 'utf-8'));
  }
  let content = fileCache.get(location.file);
  let lines = content.split('\n');

  // Extract current frequency
  let currentFreq = '';
  for (let i = location.startLine; i <= location.endLine; i++) {
    const freqMatch = lines[i].match(/frequency:\s*['"]([^'"]+)['"]/);
    if (freqMatch) { currentFreq = freqMatch[1]; break; }
  }

  // Only update if frequency is not 'high'
  if (currentFreq === 'high') {
    // Already high – do nothing, but it's matched
    continue;
  }

  // Perform updates
  const updatedEnglish = replacePropertyInBlock(lines, location.startLine, location.endLine, 'english', row.english);
  const updatedLevel = replacePropertyInBlock(lines, location.startLine, location.endLine, 'cefrLevel', row.level);
  const updatedFreq = replacePropertyInBlock(lines, location.startLine, location.endLine, 'frequency', 'high');

  if (updatedEnglish || updatedLevel || updatedFreq) {
    // Update the cached content
    fileCache.set(location.file, lines.join('\n'));
    updateCount++;
  } else {
    // If no property could be updated (should not happen), treat as unmatched
    unmatched.push(row);
  }
}

// ── Write modified files back to disk ──────────────
for (const [filePath, newContent] of fileCache.entries()) {
  fs.writeFileSync(filePath, newContent, 'utf-8');
}

console.log(`\n✅ Updated ${updateCount} words.`);

// ── Write unmatched entries ─────────────────────────
if (unmatched.length > 0) {
  const header = 'id,english,level';
  const lines = unmatched.map(r => `"${r.id}","${r.english}","${r.level}"`).join('\n');
  fs.writeFileSync(unmatchedPath, header + '\n' + lines + '\n', 'utf-8');
  console.log(`⚠️  ${unmatched.length} words could not be matched – written to unable_update_english.csv`);
} else {
  console.log('🎉 All words were matched and updated (or already high).');
}