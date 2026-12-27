// Shared behaviour for every FlowDiagram on a page. Plays once when the figure scrolls into view,
// then settles with every checkpoint lit. Replay, Previous step and Next step move the highlighted node, the packet and
// the caption together. Reduced motion: the packet never travels and nothing plays by itself; stepping still works.
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const STEP_MS = 1100;
const TRAVEL_MS = 900;

function setup(fig: HTMLElement) {
  type Pt = [number, number];
  // rests[n - 1]: where the packet stops for step n (on an arrow, off every label). routes[n - 2]: the chain of drawn
  // edge segments, each in its arrow's direction, that leads to step n. It starts at step n - 1 when an outgoing chain
  // reaches step n, otherwise at the new branch's origin (the packet restarts there and never runs against an arrow).
  // It is empty when nothing leads to step n: the packet then restarts on step n's own arrow.
  const { rests, routes }: { rests: Pt[]; routes: Pt[][] } = JSON.parse(fig.dataset.routes ?? '{"rests":[[0,0]],"routes":[]}');
  const rest = (n: number): Pt => rests[Math.max(n, 1) - 1] ?? rests[0];
  const steps = [...fig.querySelectorAll<HTMLLIElement>('.flow-steps > li')];
  const nodes = [...fig.querySelectorAll<SVGGElement>('.flow-node[data-step]')];
  const packet = fig.querySelector<SVGCircleElement>('.flow-packet');
  const caption = fig.querySelector<HTMLElement>('.flow-caption');
  const settledCaption = caption?.textContent ?? '';
  let current = 0;
  let timer: number | undefined;
  let frame: number | undefined;
  const place = (p: Pt) => { packet?.setAttribute('cx', String(p[0])); packet?.setAttribute('cy', String(p[1])); };
  // Moves the packet along the drawn route (a chain of edge segments), so it never cuts across the diagram. A route
  // that starts at a branch origin begins with the packet placed there.
  const travel = (pts: Pt[]) => {
    if (frame) cancelAnimationFrame(frame);
    const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    const total = lens.reduce((a, b) => a + b, 0);
    const t0 = performance.now();
    fig.setAttribute('data-travelling', '');
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / TRAVEL_MS);
      let d = (1 - (1 - t) ** 2) * total, i = 0;
      while (i < lens.length - 1 && d > lens[i]) d -= lens[i++];
      const k = lens[i] ? Math.min(1, d / lens[i]) : 1;
      place([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]);
      if (t < 1) frame = requestAnimationFrame(tick);
      else { frame = undefined; fig.removeAttribute('data-travelling'); }
    };
    frame = requestAnimationFrame(tick);
  };

  const show = (n: number) => {
    const from = current;
    current = n;
    fig.dataset.current = String(n);
    for (const node of nodes) {
      const s = Number(node.dataset.step);
      node.toggleAttribute('data-lit', n === 0 || s <= n);
      node.toggleAttribute('data-active', s === n);
    }
    steps.forEach((li, i) => li.toggleAttribute('data-active', i + 1 === n));
    if (packet) {
      fig.classList.toggle('flow-moving', n > 0 && !reduce());
      if (frame) { cancelAnimationFrame(frame); frame = undefined; fig.removeAttribute('data-travelling'); }
      if (from === n - 1 && n > 1 && !reduce() && routes[n - 2]?.length) travel(routes[n - 2]);
      else place(rest(Math.max(n, 1)));
    }
    if (caption) caption.textContent = n === 0 ? settledCaption : `${steps[n - 1].parentElement?.classList.contains('named-steps') ? '' : `Step ${n} of ${steps.length}: `}${steps[n - 1].textContent?.replace(/\s*\[[\d, ]+\]\s*$/, '').trim()}`;
  };
  const stop = () => { if (timer) clearTimeout(timer); timer = undefined; };
  const play = () => {
    stop();
    show(1);
    const tick = () => {
      if (current < steps.length) { show(current + 1); timer = window.setTimeout(tick, STEP_MS); }
      else timer = window.setTimeout(() => { fig.classList.remove('flow-moving'); timer = undefined; }, STEP_MS);
    };
    timer = window.setTimeout(tick, STEP_MS);
  };

  fig.querySelector('[data-flow-action="replay"]')?.addEventListener('click', () => (reduce() ? (stop(), show(1)) : play()));
  fig.querySelector('[data-flow-action="next"]')?.addEventListener('click', () => { stop(); show(current >= steps.length ? 1 : current + 1); });
  fig.querySelector('[data-flow-action="prev"]')?.addEventListener('click', () => { stop(); show(current <= 1 ? steps.length : current - 1); });

  if (!reduce() && 'IntersectionObserver' in window) {
    // Watch the drawing itself, not the whole figure with its step list: on a short landscape screen the figure can
    // never be 40% visible. Play once 40% of the drawing is in view, or it fills half the viewport height.
    const visual = fig.querySelector<HTMLElement>('.flow-visual');
    const io = new IntersectionObserver((entries) => {
      const seen = entries.some((e) => e.isIntersecting && (e.intersectionRatio >= 0.4 || e.intersectionRect.height >= (e.rootBounds?.height ?? innerHeight) * 0.5));
      if (seen) { io.disconnect(); play(); }
    }, { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] });
    if (visual) io.observe(visual);
  }
}

document.querySelectorAll<HTMLElement>('[data-flow]').forEach(setup);
