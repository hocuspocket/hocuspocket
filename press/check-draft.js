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
 * word list is (grep -E -i). A match is reported by its line number only, and
 * once any pattern matches, nothing else is reported, so no part of the private
 * word reaches a log. Each pattern goes to grep on its standard input, never as
 * an argument a process list would show. The file is kept out of this repository.
 *
 * Words are letters of any alphabet, so a name with an accent is a name. A
 * number written as a word (twelve) must appear in FACTS.md as a number word.
 *
 * Exit 0 with "ok" when the draft passes; exit 1 with one line per problem. */
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const here = __dirname;
const read = name => fs.readFileSync(path.join(here, name), 'utf8');

const WORD = /[\p{L}\p{N}][\p{L}\p{N}.+-]*[\p{L}\p{N}]|[\p{L}\p{N}]/gu;
const UNITS = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const TENS = 'twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
const BIG = 'hundred thousand million billion trillion dozen'.split(' ');
const ORDINALS = 'first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth'.split(' ')
  .concat(TENS.map(t => t.replace(/y$/, 'ieth')), BIG.map(b => b + 'th'));
const NUMBER_WORDS = new Set(UNITS.concat(TENS, BIG, ORDINALS, ['half', 'halves', 'once', 'twice', 'thrice']));
/* A number written in words: each part of thirty-two, and a plural such as hundreds. */
const numberParts = word => word.toLowerCase().split('-').filter(p => NUMBER_WORDS.has(p) ||
  (p.endsWith('s') && NUMBER_WORDS.has(p.slice(0, -1))) || (p.endsWith('ies') && NUMBER_WORDS.has(p.slice(0, -3) + 'y')));

function vocabulary(facts, voice) {
  const numbers = new Set((facts.match(/\d+(?:\.\d+)?/g) || []));
  const words = new Set(facts.match(WORD) || []);
  const lower = new Set(((facts + '\n' + voice).match(/(?<![\p{L}\p{N}])\p{Ll}[\p{Ll}']*(?![\p{L}\p{N}])/gu) || []));
  const factWords = new Set((facts.toLowerCase().match(/\p{L}+/gu) || []));
  const hosts = new Set([...facts.matchAll(/https?:\/\/([^/\s)]+)/g)].map(m => m[1].toLowerCase()));
  return { numbers, words, lower, factWords, hosts, text: facts };
}

/* Does the extended pattern match the text? The pattern reaches grep on its standard input. */
function grepMatch(pattern, text) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'press-'));
  try {
    const file = path.join(dir, 'draft.txt');
    fs.writeFileSync(file, text);
    // A UTF-8 locale, so -i folds case beyond ASCII.
    return spawnSync('grep', ['-E', '-i', '-q', '-f', '-', '--', file], { input: pattern + '\n', env: Object.assign({}, process.env, { LC_ALL: 'C.UTF-8' }) }).status;
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

function check(draft, facts, voice, privateWords = []) {
  // One form for each accented letter, in the draft and the patterns alike.
  draft = draft.normalize('NFC');
  const v = vocabulary(facts, voice), problems = [];
  const say = (what, value) => { if (!problems.includes(what + ': ' + value)) problems.push(what + ': ' + value); };
  for (const [line, pattern] of privateWords) {
    // grep reads a line at a time, so the draft is also read as one line, for a name broken across two,
    // once more with every run of marks between words as one space, for **Jan** Kowalski or Jan-Kowalski,
    // ...and with every mark between letters taken out, for Kowal-ski or a hidden soft hyphen.
    const text = [draft, draft.replace(/\s+/g, ' '), draft.replace(/[^\p{L}\p{M}\p{N}]+/gu, ' '), draft.replace(/[^\p{L}\p{M}\p{N}\s]+/gu, '')].join('\n');
    const status = grepMatch(pattern.normalize('NFC'), text);
    if (status === 0) say('a match for the private word list', 'line ' + line);
    else if (status !== 1) say('a private pattern grep could not read', 'line ' + line);
  }
  // Any other problem could print part of the private word, so a match is all that is said.
  if (problems.length) return problems;
  if (/[–—]/.test(draft)) say('a long dash', 'use a full stop, a comma or a colon');
  // Addresses first, then take them out, so their parts are not read as words.
  let body = draft;
  for (const m of draft.matchAll(/https?:\/\/([^/\s)]+)[^\s)]*/g)) {
    if (!v.hosts.has(m[1].toLowerCase())) say('a web address not in FACTS.md', m[1]);
    body = body.replace(m[0], ' ');
  }
  for (const m of body.matchAll(/@([A-Za-z0-9_](?:[A-Za-z0-9_.-]*[A-Za-z0-9_])?)/g)) if (!v.words.has(m[1])) say('a handle not in FACTS.md', '@' + m[1]);
  body = body.replace(/@[A-Za-z0-9_](?:[A-Za-z0-9_.-]*[A-Za-z0-9_])?/g, ' ');
  // Digits of any script, and fractions such as ½: FACTS.md writes its numbers in ASCII, so any other form is refused.
  for (const n of body.match(/\p{N}+(?:\.\p{N}+)?/gu) || []) if (!v.numbers.has(n)) say('a number not in FACTS.md', n);
  // Sentences: split after . ! ? or a line break, so each sentence's first word is known.
  for (const sentence of body.split(/(?<=[.!?:])\s+|\n+/)) {
    const words = sentence.match(WORD) || [];
    words.forEach((raw, i) => {
      const word = raw.replace(/\.+$/, '');
      if (numberParts(word).some(p => !v.factWords.has(p))) return say('a number not in FACTS.md', word);
      const mixed = /\p{L}/u.test(word) && /\p{N}/u.test(word);
      // A script with no capitals (王伟) gives no clue, so any word in one is read as a name.
      const capital = /^\p{Lu}/u.test(word) || /\p{Ll}\p{Lu}/u.test(word) || /\p{Lo}/u.test(word);
      if (!mixed && !capital) return;
      if (/^\p{N}/u.test(word) && !/\p{L}/u.test(word)) return;
      if (i === 0 && !mixed && !/\p{Ll}\p{Lu}/u.test(word) && v.lower.has(word.toLowerCase())) return;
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
  const privateWords = wordsFile ? fs.readFileSync(wordsFile, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/).map((l, i) => [i + 1, l]).filter(([, l]) => l.trim() && !l.trimStart().startsWith('#')) : [];
  const problems = check(fs.readFileSync(args[0], 'utf8'), read('FACTS.md'), read('VOICE.md'), privateWords);
  if (problems.length) { for (const p of problems) console.log(p); process.exit(1); }
  console.log('ok');
}
