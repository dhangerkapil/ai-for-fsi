// Proves the contribution process in CONTRIBUTING.md: a new use case needs only its content file, with its "How it works"
// diagram in a `flow` front-matter block (src/lib/flow-schema.ts) instead of an entry in src/data/flows/usecases.ts.
//   node tests/contribution.check.mjs          schema check of the fixture plus the cases that must fail (seconds)
//   node tests/contribution.check.mjs --build  also copies the fixture into src/content/usecases, runs astro build and
//                                              scripts/validate.mjs, checks the built page, and always removes the copy
// Named .check.mjs so Playwright (tests/*.spec.ts) does not collect it.
import { copyFileSync, existsSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { execSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { parse } from 'yaml';
import { flowSchema, sourceCheck } from '../src/lib/flow-schema.ts';
import { deeperFor } from '../src/lib/godeeper.ts';

const read = (p) => readFileSync(p, 'utf8');
const learn = JSON.parse(read('src/data/learn.json'));
const repos = JSON.parse(read('src/data/catalog.json')).map((r) => r.name);
const schema = flowSchema(sourceCheck(Object.keys(learn), repos), repos);

const fixture = join('tests', 'fixtures', 'usecases', 'contribution-check.md');
const id = 'contribution-check';
const front = parse(/^---\r?\n([\s\S]*?)\r?\n---/.exec(read(fixture))[1]);

assert.ok(!/['"]contribution-check['"]\s*:/.test(read('src/data/flows/usecases.ts')), 'The fixture must not be in the flow registry');
const parsed = schema.parse(front.flow);
assert.deepEqual(parsed.paths, [parsed.nodes.map((n) => n.id)], 'paths default to the nodes in order');
assert.ok(parsed.steps.length >= 4);

const clone = () => structuredClone(front.flow);
const mustFail = {
  'unknown step node': (f) => { f.steps[0].node = 'nowhere'; },
  'unknown learn ID': (f) => { f.steps[0].refs = ['NOT-A-SOURCE']; },
  'repository not on the allowlist': (f) => { f.steps[0].refs = ['GH:some-other-repo']; },
  'fewer than four steps': (f) => { f.steps = f.steps.slice(0, 3); },
  'step without a citation': (f) => { f.steps[0].refs = []; },
  'only some nodes placed': (f) => { f.nodes[0].at = [0, 0]; },
  'path through an unknown node': (f) => { f.paths = [['question', 'nowhere']]; },
  'unknown field': (f) => { f.colour = 'red'; },
};
for (const [name, mutate] of Object.entries(mustFail)) {
  const f = clone();
  mutate(f);
  assert.equal(schema.safeParse(f).success, false, `Expected the schema to reject: ${name}`);
}
console.log(`contribution check: fixture flow parses; ${Object.keys(mustFail).length} invalid variants rejected`);

// the entry cites at least 2 distinct official Microsoft sources; repositories and frameworks don't count.
// scripts/validate.mjs applies the same rule to every use case and workshop.
const official = (refs) => new Set(refs.filter((r) => learn[r] && learn[r].kind !== 'framework')).size;
const flowSources = (f) => f.steps.flatMap((s) => s.refs);
assert.ok(official([...flowSources(front.flow), ...(front.built ?? []).flatMap((b) => b.learn ?? [])]) >= 2,
  'The fixture cites at least 2 distinct official sources');
const framework = Object.keys(learn).find((k) => learn[k].kind === 'framework');
for (const [name, refs] of Object.entries({ 'one source': ['A1'], 'one source repeated': ['A1', 'A1'], 'frameworks only': [framework] })) {
  assert.ok(official(refs) < 2, `Expected the source rule to reject: ${name}`);
}

// a new one-file use case or workshop has no list of its own in godeeper.json, so it uses its
// nearest parent route's list, which must still have at least 3 entries of 2 kinds.
const goDeeper = JSON.parse(read('src/data/godeeper.json'));
for (const route of [`use-cases/${id}/`, 'workshops/new-workshop/']) {
  assert.ok(!(route in goDeeper), `${route} must not have its own Go deeper list`);
  const list = deeperFor(goDeeper, route);
  assert.ok(list.length >= 3, `Go deeper for ${route} has ${list.length} entries, needs at least 3`);
  assert.ok(new Set(list.map((e) => e.kind)).size >= 2, `Go deeper for ${route} needs at least 2 kinds`);
}
console.log('contribution check: sources meet the 2-official rule; new use case and workshop routes get a Go deeper list');

if (process.argv.includes('--build')) {
  const target = join('src', 'content', 'usecases', `${id}.md`);
  assert.ok(!existsSync(target), `${target} already exists`);
  copyFileSync(fixture, target);
  try {
    execSync('npx astro build', { stdio: 'inherit' });
    execSync('node scripts/validate.mjs', { stdio: 'inherit' });
    const html = read(join('dist', 'use-cases', id, 'index.html'));
    assert.ok(html.includes('data-flow'), 'The built page shows the front-matter flow');
    assert.ok(html.includes(`id="${id}`) || html.includes(id), 'The flow keeps its ID');
    const deeper = /<section[^>]*class="[^"]*go-deeper[\s\S]*?<\/section>/.exec(html)?.[0] ?? '';
    const kinds = [...deeper.matchAll(/data-kind="([^"]+)"/g)].map((m) => m[1]);
    assert.ok(kinds.length >= 3 && new Set(kinds).size >= 2, `The built page has a Go deeper section of 3+ entries, 2+ kinds (got ${kinds.length})`);
    console.log('contribution check: build and validate pass with the fixture added as a new use case');
  } finally {
    rmSync(target, { force: true });
    console.log(`contribution check: removed ${target}; rebuild before deploying`);
  }
}
