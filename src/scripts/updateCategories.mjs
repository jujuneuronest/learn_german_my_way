import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..', '..');

const mappingFile = path.join(projectRoot, 'categories.csv');
const lemmasDir = path.join(projectRoot, 'src', 'data', 'de', 'lemmas');

// ── Backup ────────────────────────────────────────
const backupDir = lemmasDir + '_backup_' + Date.now();
fs.cpSync(lemmasDir, backupDir, { recursive: true });
console.log('📦 Backed up lemmas to', backupDir);

// ── Parse mapping file ────────────────────────────
function parseMapping(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split(/\r?\n/);
  const map = new Map();

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line || line.startsWith('#')) continue;
    const firstComma = line.indexOf(',');
    if (firstComma === -1) continue;
    const id = line.slice(0, firstComma).trim().replace(/^"|"$/g, '');
    const categoriesRaw = line.slice(firstComma + 1).trim().replace(/^"|"$/g, '');
    const categories = categoriesRaw.split(',').map(c => c.trim()).filter(Boolean);
    if (id && categories.length > 0) {
      map.set(id, categories);
    }
  }
  return map;
}

const catMap = parseMapping(mappingFile);
console.log(`📋 Loaded ${catMap.size} category entries from ${mappingFile}\n`);

// ── HELPERS ───────────────────────────────────────

/** Build the new 'categories: [...]' line */
function categoriesLine(cats) {
  return `    categories: [${cats.map(c => `'${c}'`).join(', ')}],`;
}

/**
 * Find the outermost { … } block that contains the given line index.
 * Returns { startIdx, endIdx, lines } or null.
 */
function findOuterBlock(content, idLineIdx) {
  const lines = content.split('\n');
  // Go backwards to find the first '{' before idLineIdx
  let openIdx = -1;
  for (let i = idLineIdx; i >= 0; i--) {
    if (lines[i].includes('{')) {
      openIdx = i;
      break;
    }
  }
  if (openIdx === -1) return null;

  let braceCount = 0;
  let closeIdx = -1;
  for (let i = openIdx; i < lines.length; i++) {
    const line = lines[i];
    for (const ch of line) {
      if (ch === '{') braceCount++;
      else if (ch === '}') {
        braceCount--;
        if (braceCount === 0) {
          closeIdx = i;
          break;
        }
      }
    }
    if (closeIdx !== -1) break;
  }
  if (closeIdx === -1) return null;
  return { startIdx: openIdx, endIdx: closeIdx, lines };
}

// ── Process one lemma file ────────────────────────
function processFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  let changedEntries = 0;
  let changedLines = 0;

  let i = 0;
  while (i < lines.length) {
    if (!lines[i].includes('id:')) {
      i++;
      continue;
    }

    const idMatch = lines[i].match(/id:\s*["']([^"']+)["']/);
    if (!idMatch) { i++; continue; }
    const entryId = idMatch[1];

    const newCats = catMap.get(entryId);
    if (!newCats) { i++; continue; }

    const block = findOuterBlock(content, i);
    if (!block) { i++; continue; }

    const { startIdx, endIdx } = block;

    // Find the FIRST 'categories:' line within this block
    let catLineIdx = -1;
    for (let m = startIdx; m <= endIdx; m++) {
      if (lines[m].includes('categories:')) {
        catLineIdx = m;
        break;          // stop at first occurrence (there should be only one)
      }
    }

    if (catLineIdx === -1) {
      // Should not happen (we added defaults), but if so, skip safely
      i = endIdx + 1;
      continue;
    }

    const oldLine = lines[catLineIdx];
    const newLine = categoriesLine(newCats);
    if (oldLine !== newLine) {
      lines[catLineIdx] = newLine;
      changedEntries++;
      changedLines++;
    }

    // Move index past this entry
    i = endIdx + 1;
  }

  if (changedEntries > 0) {
    fs.writeFileSync(filePath, lines.join('\n'), 'utf8');
    console.log(`  ✅ ${path.basename(filePath)}: updated ${changedEntries} entries (${changedLines} lines changed)`);
  } else {
    console.log(`  ⏭️  ${path.basename(filePath)}: no changes`);
  }
}

// ── Run ───────────────────────────────────────────
const lemmaFiles = fs.readdirSync(lemmasDir).filter(f => f.endsWith('.ts') && f !== 'index.ts');
for (const file of lemmaFiles) {
  processFile(path.join(lemmasDir, file));
}

console.log('\n✅ Finished. Rebuild and the new categories will be available.');