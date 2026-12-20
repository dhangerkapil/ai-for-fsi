export interface SearchItem {
  title: string;
  href: string;
  kind: string;
  context: string;
  terms: string;
}

function words(text: string) {
  return text.toLowerCase().replace(/[+()]/g, '').split(/[^a-z0-9]+/).filter(Boolean);
}

function nearMatch(term: string, word: string) {
  if (term.length < 5 || Math.abs(term.length - word.length) > 1) return false;
  let i = 0;
  while (i < term.length && term[i] === word[i]) i++;
  if (term.length !== word.length) {
    return term.length > word.length
      ? term.slice(i + 1) === word.slice(i)
      : term.slice(i) === word.slice(i + 1);
  }
  return term.slice(i + 1) === word.slice(i + 1)
    || (term[i] === word[i + 1] && term[i + 1] === word[i] && term.slice(i + 2) === word.slice(i + 2));
}

export function search(items: SearchItem[], query: string) {
  const terms = words(query);
  if (!terms.length) return items;
  return items.map((item) => {
    const title = words(item.title);
    const index = [...title, ...words(`${item.context} ${item.terms} ${item.kind}`)];
    let score = 0;
    for (const term of terms) {
      if (title.includes(term)) score += 6;
      else if (title.some((word) => word.startsWith(term))) score += 5;
      else if (index.includes(term)) score += 4;
      else if (/\d/.test(term)) return { item, score: 0 };
      else if (index.some((word) => word.startsWith(term))) score += 2;
      else if (index.some((word) => nearMatch(term, word))) score++;
      else return { item, score: 0 };
    }
    return { item, score };
  }).filter((hit) => hit.score > 0).sort((a, b) => b.score - a.score).map((hit) => hit.item);
}
