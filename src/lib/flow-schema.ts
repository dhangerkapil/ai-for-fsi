import { z } from 'astro/zod';
import type { Flow } from './flow';

// Front-matter version of the Flow type in ./flow.ts, so a new use case or workshop can carry its "How it works" diagram
// in its own content file (src/content.config.ts). Pages use the src/data/flows/usecases.ts registry first and this
// inline flow otherwise. The rules match what scripts/validate.mjs checks in the built page: four or more steps, each
// lighting a known node and citing at least one source. `at` and `paths` are optional: without them the nodes stack in
// order and one path joins them top to bottom. Kept free of astro:content imports so tests/contribution.check.mjs can
// run it under plain Node.
const slug = z.string().regex(/^[a-z0-9][a-z0-9-]*$/, 'Use a lowercase, hyphenated ID');
const words = (min: number) => z.string().min(min);

export const flowSchema = (isSource: (id: string) => boolean, repos: readonly [string, ...string[]]) => z.object({
  id: slug,
  title: words(5),
  caption: words(20),
  synthesis: z.boolean().optional(),
  source: z.enum(repos).optional(),
  nodes: z.array(z.object({
    id: slug,
    // FlowDiagram wraps a label onto two lines and fails the build if it still doesn't fit.
    label: words(2),
    group: slug.optional(),
    // [column, row]; FlowDiagram allows at most five columns.
    at: z.tuple([z.number().int().min(0).max(4), z.number().int().min(0)]).optional(),
  }).strict()).min(2),
  groups: z.array(z.object({ id: slug, label: words(2) }).strict()).optional(),
  paths: z.array(z.array(slug).min(2)).min(1).optional(),
  steps: z.array(z.object({
    node: slug,
    check: words(3),
    text: words(20),
    refs: z.array(z.string().refine(isSource, 'Cite an ID from src/data/learn.json or GH:<allowlisted repo>[/path]')).min(1),
  }).strict()).min(4),
  mistakes: z.array(words(10)).optional(),
}).strict().superRefine((f, ctx) => {
  const ids = f.nodes.map((n) => n.id);
  const known = new Set(ids);
  const groups = new Set((f.groups ?? []).map((g) => g.id));
  if (known.size !== ids.length) ctx.addIssue({ code: 'custom', path: ['nodes'], message: 'Node IDs must be unique' });
  const cells = f.nodes.filter((n) => n.at).map((n) => n.at!.join());
  if (cells.length && cells.length !== ids.length) ctx.addIssue({ code: 'custom', path: ['nodes'], message: 'Give every node an `at` cell, or none' });
  if (new Set(cells).size !== cells.length) ctx.addIssue({ code: 'custom', path: ['nodes'], message: 'Two nodes share a grid cell' });
  f.nodes.forEach((n, i) => {
    if (n.group && !groups.has(n.group)) ctx.addIssue({ code: 'custom', path: ['nodes', i, 'group'], message: `Unknown group ${n.group}` });
  });
  (f.paths ?? []).forEach((p, i) => p.forEach((id, j) => {
    if (!known.has(id)) ctx.addIssue({ code: 'custom', path: ['paths', i, j], message: `Unknown node ${id}` });
  }));
  f.steps.forEach((s, i) => {
    if (!known.has(s.node)) ctx.addIssue({ code: 'custom', path: ['steps', i, 'node'], message: `Unknown node ${s.node}` });
  });
}).transform((f): Flow => ({ ...f, paths: f.paths ?? [f.nodes.map((n) => n.id)] }));

// A source ID a flow step can cite: a key of learn.json, or GH:<repo> / GH:<repo>/<path> for an allowlisted repository.
export const sourceCheck = (learnIds: Iterable<string>, repos: Iterable<string>) => {
  const learn = new Set(learnIds), allowed = new Set(repos);
  return (id: string) => (id.startsWith('GH:') ? allowed.has(id.slice(3).split('/')[0]) && !/\s/.test(id) : learn.has(id));
};
