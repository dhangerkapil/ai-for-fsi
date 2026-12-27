// Cites each step of a guide's procedure. stepRefs[i] lists the source IDs for item i of the first top-level ordered
// list in the rendered Markdown. Each step gets data-cited (scripts/validate.mjs checks it holds a citation) and a
// citation group with the same markup as Cite.astro, placed before any nested list. Numbers follow first use.
// Inline citations in plain Markdown bodies: "[cite:X13]" or "[cite:I3, J1]" becomes the same markup as Cite.astro,
// numbered from the page's References order. citeTokenIds lists the IDs so the page can add them to that order.
const citeToken = /\[cite:\s*([A-Z]+\d+(?:\s*,\s*[A-Z]+\d+)*)\s*\]/g;
export const citeTokenIds = (text: string) => [...text.matchAll(citeToken)].flatMap((m) => m[1].split(',').map((s) => s.trim()));
export function citeTokens(html: string, order: string[]) {
  return html.replace(citeToken, (_, list: string) => {
    const nums = [...new Set(list.split(',').map((s) => s.trim()))].map((id) => {
      const n = order.indexOf(id) + 1;
      if (!n) throw new Error(`${id} is cited but missing from the page's References list`);
      return { id, n };
    }).sort((a, b) => a.n - b.n);
    return `<span class="cite">[${nums.map((c) => `<a href="#ref-${c.id}" aria-label="Reference ${c.n}">${c.n}</a>`).join(', ')}]</span>`;
  });
}

export function citeSteps(html: string, stepRefs: string[][]) {
  const order = [...new Set(stepRefs.flat())];
  const group = (ids: string[]) => {
    const nums = [...new Set(ids)].map((id) => ({ id, n: order.indexOf(id) + 1 })).sort((a, b) => a.n - b.n);
    return `<span class="cite">[${nums.map((c) => `<a href="#ref-${c.id}" aria-label="Reference ${c.n}">${c.n}</a>`).join(', ')}]</span>`;
  };
  const start = html.search(/<ol[\s>]/);
  if (start < 0) {
    if (stepRefs.length) throw new Error('stepRefs is set but the guide has no ordered list of steps');
    return { html, order };
  }
  const tag = /<(\/?)(ol|ul|li)\b[^>]*>/g;
  tag.lastIndex = start;
  let out = html.slice(0, start);
  let at = start;
  let depth = 0;
  let step = -1;
  let pending = false;
  for (let m = tag.exec(html); m; m = tag.exec(html)) {
    const [text, close, name] = m;
    const insert = () => {
      if (pending) out += ` ${group(stepRefs[step])}`;
      pending = false;
    };
    out += html.slice(at, m.index);
    at = m.index + text.length;
    if (name === 'li') {
      if (depth === 1 && !close) {
        step++;
        pending = step < stepRefs.length;
        // A step beyond stepRefs is still marked, so scripts/validate.mjs reports it as uncited.
        out += text.replace(/^<li/, '<li data-cited');
        continue;
      }
      if (depth === 1 && close) insert();
      out += text;
      continue;
    }
    if (close) depth--;
    else {
      if (depth === 1) insert();
      depth++;
    }
    out += text;
    if (depth === 0) break;
  }
  if (step + 1 < stepRefs.length) throw new Error(`stepRefs has ${stepRefs.length} entries but the guide has ${step + 1} steps`);
  return { html: out + html.slice(at), order };
}
