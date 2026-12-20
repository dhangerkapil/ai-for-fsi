import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import learn from './data/learn.json';
import { capabilities, linkableRepos, pillarIds, segments, stages } from './data/taxonomy';

// Every content type is one file per entry; file names become IDs.
const entries = (dir: string, pattern = '**/*.md') => glob({
  pattern,
  base: `./src/content/${dir}`,
  generateId: ({ entry }) => {
    const id = entry.replace(/\.(md|ya?ml|json)$/, '');
    if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) throw new Error(`Use a lowercase, hyphenated filename: ${dir}/${entry}`);
    return id;
  },
});

const learnId = z.string().refine((id) => Object.hasOwn(learn, id), 'Use an ID from src/data/learn.json');
// Only the repositories in src/data/catalog.json can appear; any other fails the build.
const repo = z.enum(linkableRepos);
const segment = z.enum(segments);
const capability = z.enum(capabilities);
const pillar = z.enum(pillarIds);
const stage = z.enum(stages);
const date = z.iso.date();
// Ordered maturity stages, e.g. ['1', '2'] for "stage 1, then stage 2". Each stage appears once, in path order.
const stageSequence = z.array(stage).min(1).refine((s) => s.every((x, i) => i === 0 || stages.indexOf(x) > stages.indexOf(s[i - 1])), 'List stages once each, in path order');
// Field evidence. source is the internal challenge record (never rendered; validate.mjs blocks it in dist).
// basis says what the count means: exact distinct customers, an "N+" lower bound, or qualitative only.
const evidence = z.discriminatedUnion('basis', [
  z.object({ source: z.string().regex(/^C-(?:F|RA)-\d+$/), basis: z.literal('customers'), count: z.number().int().min(1) }).strict(),
  z.object({ source: z.string().regex(/^C-(?:F|RA)-\d+$/), basis: z.literal('customers-at-least'), count: z.number().int().min(1) }).strict(),
  z.object({ source: z.string().regex(/^C-(?:F|RA)-\d+$/), basis: z.literal('qualitative') }).strict(),
]);
const text = (min = 20) => z.string().min(min);

const workshops = defineCollection({
  loader: entries('workshops'),
  schema: z.object({
    title: text(5),
    tagline: text(),
    repo,
    startHere: z.url(),
    audience: z.array(text(3)).min(1),
    level: z.enum(['100', '200', '300', '400', 'Mixed']),
    duration: text(3),
    format: z.array(z.enum(['In person', 'Remote', 'Self-paced', 'Hands-on'])).min(1),
    // Tracks group modules. moduleCount is the number of available hands-on modules the repository lists, which the home stats use.
    moduleCount: z.number().int().min(1),
    tracks: z.array(z.object({ title: text(3), duration: text(2), build: text(10), modules: z.number().int().min(1).optional(), url: z.url().optional() })).min(1),
    prerequisites: z.object({
      subscription: text(),
      roles: z.array(text(3)).min(1),
      models: z.array(text(3)).min(1),
      quota: text(),
      cost: text(),
      cleanup: text(),
      tools: z.array(text(2)).default([]),
    }),
    // The workshop's own readiness check and first exercise, as its repository states them.
    getStarted: z.object({
      readiness: text(),
      steps: z.array(text(10)).min(1),
      preview: text().optional(),
    }),
    outcomes: z.array(text(10)).min(2),
    segments: z.array(segment).min(1),
    capabilities: z.array(capability).min(1),
    pillars: z.array(pillar).default([]),
    featured: z.boolean().default(false),
    status: z.enum(['current', 'being-updated']),
    reviewed: date,
    commit: z.string().regex(/^[0-9a-f]{7,40}$/).optional(),
  }).strict(),
});

const samples = defineCollection({
  loader: entries('samples'),
  schema: z.object({
    title: text(5),
    summary: text(),
    repo,
    startHere: z.url(),
    type: z.enum(['Use-case sample', 'Demo', 'Solution accelerator', 'Tool']),
    level: z.enum(['100', '200', '300', '400']),
    segments: z.array(segment).min(1),
    capabilities: z.array(capability).min(1),
    pillars: z.array(pillar).default([]),
    does: z.array(text(10)).min(1),
    doesNot: z.array(text(10)).min(1),
    prerequisites: z.array(text(5)).min(1),
    cost: text(),
    image: z.object({ src: z.string().regex(/^repos\/[\w./-]+\.(svg|png|webp)$/), alt: text(10) }).optional(),
    status: z.enum(['current', 'being-updated']),
    reviewed: date,
  }).strict(),
});

