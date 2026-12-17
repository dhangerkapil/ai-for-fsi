import { getCollection, type CollectionEntry } from 'astro:content';
import { cases, sectors } from '../data/cases';
import sources from '../data/sources.json';
import { caseUrl, workshopUrl } from './routes';
import type { SearchItem } from './search';

export type Resource = CollectionEntry<'resources'>;

const formats = ['Lab', 'Workshop', 'Sample', 'Guide'];

export const savedKey = (id: string) => `fsi:saved:v1:${id}`;

export async function publishedResources() {
  const all = await getCollection('resources', ({ data }) => data.status === 'published');
  return all.sort((a, b) => formats.indexOf(a.data.kind) - formats.indexOf(b.data.kind) || a.data.title.localeCompare(b.data.title));
}

export function linkFor({ id, data }: Resource) {
  const source = sources[data.source as keyof typeof sources];
  if (!Object.hasOwn(sources, data.source) || 'exclude' in source) {
    throw new Error(`Unapproved content source: ${id}`);
  }
  const repo = `https://github.com/dhangerkapil/${data.source}`;
  const pinned = `${repo}/blob/${source.revision}/${data.file}`;
  const module = data.source === 'foundry-compute-finetuning'
    && data.file.match(/^docs\/labs\/(lab03[a-d])\.md$/);
  const url = module
    ? `https://dhangerkapil.github.io/foundry-compute-finetuning/labs/${module[1]}#do`
    : pinned;
  return { title: data.title, kind: data.kind, href: workshopUrl(id), url, pinned };
}

export function searchIndex(resources: Resource[]): SearchItem[] {
  return [
    ...cases.map((item) => ({
      title: item.title, href: caseUrl(item), kind: 'Case',
      context: `${sectors[item.sector]} · ${item.topic}`,
      terms: item.keywords,
    })),
    ...resources.map(({ id, data }) => ({
      title: data.title, href: workshopUrl(id), kind: data.kind,
      context: `${data.sectors.map((s) => sectors[s]).join(' / ')} · ${data.topic}`,
      terms: [data.summary, data.audience, ...data.tags].join(' '),
    })),
  ];
}
