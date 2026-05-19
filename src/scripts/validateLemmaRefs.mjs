import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..', '..');
const testsDir = path.join(projectRoot, 'src', 'data', 'tests');
const lemmasDir = path.join(projectRoot, 'src', 'data', 'de', 'lemmas');

// Collect all known lemmas from lemma files (same as count script)
const knownLemmas = new Set();
function extractLemmas(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const regex = /lemma:\s*["']([^"']+)["']/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    knownLemmas.add(match[1]);
  }
}
if (fs.existsSync(lemmasDir)) {
  const lemmaFiles = fs.readdirSync(lemmasDir).filter(f => f.endsWith('.ts'));
  lemmaFiles.forEach(f => extractLemmas(path.join(lemmasDir, f)));
}

// Scan all test files for lemmaAnswer references
function findLemmaRefs(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const regex = /lemma:\s*["']([^"']+)["']/g;
  const refs = [];
  let match;
  while ((match = regex.exec(content)) !== null) {
    refs.push(match[1]);
  }
  return refs;
}

let errors = 0;
function checkDir(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      checkDir(full);
    } else if (entry.name.endsWith('.ts')) {
      const refs = findLemmaRefs(full);
      for (const ref of refs) {
        if (!knownLemmas.has(ref)) {
          console.error(`❌ Missing lemma "${ref}" in ${full}`);
          errors++;
        }
      }
    }
  }
}

if (fs.existsSync(testsDir)) {
  checkDir(testsDir);
}

if (errors > 0) {
  console.error(`\n${errors} missing lemma reference(s). Build aborted.`);
  process.exit(1);
} else {
  console.log('✅ All lemma references are valid.');
}