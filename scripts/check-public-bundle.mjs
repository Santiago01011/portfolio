import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const distDir = fileURLToPath(new URL('../dist/', import.meta.url));

if (!existsSync(distDir)) {
  console.error('No built dist/ directory found. Run npm run build first.');
  process.exit(1);
}

const TARGET_EXTENSIONS = new Set(['.html', '.js', '.css', '.txt']);

function collectFiles(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      results.push(...collectFiles(fullPath));
    } else if (TARGET_EXTENSIONS.has(extname(entry).toLowerCase())) {
      results.push(fullPath);
    }
  }
  return results;
}

const files = collectFiles(distDir);

if (files.length === 0) {
  console.error('No built HTML, JS, CSS, or TXT files found in dist/.');
  process.exit(1);
}

// Generic private engineering markers + encoded confidential identifiers
// (avoids committing confidential client/repo names in cleartext).
const encodedPrivateTerms = [
  'c2ExLQ==',
  'YWRyLQ==',
  'Y3VzdG9tX2FuZHJvbWFjbw==',
  'YW5kcm9tYWNvc2M=',
  'cmV2aWV3YmF0Y2hzeW5jam9i',
  'eW9wbw==',
].map(b64 => Buffer.from(b64, 'base64').toString('utf8'));

const forbidden = [
  ...encodedPrivateTerms,
  'nativereceipts',
  'ticketscope',
  'headsha',
  'active jira ticket',
  'working branch',
];

let failed = false;

for (const filePath of files) {
  const label = relative(distDir, filePath);
  const content = readFileSync(filePath, 'utf8')
    .toLowerCase()
    .replace(/data:[a-z0-9.+-]+\/[a-z0-9.+-]+;base64,[a-z0-9+/=]+/g, '');
  const found = forbidden.filter(term => content.includes(term));

  if (found.length > 0) {
    console.error(`dist/${label} contains restricted identifiers (${found.length} match(es)).`);
    failed = true;
  } else {
    console.log(`dist/${label}: clean.`);
  }
}

if (failed) process.exit(1);

console.log('Public bundle check passed.');
