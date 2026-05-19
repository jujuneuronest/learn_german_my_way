import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..', '..');

// ── Config ──────────────────────────────────────
// Name of the new three‑column CSV (id,topic,wordform)
const mappingFile = path.join(projectRoot, 'topic_wordform.csv');
const lemmasDir = path.join(projectRoot, 'src', 'data', 'de', 'lemmas');

// ── Backup ──────────────────────────────────────
const backupDir = lemmasDir + '_backup_' + Date.now();
fs.cpSync(lemmasDir, backupDir, { recursive: true });
console.log('📦 Backed up lemmas to', backupDir);

// ── Parse the CSV (id,topic,wordform) ──────────
function parseMapping(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split(/\r?\n/);
  const map = new Map();

  // Skip header line, assume first row is "id,topic,wordform"
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line || line.startsWith('#')) continue;

    // Get id (first field, no quotes needed if there is no comma inside id)
    const firstComma = line.indexOf(',');
    if (firstComma === -1) continue;
    const id = line.slice(0, firstComma).trim();

    // Rest after id
    const rest = line.slice(firstComma + 1).trim();

    // topic is next field, then comma, then wordform (which may be quoted and contain commas)
    const secondComma = rest.indexOf(',');
    let topic, wordformRaw;
    if (secondComma === -1) {
      topic = rest.trim();
      wordformRaw = '';
    } else {
      topic = rest.slice(0, secondComma).trim();
      wordformRaw = rest.slice(secondComma + 1).trim();
    }

    // Remove surrounding quotes from wordform if present
    wordformRaw = wordformRaw.replace(/^"(.*)"$/, '$1').trim();
    const wordform = wordformRaw
      ? wordformRaw.split(',').map(s => s.trim()).filter(Boolean)
      : [];

    if (id && topic) {
      map.set(id, { topic, wordform });
    }
  }
  return map;
}

const topicMap = parseMapping(mappingFile);
console.log(`📋 Loaded ${topicMap.size} topic/wordform entries from ${mappingFile}\n`);

// ── Helpers ─────────────────────────────────────
function buildTopicLine(topic) {
  return `    topic: '${topic}',`;
}

function buildWordformLine(wordform) {
  const arr = wordform.length > 0
    ? wordform.map(s => `'${s}'`).join(', ')
    : '';
  return `    wordform: [${arr}],`;
}

/**
 * Removes existing categories/subcategories/topic/wordform lines inside a block
 * and inserts the new topic and wordform lines.
 */
function replaceInBlock(lines, openIdx, closeIdx, newTopic, newWordform) {
  const removeIndices = [];
  for (let i = openIdx; i <= closeIdx; i++) {
    const trimmed = lines[i].trim();
    if (
      trimmed.startsWith('categories:') ||
      trimmed.startsWith('subcategories:') ||
      trimmed.startsWith('topic:') ||
      trimmed.startsWith('wordform:')
    ) {
      removeIndices.push(i);
    }
  }
  if (removeIndices.length === 0) return;

  // Remove from the end so indices stay valid
  for (let i = removeIndices.length - 1; i >= 0; i--) {
    lines.splice(removeIndices[i], 1);
  }

  // Insert at the position of the first removed line (or openIdx+1 if none)
  const insertAt = removeIndices[0] < lines.length ? removeIndices[0] : openIdx + 1;
  lines.splice(insertAt, 0, buildTopicLine(newTopic), buildWordformLine(newWordform));
}

// ── Process one file ───────────────────────────
function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  let changedEntries = 0;

  let i = 0;
  while (i < lines.length) {
    if (!lines[i].includes('id:')) {
      i++;
      continue;
    }

    const idMatch = lines[i].match(/id:\s*["']([^"']+)["']/);
    if (!idMatch) { i++; continue; }
    const entryId = idMatch[1];

    const mapping = topicMap.get(entryId);
    if (!mapping) { i++; continue; }

    // Find outer block boundaries (braces)
    let openIdx = -1;
    for (let j = i; j >= 0; j--) {
      if (lines[j].includes('{')) {
        openIdx = j;
        break;
      }
    }
    if (openIdx === -1) { i++; continue; }

    let braceCount = 0;
    let closeIdx = -1;
    for (let j = openIdx; j < lines.length; j++) {
      for (const ch of lines[j]) {
        if (ch === '{') braceCount++;
        else if (ch === '}') {
          braceCount--;
          if (braceCount === 0) {
            closeIdx = j;
            break;
          }
        }
      }
      if (closeIdx !== -1) break;
    }
    if (closeIdx === -1) { i++; continue; }

    // Apply replacement (modifies lines array)
    replaceInBlock(lines, openIdx, closeIdx, mapping.topic, mapping.wordform);
    changedEntries++;

    // Re‑find the new closing brace after modification
    let newCloseIdx = -1;
    braceCount = 0;
    for (let j = openIdx; j < lines.length; j++) {
      for (const ch of lines[j]) {
        if (ch === '{') braceCount++;
        else if (ch === '}') {
          braceCount--;
          if (braceCount === 0) {
            newCloseIdx = j;
            break;
          }
        }
      }
      if (newCloseIdx !== -1) break;
    }
    i = newCloseIdx + 1;
  }

  if (changedEntries > 0) {
    fs.writeFileSync(filePath, lines.join('\n'), 'utf8');
    console.log(`  ✅ ${path.basename(filePath)}: updated ${changedEntries} entries`);
  } else {
    console.log(`  ⏭️  ${path.basename(filePath)}: no changes`);
  }
}

// ── Run ─────────────────────────────────────────
const lemmaFiles = fs.readdirSync(lemmasDir).filter(f => f.endsWith('.ts') && f !== 'index.ts');
for (const file of lemmaFiles) {
  processFile(path.join(lemmasDir, file));
}

console.log('\n✅ Finished. All lemma files now use `topic` and `wordform` fields.');