// Keep the route's ranked sources. If citations leave too few choices, try its
// parent routes, then Home. The validator checks the rendered URLs as well.
export type DeeperEntry = { id: string; kind: string };

export function sourceKey(href: string): string {
  return href.split(/[?#]/, 1)[0].replace(/\/+$/, '');
}

export function deeperFor(
  map: Record<string, DeeperEntry[]>,
  route: string,
  referenceIds: string[] = [],
  urlFor: (id: string) => string = (id) => id,
): DeeperEntry[] {
  const seen = new Set(referenceIds.map((id) => sourceKey(urlFor(id))));
  const result: DeeperEntry[] = [];
  const kinds = new Set<string>();
  const parts = route.split('/').filter(Boolean);
  for (let n = parts.length; n >= 0; n--) {
    const key = n === 0 ? '' : parts.slice(0, n).join('/') + '/';
    for (const entry of map[key] ?? []) {
      const url = sourceKey(urlFor(entry.id));
      if (seen.has(url)) continue;
      // Leave the last position available for a second kind.
      if (result.length === 4 && kinds.size === 1 && kinds.has(entry.kind)) continue;
      seen.add(url);
      result.push(entry);
      kinds.add(entry.kind);
      if (result.length === 5) return result;
    }
    if (result.length >= 3 && kinds.size >= 2) break;
  }
  return result;
}
