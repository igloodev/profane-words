#!/usr/bin/env node
'use strict';
// Builds words.json (every language, lower case, unique, sorted) from words/*.json.
// `node scripts/build.js --check` fails if words.json is out of date (CI).
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dir = path.join(root, 'words');
const all = new Set();
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort()) {
  const list = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
  if (!Array.isArray(list) || list.some((w) => typeof w !== 'string')) {
    throw new Error(`${file}: must be a JSON array of strings`);
  }
  for (const w of list) if (w.trim()) all.add(w.trim().toLowerCase());
}
const out = JSON.stringify([...all].sort(), null, 2) + '\n';
const target = path.join(root, 'words.json');
if (process.argv.includes('--check')) {
  if (!fs.existsSync(target) || fs.readFileSync(target, 'utf8') !== out) {
    console.error('words.json is out of date: run `node scripts/build.js`.');
    process.exit(1);
  }
  console.log(`words.json is up to date (${all.size} words).`);
} else {
  fs.writeFileSync(target, out);
  console.log(`words.json: ${all.size} words.`);
}
