'use strict';
/* node --test press/*.test.js */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { check } = require('./check-draft');

const facts = fs.readFileSync(path.join(__dirname, 'FACTS.md'), 'utf8');
const voice = fs.readFileSync(path.join(__dirname, 'VOICE.md'), 'utf8');
const run = (draft, words) => check(draft, facts, voice, words);

test('the good examples in VOICE.md pass', () => {
  const good = [...voice.matchAll(/^> (?!~~)(.+)$/gm)].map(m => m[1]);
  assert(good.length >= 3);
  for (const draft of good) assert.deepEqual(run(draft), [], draft);
});

test('a post made only of FACTS.md passes', () => {
  assert.deepEqual(run('Scarf Trick. The rabbit runs, the scarf follows. The screen is 320 by 240, with 256 colours. https://github.com/hocuspocket/starter-esp32-s3'), []);
});

test('a number not in FACTS.md fails', () => {
  assert.deepEqual(run('The screen is 480 by 320.'), ['a number not in FACTS.md: 480']);
});

test('a price fails', () => {
  assert.deepEqual(run('Hocus Pocket costs 49 pounds.'), ['a number not in FACTS.md: 49']);
});

test('a name not in FACTS.md fails, in mid-sentence and at the start', () => {
  assert.deepEqual(run('We tried it on a Raspberry board.'), ['a name not in FACTS.md: Raspberry']);
  assert.deepEqual(run('Acmecorp made the case.'), ['a name not in FACTS.md: Acmecorp']);
});

test('a word starting a sentence passes only if FACTS.md or VOICE.md uses it in lower case', () => {
  assert.deepEqual(run('Today the firmware builds for two boards.'), ['a name not in FACTS.md: Today']);
  assert.deepEqual(run('The firmware builds for two boards.'), []);
});

test('a mixed name not in FACTS.md fails', () => {
  assert.deepEqual(run('It runs on an ESP32-C6.'), ['a name not in FACTS.md: ESP32-C6']);
  assert.deepEqual(run('It runs on an ESP32-S3.'), []);
});

test('a handle and a web address not in FACTS.md fail', () => {
  assert.deepEqual(run('Credit to @someone.'), ['a handle not in FACTS.md: @someone']);
  assert.deepEqual(run('See https://example.com/x for more.'), ['a web address not in FACTS.md: example.com']);
  assert.deepEqual(run('Credit to @komsky.'), []);
});

test('a long dash fails', () => {
  assert.deepEqual(run('Scarf Trick — the rabbit runs.'), ['a long dash: use a full stop, a comma or a colon']);
});

test('a private pattern fails, whatever the case, and only its line number is reported', () => {
  const list = [[3, '(^|[^[:alnum:]])example[ -]?corp([^[:alnum:]]|$)']];
  const problems = run('Built at Example-Corp.', list);
  assert(problems.includes('a match for the private word list: line 3'), problems.join('; '));
  assert(!problems.some(p => /example/i.test(p)), 'the word itself is printed nowhere: ' + problems.join('; '));
  assert(!run('Built at examples.', list).some(p => p.startsWith('a match')), 'a longer word is not a match');
});

test('the command line exits 1 on a bad draft and 0 on a good one', () => {
  const { spawnSync } = require('node:child_process');
  const dir = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'press-'));
  try {
    fs.writeFileSync(path.join(dir, 'good.txt'), 'Curtain Call: bring down the whole silk wall.\n');
    fs.writeFileSync(path.join(dir, 'bad.txt'), 'Curtain Call ships in 2027.\n');
    const cli = f => spawnSync(process.execPath, [path.join(__dirname, 'check-draft.js'), path.join(dir, f)], { encoding: 'utf8' });
    assert.equal(cli('good.txt').status, 0);
    const bad = cli('bad.txt');
    assert.equal(bad.status, 1);
    assert.match(bad.stdout, /a number not in FACTS.md: 2027/);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
