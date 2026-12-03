#!/usr/bin/env node
'use strict';
/* Refuses a draft post that says something FACTS.md does not.
 *
 *   node press/check-draft.js <draft> [--words <file>]
 *
 * Every number in the draft must appear in FACTS.md, and so must every name:
 * a word with a capital that does not start a sentence, a word mixing letters
 * and digits (ESP32-S3), a handle (@name) and a web address's host. A word
 * that starts a sentence counts as a name unless FACTS.md or VOICE.md uses it
 * in lower case, so a name cannot hide at the start of a sentence. A long dash
 * is refused, as VOICE.md says.
 *
 * --words names a private file of patterns that must never match: POSIX extended
 * expressions, one a line, matched without regard to case, as the scrub gate's
 * word list is (grep -E -i). A match is reported by its line number only, so
 * the private word never reaches a log. The file is kept out of this repository.
 *
 * Exit 0 with "ok" when the draft passes; exit 1 with one line per problem. */
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const here = __dirname;
const read = name => fs.readFileSync(path.join(here, name), 'utf8');

function vocabulary(facts, voice) {
  const numbers = new Set((facts.match(/\d+(?:\.\d+)?/g) || []));
  const words = new Set(facts.match(/[A-Za-z0-9][A-Za-z0-9.+-]*[A-Za-z0-9]|[A-Za-z0-9]/g) || []);
  const lower = new Set(((facts + '\n' + voice).match(/\b[a-z][a-z']*\b/g) || []));
  const hosts = new Set([...facts.matchAll(/https?:\/\/([^/\s)]+)/g)].map(m => m[1].toLowerCase()));
  return { numbers, words, lower, hosts, text: facts };
}

function check(draft, facts, voice, privateWords = []) {
  const v = vocabulary(facts, voice), problems = [];
  const hits = text => privateWords.filter(([, pattern]) => spawnSync('grep', ['-E', '-i', '-q', '--', pattern], { input: text }).status === 0);
  // Any other problem that would print a private word prints nothing: the line number above says it.
  const say = (what, value) => {
    if (privateWords.length && what !== 'a match for the private word list' && hits(value).length) return;
    if (!problems.includes(what + ': ' + value)) problems.push(what + ': ' + value);
  };
  for (const [line, pattern] of privateWords) {
    const r = spawnSync('grep', ['-E', '-i', '-q', '--', pattern], { input: draft });
    if (r.status === 0) say('a match for the private word list', 'line ' + line);
    else if (r.status !== 1) say('a private pattern grep could not read', 'line ' + line);
  }
  if (/[–—]/.test(draft)) say('a long dash', 'use a full stop, a comma or a colon');
  // Addresses first, then take them out, so their parts are not read as words.
  let body = draft;
  for (const m of draft.matchAll(/https?:\/\/([^/\s)]+)[^\s)]*/g)) {
    if (!v.hosts.has(m[1].toLowerCase())) say('a web address not in FACTS.md', m[1]);
    body = body.replace(m[0], ' ');
  }
  for (const m of body.matchAll(/@([A-Za-z0-9_](?:[A-Za-z0-9_.-]*[A-Za-z0-9_])?)/g)) if (!v.words.has(m[1])) say('a handle not in FACTS.md', '@' + m[1]);
  body = body.replace(/@[A-Za-z0-9_](?:[A-Za-z0-9_.-]*[A-Za-z0-9_])?/g, ' ');
  for (const n of body.match(/\d+(?:\.\d+)?/g) || []) if (!v.numbers.has(n)) say('a number not in FACTS.md', n);
  // Sentences: split after . ! ? or a line break, so each sentence's first word is known.
  for (const sentence of body.split(/(?<=[.!?:])\s+|\n+/)) {
    const words = sentence.match(/[A-Za-z0-9][A-Za-z0-9.+-]*[A-Za-z0-9]|[A-Za-z0-9]/g) || [];
    words.forEach((raw, i) => {
      const word = raw.replace(/\.+$/, '');
      const mixed = /[A-Za-z]/.test(word) && /\d/.test(word);
      const capital = /^[A-Z]/.test(word) || /[a-z][A-Z]/.test(word);
      if (!mixed && !capital) return;
      if (/^\d/.test(word) && !/[A-Za-z]/.test(word)) return;
      if (i === 0 && !mixed && !/[a-z][A-Z]/.test(word) && v.lower.has(word.toLowerCase())) return;
      if (!v.words.has(word)) say('a name not in FACTS.md', word);
    });
  }
  return problems;
}

module.exports = { check };
if (require.main === module) {
  const args = process.argv.slice(2);
  const at = args.indexOf('--words');
  const wordsFile = at >= 0 ? args.splice(at, 2)[1] : null;
  if (args.length !== 1) { console.error('Usage: node press/check-draft.js <draft> [--words <file>]'); process.exit(2); }
  const privateWords = wordsFile ? fs.readFileSync(wordsFile, 'utf8').split('\n').map((l, i) => [i + 1, l]).filter(([, l]) => l.trim() && !l.trimStart().startsWith('#')) : [];
  const problems = check(fs.readFileSync(args[0], 'utf8'), read('FACTS.md'), read('VOICE.md'), privateWords);
  if (problems.length) { for (const p of problems) console.log(p); process.exit(1); }
  console.log('ok');
}
