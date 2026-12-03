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

test('a private name of several words is reported by its line only, and nothing else is said', () => {
  const problems = run('I work at Example Traders by day, since 2019.', [[3, 'example traders']]);
  assert.deepEqual(problems, ['a match for the private word list: line 3']);
});

test('a private name broken across two lines is still a match', () => {
  assert.deepEqual(run('I met Example\nTraders today.', [[2, 'example traders']]), ['a match for the private word list: line 2']);
});

test('a word list saved with Windows line ends still works', () => {
  const { spawnSync } = require('node:child_process');
  const dir = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'press-'));
  try {
    fs.writeFileSync(path.join(dir, 'words.txt'), '# private\r\nquietfox\r\n');
    fs.writeFileSync(path.join(dir, 'draft.txt'), 'The quietfox runs.\n');
    const r = spawnSync(process.execPath, [path.join(__dirname, 'check-draft.js'), path.join(dir, 'draft.txt'), '--words', path.join(dir, 'words.txt')], { encoding: 'utf8' });
    assert.equal(r.status, 1);
    assert.equal(r.stdout, 'a match for the private word list: line 2\n');
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('a number in words: compounds, ordinals and plurals', () => {
  assert.deepEqual(run('It took thirty-two days.'), ['a number not in FACTS.md: thirty-two']);
  assert.deepEqual(run('It came twelfth.'), ['a number not in FACTS.md: twelfth']);
  assert.deepEqual(run('We met hundreds of people.'), ['a number not in FACTS.md: hundreds']);
});

test('a word in a script with no capitals counts as a name', () => {
  assert.deepEqual(run('We met 王伟 at the fair.'), ['a name not in FACTS.md: 王伟']);
});

test('a private name split by markup or a hyphen is still a match', () => {
  assert.deepEqual(run('The **Example** Traders thing.', [[1, 'example traders']]), ['a match for the private word list: line 1']);
  assert.deepEqual(run('The Example-Traders thing.', [[1, 'example traders']]), ['a match for the private word list: line 1']);
  assert.deepEqual(run('The ÉXAMPLE traders thing.', [[1, 'éxample traders']]), ['a match for the private word list: line 1']);
});

test('a private name split inside a word, or with its accent decomposed, is still a match', () => {
  for (const draft of ['The Kow\u00ADalski thing.', 'The Kow\u200Balski thing.', 'The kowal-ski thing.'])
    assert.deepEqual(run(draft, [[1, 'kowalski']]), ['a match for the private word list: line 1'], JSON.stringify(draft));
  assert.deepEqual(run('Thanks, Jose\u0301.', [[1, 'jos\u00e9']]), ['a match for the private word list: line 1']);
});

test('plural tens and numerals in other scripts are numbers', () => {
  assert.deepEqual(run('Games of the nineties.'), ['a number not in FACTS.md: nineties']);
  assert.deepEqual(run('It took \u0663\u0662 days.'), ['a number not in FACTS.md: \u0663\u0662']);
  assert.deepEqual(run('It took \uFF13\uFF12 days.'), ['a number not in FACTS.md: \uFF13\uFF12']);
  assert.deepEqual(run('About \u00BD of it.'), ['a number not in FACTS.md: \u00BD']);
});

test('a word list with a byte order mark still works', () => {
  const { spawnSync } = require('node:child_process');
  const dir = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'press-'));
  try {
    fs.writeFileSync(path.join(dir, 'words.txt'), '\uFEFFquietfox\n');
    fs.writeFileSync(path.join(dir, 'draft.txt'), 'The quietfox runs.\n');
    const r = spawnSync(process.execPath, [path.join(__dirname, 'check-draft.js'), path.join(dir, 'draft.txt'), '--words', path.join(dir, 'words.txt')], { encoding: 'utf8' });
    assert.equal(r.stdout, 'a match for the private word list: line 1\n');
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('a name in any alphabet counts as a name', () => {
  assert.deepEqual(run('It was built by Łukasz.'), ['a name not in FACTS.md: Łukasz']);
  assert.deepEqual(run('Merci à Zoë.'), ['a name not in FACTS.md: Merci', 'a name not in FACTS.md: Zoë']);
});

test('a number written as a word must be in FACTS.md', () => {
  assert.deepEqual(run('We ship twelve games.'), ['a number not in FACTS.md: twelve']);
  assert.deepEqual(run('The starter has two sample games.'), []);
});

test('a private pattern never appears in a command line', () => {
  const src = fs.readFileSync(path.join(__dirname, 'check-draft.js'), 'utf8');
  assert.match(src, /'-f', '-'/);
  assert(!/spawnSync\('grep', \[[^\]]*pattern/.test(src), 'a pattern is passed as an argument');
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