const usecases = defineCollection({
  loader: entries('usecases'),
  schema: z.object({
    title: text(5),
    summary: text(),
    segments: z.array(segment).min(1),
    pattern: z.enum(['Document intelligence', 'Knowledge assistant', 'Multi-agent workflow', 'Transactional agent', 'Data enrichment', 'Platform foundation', 'Model customization', 'Enablement']),
    capabilities: z.array(capability).min(1),
    stages: stageSequence,
    crossStage: z.boolean().default(false),
    job: text(),
    built: z.array(z.object({ step: text(3), detail: text(10), learn: z.array(learnId).default([]) })).min(2),
    hard: z.array(z.object({ text: text(10), pillar })).min(1),
    workshops: z.array(reference('workshops')).default([]),
    samples: z.array(reference('samples')).default([]),
    evidence: evidence.optional(),
  }).strict(),
});

const pillars = defineCollection({
  loader: entries('pillars'),
  schema: z.object({
    title: text(5),
    short: text(3),
    order: z.number().int().positive(),
    summary: text(),
    icon: z.string().min(2),
    whyItHappens: text(),
    whatWorks: z.array(z.object({ step: text(5), detail: text(10), learn: z.array(learnId).default([]) })).min(3),
    checklist: z.array(text(10)).min(3),
    learn: z.array(learnId).min(1),
    guides: z.array(reference('guides')).default([]),
    selfCheck: z.array(z.object({ id: z.string().regex(/^[a-z0-9-]+$/), question: text(10), fix: text(10) })).min(4).max(6),
  }).strict(),
});

const practices = defineCollection({
  loader: entries('practices'),
  schema: z.object({
    number: z.number().int().min(1).max(14),
    title: text(10),
    part: z.enum(['Design and security', 'Release and operations']),
    pillar,
    summary: text(40),
    watchFor: z.array(text(10)).min(2).max(3),
    check: text(10),
    learn: z.array(learnId).default([]),
    post: reference('writing'),
    preview: z.array(z.string()).default([]),
  }).strict(),
});

const patterns = defineCollection({
  loader: entries('patterns'),
  schema: z.object({
    title: text(10),
    pillar,
    secondary: z.array(pillar).default([]),
    segments: z.array(z.union([segment, z.literal('Cross-FSI')])).min(1),
    stage: z.enum(['Explore', 'PoC', 'Pilot', 'Production', 'Scale']),
    evidence,
    quote: text(10),
    why: text(),
    worked: text(),
    learn: z.array(learnId).default([]),
    repos: z.array(repo).default([]),
  }).strict(),
});

const guides = defineCollection({
  loader: entries('guides'),
  schema: z.object({
    title: text(10),
    summary: text(),
    audience: z.array(text(3)).min(1),
    pillars: z.array(pillar).min(1),
    whenYouNeedIt: text(),
    checks: z.array(text(10)).min(1),
    traps: z.array(text(10)).min(1),
    learn: z.array(learnId).min(1),
    repos: z.array(repo).default([]),
    reviewed: date,
  }).strict(),
});

const paths = defineCollection({
  loader: entries('paths'),
  schema: z.object({
    title: text(5),
    stage: z.enum(['1', '2', '3', 'scale']),
    label: text(3),
    summary: text(),
    gate: text(10),
    steps: z.array(z.object({ title: text(3), href: z.string().min(1), kind: z.enum(['Page', 'Workshop', 'Sample', 'Guide', 'Learn']) })).min(3),
  }).strict(),
});

const writing = defineCollection({
  loader: entries('writing'),
  schema: z.object({
    title: text(10),
    date,
    venue: text(5),
    url: z.url(),
    summary: text(40),
    tags: z.array(z.string().min(2)).min(1),
    pillars: z.array(pillar).default([]),
  }).strict(),
});

const changelog = defineCollection({
  loader: file('src/content/changelog.json'),
  schema: z.object({ id: z.string(), date, title: text(5), detail: text(10), href: z.string().optional() }).strict(),
});

const glossary = defineCollection({
  loader: file('src/content/glossary.json'),
  schema: z.object({ id: z.string(), term: text(2), definition: text(20), learn: learnId.optional() }).strict(),
});

const faq = defineCollection({
  loader: file('src/content/faq.json'),
  schema: z.object({
    id: z.string(),
    question: text(10),
    answer: text(20),
    topic: z.enum(['Data handling', 'Residency', 'Models', 'Costs', 'Workshops', 'This site']),
    learn: z.array(learnId).default([]),
  }).strict(),
});

export const collections = { workshops, samples, usecases, pillars, practices, patterns, guides, paths, writing, changelog, glossary, faq };
