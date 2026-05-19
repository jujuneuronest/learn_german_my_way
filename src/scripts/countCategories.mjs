import { readdirSync, readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const lemmasDir = join(__dirname, '..', 'data', 'de', 'lemmas');

const files = readdirSync(lemmasDir).filter(f => f.endsWith('.ts'));

// Counters
const topicCounts = new Map();       // topic → count
const wordformCounts = new Map();    // wordform tag → count

// Overlap tracking: term → { asTopic: Set(ids), asWordform: Set(ids) }
const overlapDetails = new Map();

// Helper: parse an array string like "'reflexive', 'irregular'"
function parseArray(str) {
  if (!str) return [];
  return str
    .split(',')
    .map(s => s.trim().replace(/^['"]|['"]$/g, ''))
    .filter(Boolean);
}

for (const file of files) {
  const lines = readFileSync(join(lemmasDir, file), 'utf-8').split('\n');
  let currentId = null;

  for (const line of lines) {
    // Track lemma id
    const idMatch = line.match(/^\s*id:\s*['"]([^'"]+)['"]\s*,?\s*$/);
    if (idMatch) {
      currentId = idMatch[1];
      continue;
    }

    // Match topic: '...' line
    const topicMatch = line.match(/^\s*topic:\s*['"]([^'"]+)['"]\s*,?\s*$/);
    if (topicMatch && currentId) {
      const topic = topicMatch[1].trim();
      if (topic) {
        topicCounts.set(topic, (topicCounts.get(topic) || 0) + 1);
        if (!overlapDetails.has(topic)) {
          overlapDetails.set(topic, { asTopic: new Set(), asWordform: new Set() });
        }
        overlapDetails.get(topic).asTopic.add(currentId);
      }
      continue;
    }

    // Match wordform: [...] line
    const wordformMatch = line.match(/^\s*wordform:\s*\[([^\]]*)\]/);
    if (wordformMatch && currentId) {
      const items = parseArray(wordformMatch[1]);
      for (const item of items) {
        wordformCounts.set(item, (wordformCounts.get(item) || 0) + 1);
        if (!overlapDetails.has(item)) {
          overlapDetails.set(item, { asTopic: new Set(), asWordform: new Set() });
        }
        overlapDetails.get(item).asWordform.add(currentId);
      }
    }
  }
}

// ── Output Topics ──────────────────────────────────────
console.log('\n📊 Topics:\n');
const sortedTopics = [...topicCounts.entries()].sort((a, b) => b[1] - a[1]);
for (const [topic, count] of sortedTopics) {
  console.log(`  ${topic.padEnd(30)} ${String(count).padStart(4)}`);
}
console.log(`\n  Total unique topics: ${sortedTopics.length}`);

// ── Output Wordform tags ───────────────────────────────
//console.log('\n📊 Wordform tags:\n');
const sortedWordforms = [...wordformCounts.entries()].sort((a, b) => b[1] - a[1]);
if (sortedWordforms.length === 0) {
//  console.log('  (none)');
} else {
  for (const [wf, count] of sortedWordforms) {
//    console.log(`  ${wf.padEnd(30)} ${String(count).padStart(4)}`);
  }
//  console.log(`\n  Total unique wordform tags: ${sortedWordforms.length}`);
}

// ── Intersection (terms used as BOTH a topic and a wordform) ──
const intersection = [...topicCounts.keys()].filter(t => wordformCounts.has(t));

if (intersection.length > 0) {
  console.log('\n⚠️  Items used as BOTH a topic and a wordform:\n');
  for (const item of intersection.sort()) {
    const detail = overlapDetails.get(item);
    const topicIds = detail?.asTopic?.size ? [...detail.asTopic].join(', ') : 'none';
    const wfIds = detail?.asWordform?.size ? [...detail.asWordform].join(', ') : 'none';
  }
} else {
  console.log('\n✅ No overlaps between topics and wordform tags.');
}