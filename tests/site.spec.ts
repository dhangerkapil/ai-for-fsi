import AxeBuilder from '@axe-core/playwright';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, type Locator, type Page } from '@playwright/test';
import { level, nextActions, phaseScore, phases } from '../src/data/finops-selfcheck';

const pages = ['', 'start/', 'workshops/', 'use-cases/', 'production/', 'production/practices/', 'production/architecture/', 'production/security/', 'finops/billing/', 'finops/plan/', 'finops/track/', 'finops/control/', 'finops/optimize/', 'finops/commitments/', 'finops/agents/', 'production/security/identity/', 'production/security/networking/', 'production/security/data-protection/', 'production/security/guardrails/', 'production/security/tools-actions/', 'production/security/threats/', 'production/governance/', 'production/governance/model-risk/', 'production/governance/policy-and-protection/', 'production/governance/compliance-evidence/', 'production/governance/review-pack/', 'finops/', 'finops/self-check/', 'resources/', 'writing/', 'about/', ...['agent-design', 'capacity-throughput', 'cost-billing', 'evaluation-quality', 'knowledge-retrieval', 'model-lifecycle', 'multi-model', 'observability-operations', 'poc-to-production', 'skills-enablement'].map((p) => `production/${p}/`)];

async function axe(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
}

const operations = 'workshops/foundry-operations-deep-dives/';
for (const path of [...pages, operations]) {
  for (const theme of ['light', 'dark'] as const) {
    test(`/${path} has no axe violations in ${theme}`, async ({ page }) => {
      test.setTimeout(60_000);
      await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
      await page.goto(path);
      await expect(page.locator('main h1')).toHaveCount(1);
      await axe(page);
      if (path === operations) console.log(`axe ${theme} passed: ${page.url()}`);
    });
  }
}

// Inventory the Markdown collection so a new guide automatically joins both viewport passes.
const guides = readdirSync(join('src', 'content', 'guides')).filter((name) => name.endsWith('.md'));
for (const guide of guides) {
  for (const width of [375, 1440]) {
    for (const colorScheme of ['light', 'dark'] as const) {
      test(`guide ${guide} at ${width} in ${colorScheme} supports keyboard scrolling and axe`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
        await page.goto(`guides/${guide.slice(0, -3)}/`);
        await expect(page.locator('main h1')).toHaveCount(1);
        await page.evaluate(() => document.fonts.ready.then(() => true));
        await axe(page);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
        const tables = page.locator('.guide-table');
        await expect(tables).toHaveCount(await page.locator('.prose table').count());
        let tabsLeft = await page.locator('a[href], button, input, select, textarea, summary, [tabindex]').count() + 2;
        const tab = async () => {
          expect(tabsLeft--, 'Forward keyboard traversal must reach and leave each table').toBeGreaterThan(0);
          await page.keyboard.press('Tab');
        };
        for (const region of await tables.all()) {
          const topic = await region.locator('thead th').first().innerText();
          await expect(region).toHaveAccessibleName(`${await page.locator('main h1').innerText()}, ${topic}`);
          const distance = await region.evaluate((el) => el.scrollWidth - el.clientWidth);
          if (distance <= 1) {
            await expect(region).toHaveAttribute('tabindex', '-1');
            await expect(region).toHaveAccessibleDescription('');
            await expect(region).not.toHaveAttribute('data-overflow');
            continue;
          }
          await expect(region).toHaveAccessibleDescription(/arrow keys to scroll/);
          await expect(region).toHaveAttribute('data-overflow', '');
          while (!(await region.evaluate((el) => el.matches(':focus')))) await tab();
          await expect.poll(async () => {
            const left = await region.evaluate((el) => el.scrollWidth - el.clientWidth - el.scrollLeft);
            if (left > 1) {
              for (let i = 0; i < Math.min(12, Math.ceil(left / 30)); i++) await page.keyboard.press('ArrowRight');
            }
            return left;
          }, { intervals: [50, 100] }).toBeLessThanOrEqual(1);
          expect(await region.evaluate((el) => {
            const cell = el.querySelector('thead th:last-child')!.getBoundingClientRect();
            const left = el.getBoundingClientRect().left + el.clientLeft;
            return cell.width > 0 && cell.right > left && cell.right <= left + el.clientWidth + 1;
          })).toBe(true);
          do { await tab(); } while (await region.evaluate((el) => el.matches(':focus-within')));
        }
      });
    }
  }
}

test('guide tables retain keyboard access without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: { width: 375, height: 812 } });
  try {
    const page = await context.newPage();
    await page.goto('guides/layer-controls-for-agents/');
    const region = page.getByRole('region', { name: /, Risk$/ });
    await expect(region).toHaveAttribute('tabindex', '0');
    await region.focus();
    await page.keyboard.press('ArrowRight');
    await expect.poll(() => region.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
  } finally {
    await context.close();
  }
});

const contentCount = (dir: string) => readdirSync(join('src', 'content', dir), { recursive: true }).filter((f) => String(f).endsWith('.md')).length;
// Microsoft is checked from each URL's host, independently of the catalog's own kind field: a microsoft.com host or a
// Microsoft GitHub organization. Third-party frameworks in the catalog (OWASP, MITRE, NIST, FinOps Foundation) are not.
const microsoftHost = (u: string) => {
  const { hostname, pathname } = new URL(u);
  return hostname === 'microsoft.com' || hostname.endsWith('.microsoft.com') || (hostname === 'github.com' && /^\/(microsoft|Azure|Azure-Samples)\//i.test(pathname));
};

test('home starts with goals, not counts', async ({ page }) => {
  await page.goto('');
  await expect(page.locator('.stats')).toHaveCount(0);
  const goals = page.locator('[data-goals] > li');
  await expect(goals.first().locator('.cite a')).toHaveAttribute('href', '#ref-P5');
  expect(await goals.count()).toBeGreaterThanOrEqual(4);
  expect(await goals.count()).toBeLessThanOrEqual(6);
  for (const goal of await goals.all()) {
    await expect(goal.locator('h3 a')).toHaveAttribute('href', /\/(start|production|finops|guides|use-cases)\//);
    await expect(goal.locator('.cite a').first()).toBeVisible();
  }
  // No count tiles come back in another form: the home page names no totals of practices, use cases, guides, workshops,
  // modules, steps, samples or sources. Deferred sections are scrolled into view and read through textContent, because
  // innerText can skip content that has not been laid out yet.
  for (const section of await page.locator('main section').all()) await section.scrollIntoViewIfNeeded();
  const text = ((await page.locator('main').textContent()) ?? '').replace(/\s+/g, ' ');
  expect(text).not.toMatch(/(?<![\d-])\d+ (practices|use cases|production pillars|pillars|implementation guides|guides|workshops|workshop modules|modules|notebooks|notebook|labs|lab|steps|working samples|samples|sources|Microsoft sources)\b/i);
  await expect(page.locator('.references summary')).toHaveText('Show the sources cited on this page');
  await expect(page.locator('.goals-note')).toContainText('fictional customer, account and transaction data');
  // The catalog's framework records are exactly its non-Microsoft hosts.
  const catalog = Object.values(JSON.parse(readFileSync(join('src', 'data', 'learn.json'), 'utf8'))) as { url: string; kind: string; publisher: string }[];
  expect(catalog.filter((l) => !microsoftHost(l.url)).map((l) => `${l.publisher} ${l.kind}`)).toEqual(catalog.filter((l) => l.kind === 'framework').map((l) => `${l.publisher} framework`));
});

test('home sources section links the stack capabilities on Learn', async ({ page }) => {
  await page.goto('');
  await page.locator('.hero-note a[href="#stack-sources"]').click();
  await expect(page.locator('#stack-sources')).toBeInViewport();
  const learn = JSON.parse(readFileSync(join('src', 'data', 'learn.json'), 'utf8'));
  // Each diagram layer lists the pages that back it, including MCP (B1, B4), Claude and open models (N1, N4), private networking (C1) and red teaming (I4).
  const layers: [string, string[]][] = [
    ['Security and governance', ['D1', 'C1', 'K2']], ['AI gateway', ['E1']], ['Agents', ['B1', 'J3', 'B2']],
    ['Knowledge and tools', ['M1', 'M6', 'B4', 'B5']], ['Models', ['N1', 'N4']], ['Evaluation and observability', ['I1', 'I2', 'I4', 'J1']],
  ];
  for (const [layer, ids] of layers) {
    const group = page.locator('.source-group').filter({ has: page.locator('h3').getByText(layer, { exact: true }) });
    for (const id of ids) {
      await expect(group.locator(`.cite a[href="#ref-${id}"]`), `${id} cited under ${layer}`).toHaveCount(1);
      await expect(page.locator(`.references li#ref-${id} a[href="${learn[id].url}"]`), `${id} in References`).toHaveCount(1);
    }
  }
  // A cited source shows its title without any release status, and no Preview or GA chip renders.
  await expect(page.locator(`a[href="${learn.B2.url}"]`)).toHaveText(learn.B2.title.replace(/\s*\((?:public |limited )?preview\)/gi, ''));
  await expect(page.locator('[data-release-scope], .learn-label, .chip.preview, .chip.ga')).toHaveCount(0);
});

for (const path of ['', 'production/security/']) {
  test(`/${path} footer points readers to the linked documentation for current availability`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('footer.site-footer [data-footer-currency]')).toHaveText('Features change often. Check the linked Microsoft documentation for current availability and terms.');
  });
}

test('a numbered citation opens its source for keyboard users and direct links', async ({ page }) => {
  await page.goto('finops/billing/');
  const sources = page.locator('.reference-sources');
  await expect(sources).not.toHaveAttribute('open', '');
  const charges = page.locator('.meter-map');
  await charges.locator('summary').press('Enter');
  const cite = charges.locator('.cite a').first();
  const hash = await cite.evaluate((a: HTMLAnchorElement) => a.hash);
  await cite.press('Enter');
  await expect(page.locator(hash)).toBeFocused();
  await expect(page.locator(hash)).toBeInViewport();
  await expect(sources).toHaveAttribute('open', '');
  await axe(page);
  await page.reload();
  await expect(page.locator(hash)).toBeInViewport();
  await expect(page.locator(`${hash} a`)).toBeVisible();
});

test('flow diagram steps forward and back, and the step list stays the text equivalent', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('production/security/');
  const fig = page.locator('[data-flow="security-request"]');
  const total = await fig.locator('.flow-steps > li').count();
  await fig.getByRole('button', { name: 'Next step' }).click();
  await expect(fig.locator('.flow-caption')).toHaveText(new RegExp(`^Step 1 of ${total}: `));
  await expect(fig.locator('.flow-node[data-active]')).toHaveAttribute('data-step', '1');
  await fig.getByRole('button', { name: 'Next step' }).click();
  await fig.getByRole('button', { name: 'Previous step' }).click();
  await expect(fig.locator('.flow-caption')).toHaveText(new RegExp(`^Step 1 of ${total}: `));
  await expect(fig.locator('.flow-packet')).toHaveCSS('opacity', '0');
  await page.setViewportSize({ width: 390, height: 800 });
  await expect(fig.locator('.flow-visual')).toBeHidden();
  await expect(fig.locator('.flow-steps')).toBeVisible();
});

test('the hero source link meets AA contrast against the brightest rendered background behind it', async ({ page }) => {
  test.slow();
  const ratio = (a: number[], b: number[]) => {
    const lum = (c: number[]) => { const [r, g, bl] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * bl; };
    const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
    return (x + 0.05) / (y + 0.05);
  };
  const rgb = (s: string) => s.match(/\d+(\.\d+)?/g)!.slice(0, 3).map(Number);
  // Hides the note's text (the link wraps, so its box also covers words beside it), screenshots the link box, and
  // returns the brightest pixel: the gradient pseudo-elements included.
  const brightestBehind = async (link: ReturnType<Page['locator']>) => {
    const style = await page.addStyleTag({ content: '.hero-note, .hero-note * { color: transparent !important; text-decoration-color: transparent !important; }' });
    const png = (await link.screenshot({ animations: 'disabled' })).toString('base64');
    await style.evaluate((s) => (s as HTMLElement).remove());
    return page.evaluate(async (b64) => {
      const img = new Image();
      img.src = `data:image/png;base64,${b64}`;
      await img.decode();
      const c = document.createElement('canvas');
      [c.width, c.height] = [img.width, img.height];
      const ctx = c.getContext('2d')!;
      ctx.drawImage(img, 0, 0);
      const d = ctx.getImageData(0, 0, c.width, c.height).data;
      let best = [0, 0, 0], bestL = -1;
      for (let i = 0; i < d.length; i += 4) { const l = d[i] * 0.2126 + d[i + 1] * 0.7152 + d[i + 2] * 0.0722; if (l > bestL) { bestL = l; best = [d[i], d[i + 1], d[i + 2]]; } }
      return best;
    }, png);
  };
  for (const width of [375, 768, 1024, 1440]) {
    for (const theme of ['light', 'dark']) {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ colorScheme: theme as 'light' | 'dark', reducedMotion: 'reduce' });
      await page.goto('');
      const link = page.locator('.hero-note a[href="#stack-sources"]');
      await link.scrollIntoViewIfNeeded();
      const bg = await brightestBehind(link);
      expect(ratio(rgb(await link.evaluate((e) => getComputedStyle(e).color)), bg), `${theme} at ${width}px at rest`).toBeGreaterThanOrEqual(4.5);
      await link.hover();
      await page.waitForTimeout(400);
      expect(ratio(rgb(await link.evaluate((e) => getComputedStyle(e).color)), bg), `${theme} at ${width}px on hover`).toBeGreaterThanOrEqual(4.5);
    }
  }
});

test('the goals band never covers the hero checkpoint caption', async ({ page }) => {
  for (const width of [901, 1024, 1180, 1181, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('');
    const caption = await page.locator('#stack-caption').boundingBox();
    const stats = await page.locator('.goals-band').boundingBox();
    expect(stats!.y, `goals top vs caption bottom at ${width}px`).toBeGreaterThanOrEqual(caption!.y + caption!.height);
  }
});

test('hero diagram text stays at least 12 px where the diagram shows', async ({ page }) => {
  for (const width of [601, 901, 1024, 1181, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('');
    const smallest = await page.locator('.stack-diagram').evaluate((svg) => {
      const scale = svg.getBoundingClientRect().width / (svg as SVGSVGElement).viewBox.baseVal.width;
      return Math.min(...[...svg.querySelectorAll('text')].map((t) => parseFloat(t.getAttribute('font-size')!) * scale));
    });
    expect(smallest, `smallest hero text at ${width}px`).toBeGreaterThanOrEqual(12);
    await expect(page.locator('.stack-diagram .s-num')).toHaveText(['1', '2', '3', '4']);
  }
});

test('theme toggle persists', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('');
  await page.getByRole('button', { name: 'Dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('Escape dismisses a populated search and returns focus to the opener', async ({ page }) => {
  await page.goto('');
  const trigger = page.getByRole('button', { name: 'Search', exact: true });
  await trigger.focus();
  await page.keyboard.press('Enter');
  const query = page.getByRole('searchbox', { name: 'Search terms' });
  await query.fill('finops');
  await expect(page.locator('.search-results a').first()).toBeVisible();
  await query.press('Escape');
  await expect(page.locator('#search-dialog')).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test('search opens with the keyboard and finds an implementation guide', async ({ page }) => {
  await page.goto('');
  await page.keyboard.press('Control+k');
  const input = page.getByRole('searchbox', { name: 'Search terms' });
  await expect(input).toBeFocused();
  await input.fill('429');
  await expect(page.locator('.search-results a').first()).toContainText('429');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/guides\/throughput-and-429s\//);
});

test('mobile navigation reaches every link in a short landscape viewport and Escape restores focus', async ({ page }) => {
  await page.setViewportSize({ width: 812, height: 375 });
  await page.goto('');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(812);
  const menu = page.getByRole('button', { name: 'Menu' });
  await expect(menu).toBeInViewport();
  await menu.click();
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  const links = page.getByRole('navigation', { name: 'Main' }).getByRole('link');
  await expect(links).toHaveCount(8);
  const tabs = ['Start here', 'Workshops', 'Use cases', 'Production readiness', 'FinOps', 'Resources'];
  for (const name of tabs) await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name, exact: true })).toHaveCount(1);
  for (const link of await links.all()) {
    await link.scrollIntoViewIfNeeded();
    await expect(link).toBeInViewport();
  }
  await axe(page);
  await links.last().focus();
  await page.keyboard.press('Control+k');
  const query = page.getByRole('searchbox', { name: 'Search terms' });
  await query.fill('finops');
  await query.press('Escape');
  await expect(page.locator('#search-dialog')).not.toBeVisible();
  await expect(menu).toBeFocused();
  await menu.click();
  await links.last().focus();
  await page.keyboard.press('Escape');
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(menu).toBeFocused();
  await expect(links.first()).toBeHidden();
  await axe(page);
});

// The header switches to the menu button at 85em, so it tracks the browser's default font size.
// (78em fitted Windows fonts but overflowed by about 60 px with text spacing on Linux CI fonts; 85em also fits Verdana.)
// Text spacing is the WCAG 1.4.12 set: letter 0.12em, word 0.16em, line height 1.5. The wide-font tier adds Verdana (DejaVu Sans on Linux) on top.
// Narrow widths cover both sides of the 38em brand subtitle switch (measured with Verdana and text spacing at 16, 20 and 24 px). From 85em the header row uses a 96rem
// wrapper with compact link padding and no brand subtitle; the subtitle returns above 95em, so both sides of that switch are
// checked too, and the header row must never overflow its own box.
for (const fontSize of [16, 20, 24]) {
  for (const [spaced, wide] of [[false, false], [true, false], [true, true]]) {
    test(`header controls stay in the viewport around the menu switch at ${fontSize}px${spaced ? ' with text spacing' : ''}${wide ? ' in a wide font' : ''}`, async ({ page }) => {
      test.setTimeout(120_000);
      if (fontSize !== 16) await (await page.context().newCDPSession(page)).send('Page.setFontSizes', { fontSizes: { standard: fontSize } });
      const breakpoint = 85 * fontSize;
      for (const width of [375, 38 * fontSize, 38 * fontSize + 1, breakpoint, breakpoint + 1, 95 * fontSize, 95 * fontSize + 1, Math.max(1440, 95 * fontSize + 200)]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto('');
        if (spaced) await page.addStyleTag({ content: '* { letter-spacing: 0.12em !important; word-spacing: 0.16em !important; line-height: 1.5 !important; }' });
        if (wide) await page.addStyleTag({ content: "* { font-family: Verdana, 'DejaVu Sans', sans-serif !important; }" });
        const menu = page.getByRole('button', { name: 'Menu' });
        const compact = await menu.isVisible();
        expect(compact, `menu button at ${width}px`).toBe(width <= breakpoint);
        expect(await page.evaluate(() => document.documentElement.scrollWidth), `document width at ${width}px`).toBeLessThanOrEqual(width);
        expect(await page.locator('.header-row').evaluate((el) => el.scrollWidth - el.clientWidth), `header row overflow at ${width}px`).toBeLessThanOrEqual(1);
        expect(await page.locator('.brand small').isVisible(), `brand subtitle at ${width}px`).toBe(width > 95 * fontSize || (width > 38 * fontSize && width <= breakpoint));
        const controls = [page.locator('.search-open'), page.locator('.mode'), compact ? menu : page.getByRole('navigation', { name: 'Main' }).getByRole('link').last()];
        for (const control of controls) {
          const box = await control.boundingBox();
          expect(box && box.x >= 0 && box.x + box.width <= width, `control inside ${width}px`).toBe(true);
        }
        const kbd = page.locator('.search-open kbd');
        if (await kbd.isVisible()) expect(await kbd.evaluate((el) => el.getClientRects().length), `shortcut badge on one line at ${width}px`).toBe(1);
      }
    });
  }
}

// Keyboard-only journeys: every control is reached with Tab and operated with Enter, Space or arrow keys.
async function tabTo(page: Page, target: Locator, max = 250) {
  for (let i = 0; i < max; i++) {
    await page.keyboard.press('Tab');
    if (await target.evaluate((el) => el === document.activeElement)) return;
  }
  throw new Error(`Tab never reached ${target}`);
}

for (const theme of ['light', 'dark'] as const) {
  test(`security matrix stays inside the document width at 40em + 1 px and 768 px (${theme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
    for (const width of [40 * 16 + 1, 768]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('production/security/');
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `document width at ${width}px`).toBeLessThanOrEqual(width);
      const box = await page.locator('.matrix').boundingBox();
      expect(box && box.x >= 0 && box.x + box.width <= width, `matrix inside ${width}px`).toBe(true);
    }
  });
}

test.describe('keyboard only', () => {
  test('theme toggle works with Enter and Space', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('');
    const mode = page.locator('.mode');
    await tabTo(page, mode);
    await page.keyboard.press('Enter');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(mode).toHaveAttribute('aria-pressed', 'true');
    await page.keyboard.press('Space');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect(mode).toBeFocused();
  });

  test('use-case filters toggle with Space and reset with Enter', async ({ page }) => {
    await page.goto('use-cases/');
    const insurance = page.getByRole('button', { name: 'Insurance' });
    await tabTo(page, insurance);
    await page.keyboard.press('Space');
    await expect(insurance).toHaveAttribute('aria-pressed', 'true');
    expect(new URL(page.url()).search).toContain('Insurance');
    await tabTo(page, page.getByRole('button', { name: 'Reset' }));
    await page.keyboard.press('Enter');
    await expect(insurance).toHaveAttribute('aria-pressed', 'false');
  });

  test('self-check opens a pillar with Enter and answers with Space and arrow keys', async ({ page }) => {
    await page.goto('production/');
    const first = page.locator('.sc-pillar').first();
    await tabTo(page, first.locator('summary'));
    await page.keyboard.press('Enter');
    await expect(first).toHaveAttribute('open', '');
    const radios = first.locator('fieldset').first().locator('input[type="radio"]');
    await tabTo(page, radios.first());
    await page.keyboard.press('Space');
    await expect(radios.first()).toBeChecked();
    await page.keyboard.press('ArrowDown');
    await expect(radios.nth(1)).toBeChecked();
    await expect(radios.nth(1)).toBeFocused();
    await expect(page.locator('.sc-status')).toHaveText(/^1 of \d+ answered\.$/);
  });

  test('the workshop chooser answers with Space and arrow keys', async ({ page }) => {
    await page.goto('start/');
    for (const name of ['role', 'goal', 'format']) {
      const group = page.locator(`#chooser-form input[name="${name}"]`);
      await tabTo(page, group.first());
      await page.keyboard.press('Space');
      await expect(group.first()).toBeChecked();
      await page.keyboard.press('ArrowDown');
      await expect(group.nth(1)).toBeChecked();
    }
    await expect(page.locator('#chooser-result .pick')).toBeVisible();
    expect(new URL(page.url()).hash).toMatch(/^#role=[\w-]+&goal=[\w-]+&format=[\w-]+$/);
  });

  test('closing Search from the open menu returns focus to Menu', async ({ page }) => {
    await page.setViewportSize({ width: 1200, height: 900 });
    await page.goto('');
    const menu = page.getByRole('button', { name: 'Menu' });
    const dialog = page.locator('#search-dialog');
    for (const close of ['Escape', 'button']) {
      await tabTo(page, menu);
      await page.keyboard.press('Enter');
      await expect(menu).toHaveAttribute('aria-expanded', 'true');
      await page.keyboard.press('Tab');
      await page.keyboard.press('Control+k');
      await expect(dialog).toHaveAttribute('open', '');
      if (close === 'Escape') await page.keyboard.press('Escape');
      else {
        await tabTo(page, dialog.locator('.icon-button').first(), 20);
        await page.keyboard.press('Enter');
      }
      await expect(dialog).not.toHaveAttribute('open', '');
      await expect(menu, `focus after closing Search with ${close}`).toBeFocused();
      await page.keyboard.press('Shift+Tab');
    }
  });
});

test('hero renders readable text on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('');
  await expect(page.locator('.stack-diagram')).toBeHidden();
  const items = page.locator('.stack-list li');
  await expect(items).toHaveCount(6);
  const sizes = await items.locator('span').evaluateAll((els) => els.map((el) => parseFloat(getComputedStyle(el).fontSize)));
  expect(Math.min(...sizes)).toBeGreaterThanOrEqual(14);
});

test('search reveals same-page results, including the same fragment twice', async ({ page }) => {
  await page.goto('resources/');
  for (const how of ['Enter', 'click'] as const) {
    await page.keyboard.press('Control+k');
    const input = page.getByRole('searchbox', { name: 'Search terms' });
    await input.fill('spillover');
    const result = page.locator('.search-results a[href*="resources/#"]').first();
    await expect(result).toBeVisible();
    if (how === 'Enter') {
      await result.focus();
      await page.keyboard.press('Enter');
    } else await result.click();
    await expect(page.locator('#search-dialog')).not.toHaveAttribute('open', '');
    const id = await page.evaluate(() => location.hash.slice(1));
    expect(id).not.toBe('');
    await expect(page.locator(`[id="${id}"]`)).toBeFocused();
    await expect(page.locator(`[id="${id}"]`)).toBeInViewport();
    await page.evaluate(() => window.scrollTo(0, 0));
  }
});

test('Operations practice and source are reachable from the catalog, chooser and search', async ({ page }) => {
  const detail = `a[href="/ai-for-fsi/${operations}"]`;
  for (const route of ['', 'workshops/', 'use-cases/', 'use-cases/hands-on-enablement/']) {
    await page.goto(route);
    await expect(page.locator(`main ${detail}`).first()).toBeVisible();
  }
  await page.goto('start/#role=risk&goal=evaluate&format=workshop');
  await page.locator(`#chooser-result ${detail}`).first().press('Enter');
  await expect(page.locator('h1')).toHaveText('Foundry Operations Deep Dives');
  await page.setViewportSize({ width: 320, height: 800 });
  await expect(page.locator('.meta code')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('[data-start-here]')).toHaveAttribute('href', 'https://dhangerkapil.github.io/foundry-operations-deep-dives/');
  await expect(page.getByRole('link', { name: 'collateral case', exact: true })).toHaveAttribute('href', 'https://dhangerkapil.github.io/foundry-operations-deep-dives/#case/margin');
  await expect(page.getByRole('link', { name: 'workshop source and notebooks on GitHub' })).toHaveAttribute('href', 'https://github.com/dhangerkapil/foundry-operations-deep-dives');
  await expect(page.locator('#track-quality-and-reliability')).toBeVisible();
  await page.goto('');
  await page.getByRole('button', { name: 'Search', exact: true }).press('Enter');
  await page.getByRole('searchbox', { name: 'Search terms' }).fill('Foundry Operations Deep Dives');
  await page.locator(`.search-results ${detail}`).first().press('Enter');
  await expect(page.locator('[data-flow]')).toBeVisible();
});

test('workshops welcome all industries and FinOps counts accepted cases only', async ({ page }) => {
  await page.goto('workshops/');
  await expect(page.locator('main')).toContainText('any industry');
  await expect(page.locator('#foundry-claude-workshop h2')).toHaveText('Claude on Microsoft Foundry');
  await expect(page.getByRole('link', { name: 'Open the browser workshop' })).toHaveAttribute('href', 'https://dhangerkapil.github.io/foundry-operations-deep-dives/');
  await page.goto('finops/');
  const result = page.locator('#unit-inputs output');
  await page.getByLabel('Accepted cases', { exact: true }).fill('0');
  await expect(result).toContainText('at least one');
  await page.getByLabel('Accepted cases', { exact: true }).fill('1000');
  await page.getByLabel('Human review ($)').fill('500');
  await expect(result).toContainText('$2.10 per accepted case');
});

test('workshop page links its repository', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('workshops/agentic-ai-immersion/');
  expect(await page.locator('a[href*="github.com/dhangerkapil/agentic-ai-immersion"]').count()).toBeGreaterThan(0);
});

test('tabs follow the keyboard pattern', async ({ page }) => {
  await page.goto('resources/');
  const tabs = page.getByRole('tab');
  await tabs.first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.nth(1)).toBeFocused();
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel')).toHaveCount(1);
  await page.keyboard.press('End');
  await expect(tabs.last()).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Home');
  await expect(tabs.first()).toHaveAttribute('aria-selected', 'true');
});

test('Resources opens at the top: initialising the tabs never scrolls the page', async ({ page }) => {
  await page.setViewportSize({ width: 812, height: 375 });
  await page.goto('resources/');
  await expect(page.getByRole('tab').first()).toHaveAttribute('aria-selected', 'true');
  await page.waitForLoadState('load');
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
});

test('the selected tab stays fully visible in a narrow tab list', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('resources/');
  const tabs = page.getByRole('tab');
  await tabs.first().focus();
  await page.keyboard.press('End');
  await expect(tabs.last()).toBeFocused();
  const [list, tab] = await Promise.all([page.getByRole('tablist').boundingBox(), tabs.last().boundingBox()]);
  expect(tab!.x).toBeGreaterThanOrEqual(list!.x - 0.5);
  expect(tab!.x + tab!.width).toBeLessThanOrEqual(list!.x + list!.width + 0.5);
});

test('search opens an FAQ answer from another page and by deep link', async ({ page }) => {
  await page.goto('');
  await page.keyboard.press('Control+k');
  await page.getByRole('searchbox', { name: 'Search terms' }).fill('fictional');
  await page.locator('.search-results a[href*="resources/#faq-"]').first().click();
  await expect(page).toHaveURL(/resources\/#faq-/);
  const id = await page.evaluate(() => location.hash.slice(1));
  await expect(page.locator(`details[id="${id}"]`)).toHaveAttribute('open', '');
  await expect(page.locator(`details[id="${id}"] summary`)).toBeFocused();
  await page.goto('about/');
  await page.goto(`resources/#${id}`);
  await expect(page.locator(`details[id="${id}"]`)).toHaveAttribute('open', '');
  await expect(page.locator(`details[id="${id}"] summary`)).toBeFocused();
});

test('every top-level page reflows at 320 px without sideways scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const path of pages) {
    await page.goto(path);
    const width = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(width, `/${path} scrollWidth`).toBeLessThanOrEqual(320);
  }
});

// The Home journey stepper at 24 px text with WCAG 1.4.12 spacing, around its 60em four-column switch.
test('Home stepper reflows at 24 px text with text spacing', async ({ page }) => {
  await (await page.context().newCDPSession(page)).send('Page.setFontSizes', { fontSizes: { standard: 24 } });
  for (const width of [40 * 24 + 1, 60 * 24, 60 * 24 + 1]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('');
    await page.addStyleTag({ content: '* { letter-spacing: 0.12em !important; word-spacing: 0.16em !important; line-height: 1.5 !important; }' });
    expect(await page.evaluate(() => document.documentElement.scrollWidth), `Home width at ${width}px`).toBeLessThanOrEqual(width);
  }
});

test('use-case filter presets from the line-of-business link and resets', async ({ page }) => {
  await page.goto('use-cases/?segment=Insurance');
  await expect(page.getByRole('button', { name: 'Insurance' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.filter-count')).toContainText(/\d/);
  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(page.getByRole('button', { name: 'Insurance' })).toHaveAttribute('aria-pressed', 'false');
  const cards = page.locator('[data-filter-segment]');
  const total = await cards.count();
  await page.getByRole('button', { name: 'Capital Markets' }).click();
  const shown = await cards.evaluateAll((els) => els.filter((el) => (el as HTMLElement).offsetHeight > 0).length);
  await expect(page.locator('.filter-count')).toHaveText(`Showing ${shown} of ${total}`);
  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(cards.first()).toBeVisible();
});

if (process.env.CAPTURE_GUIDE) {
  for (const path of [...pages, 'workshops/agentic-ai-immersion/', 'use-cases/contract-review/', 'guides/throughput-and-429s/']) {
    for (const width of [1440, 768, 375]) {
      for (const theme of ['light', 'dark'] as const) {
        test(`preview /${path} at ${width} in ${theme}`, async ({ page }) => {
          await page.setViewportSize({ width, height: width > 600 ? 900 : 800 });
          await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
          await page.goto(path);
          // Capture only: content-visibility:auto leaves off-screen content unpainted in a full-page screenshot, so paint every
          // element that uses it (the .defer-render sections and the page-scoped card, step and body rules). The live site and the
          // Lighthouse runs keep the deferral.
          await page.evaluate(() => document.querySelectorAll('body *').forEach((el) => {
            if (getComputedStyle(el).contentVisibility === 'auto') (el as HTMLElement).style.setProperty('content-visibility', 'visible', 'important');
          }));
          await page.addStyleTag({ content: '[style*="content-visibility"] { contain-intrinsic-size: none !important; }' });
          // A full-page capture does not scroll, so load the lazy images first.
          await page.locator('main img[loading="lazy"]').evaluateAll((imgs) => imgs.forEach((img) => { (img as HTMLImageElement).loading = 'eager'; }));
          await expect.poll(() => page.locator('main img').evaluateAll((imgs) => imgs.every((img) => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0))).toBe(true);
          // complete and naturalWidth can be true before an async-decoded image is painted.
          await page.evaluate(async () => {
            await Promise.all([...document.querySelectorAll('main img')].map((img) => (img as HTMLImageElement).decode().catch(() => undefined)));
            await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
          });
          const name = (path.replace(/\/$/, '').replace(/\//g, '-') || 'home');
          await page.screenshot({ path: join(process.env.CAPTURE_DIR ?? 'artifacts', `preview-${name}-${width}-${theme}.png`), fullPage: true });
        });
      }
    }
  }
}

test('self-check scores answers, keeps them in the address and exports a plan', async ({ page }) => {
  await page.goto('production/');
  const first = page.locator('.sc-pillar').first();
  await first.locator('summary').click();
  const radios = first.locator('fieldset');
  await radios.nth(0).getByLabel('No').check();
  await radios.nth(1).getByLabel('Partly').check();
  await expect(page.locator('.sc-status')).toHaveText(/^2 of \d+ answered\.$/);
  await expect(page.locator('.sc-plan h3', { hasText: 'Your top gaps' })).toHaveCount(1);
  expect(page.url()).toMatch(/#self-check=[\w.-]+=n;[\w.-]+=p$/);
  const download = page.waitForEvent('download');
  await page.locator('[data-download]').click();
  expect((await download).suggestedFilename()).toBe('readiness-plan.md');
  await page.reload();
  await expect(page.locator('.sc-status')).toHaveText(/^2 of \d+ answered\.$/);
  await page.locator('[data-reset]').click();
  await expect(page.locator('.sc-status')).toHaveText(/^0 of \d+ answered\.$/);
});

test('production hub opens with the five readiness areas in order and ends with the ten pillars after the playbook', async ({ page }) => {
  await page.goto('production/');
  const tiles = page.locator('.destination h3 a');
  await expect(tiles).toHaveText(['Security', 'Governance, risk and compliance', 'Evaluation and quality', 'Operations and resilience', 'Model lifecycle']);
  expect(await tiles.evaluateAll((as) => as.map((a) => new URL((a as HTMLAnchorElement).href).pathname.replace(/^.*?\/(production|finops)\//, '$1/')))).toEqual(['production/security/', 'production/governance/', 'production/evaluation-quality/', 'production/observability-operations/', 'production/model-lifecycle/']);
  for (const d of await page.locator('.destination').all()) expect(await d.locator('.topic-links a').count()).toBeGreaterThanOrEqual(3);
  // The readiness order: areas, maturity path, self-check, launch checklist, the flow, the playbook and
  // reference architecture, then the remaining pillars. The contents links follow the same order.
  const order = ['first', 'path', 'self-check', 'launch', 'flow', 'more', 'pillars'];
  expect(await page.locator('main h2[id]:not(#go-deeper)').evaluateAll((hs) => hs.map((h) => h.id))).toEqual([...order, 'references']);
  expect(await page.locator('.toc a').evaluateAll((as) => as.map((a) => new URL((a as HTMLAnchorElement).href).hash.slice(1)))).toEqual([...order, 'references']);
  const grid = page.locator('section[aria-labelledby="pillars"] li.card');
  await expect(grid).toHaveCount(10);
  for (const moved of ['security-networking', 'identity-access', 'data-residency', 'governance-risk']) await expect(page.locator(`section[aria-labelledby="pillars"] a[href$="production/${moved}/"]`)).toHaveCount(0);
  await expect(page.locator('.sc-pillar')).toHaveCount(12);
  await expect(page.locator('.sc-pillar[data-pillar="security"] fieldset')).toHaveCount(13);
  await expect(page.locator('.sc-pillar[data-pillar="governance"] fieldset')).toHaveCount(5);
  await expect(page.locator('.sc-pillar[data-pillar="governance"] summary')).toContainText('Governance, risk and compliance');
});

test('Security and Governance overviews list their pages and Governance links FinOps', async ({ page }) => {
  await page.goto('production/security/');
  const sec = page.locator('nav.subnav[aria-label="Security pages"]');
  await expect(sec.locator('a[aria-current="page"]')).toHaveText('Overview');
  expect(await sec.locator('a').count()).toBe(7);
  await page.goto('production/governance/');
  const gov = page.locator('nav.subnav[aria-label="Governance pages"]');
  await expect(gov.locator('a[aria-current="page"]')).toHaveText('Overview');
  await expect(gov.locator('a[href$="production/governance/review-pack/"]')).toHaveCount(1);
  await expect(page.locator('main a[href$="/finops/"]').first()).toBeVisible();
});

test('a saved answer to a question that moved to Governance still restores and links its new page', async ({ page }) => {
  await page.goto('production/');
  await page.evaluate(() => localStorage.setItem('fsi:self-check', JSON.stringify({ 'governance-risk.cmk': 'no', 'governance-risk.provenance': 'partly' })));
  await page.reload();
  await expect(page.locator('.sc-status')).toHaveText(/^2 of \d+ answered\.$/);
  await expect(page.locator('input[name="governance-risk.cmk"][value="no"]')).toBeChecked();
  await expect(page.locator('.sc-plan h4')).toHaveText(['Governance, risk and compliance']);
  await expect(page.locator('.sc-plan li a[href$="production/security/data-protection/#check-cmk"]')).toHaveCount(1);
  await expect(page.locator('.sc-plan li a[href$="production/governance/policy-and-protection/#check-provenance"]')).toHaveCount(1);
  await expect(page.locator('.sc-plan a[href$="production/governance-risk/"]')).toHaveCount(0);
});

test('use-case filters keep every group in the address', async ({ page }) => {
  await page.goto('use-cases/');
  const groups = page.locator('.filter-bar fieldset');
  await groups.nth(0).locator('button').first().click();
  await groups.nth(1).locator('button').first().click();
  expect([...new URL(page.url()).searchParams.keys()].length).toBeGreaterThanOrEqual(2);
  await page.reload();
  await expect(groups.nth(0).locator('button').first()).toHaveAttribute('aria-pressed', 'true');
  await expect(groups.nth(1).locator('button').first()).toHaveAttribute('aria-pressed', 'true');
});
test('working sample filter keeps only use cases that reference a sample', async ({ page }) => {
  await page.goto('use-cases/');
  await page.getByRole('button', { name: 'Working sample available' }).click();
  const shown = page.locator('[data-usecase]:visible');
  expect(await shown.count()).toBeGreaterThan(0);
  for (const card of await shown.all()) await expect(card.locator('.use-samples a').first()).toHaveAttribute('href', /\/use-cases\/#sample-/);
  await expect(page.locator('#samples')).toHaveText('Samples and tools');
  expect(await page.locator('.sample[id^="sample-"]').count()).toBe(contentCount('samples') + contentCount('workshops'));
});
test('use-cases hub states sample availability from the content files and links the working-sample filter', async ({ page }) => {
  const listed = (src: string, key: string) => /\[\s*[^\]\s]/.test(new RegExp(`^${key}:(.*)$`, 'm').exec(src)?.[1] ?? '');
  const files = readdirSync(join('src', 'content', 'usecases')).map((f) => readFileSync(join('src', 'content', 'usecases', f), 'utf8'));
  const withSample = files.filter((f) => listed(f, 'samples')).length;
  const workshopOnly = files.filter((f) => !listed(f, 'samples') && listed(f, 'workshops')).length;
  const neither = files.length - withSample - workshopOnly;
  await page.goto('use-cases/');
  const note = page.locator('[data-availability]');
  await expect(note).toContainText(`${withSample} ${withSample === 1 ? 'has' : 'have'} a working sample`);
  if (workshopOnly) await expect(note).toContainText(`${workshopOnly} ${workshopOnly === 1 ? 'has' : 'have'} a hands-on workshop but no sample yet`);
  if (neither) await expect(note).toContainText(`${neither} ${neither === 1 ? 'has' : 'have'} neither yet`);
  await expect(page.locator('main')).not.toContainText(/working code you can start from/i);
  expect(await page.locator('meta[name="description"]').getAttribute('content')).not.toMatch(/each with the working samples/i);
  await note.getByRole('link', { name: 'Show only use cases with a working sample' }).click();
  await expect(page.getByRole('button', { name: 'Working sample available' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-usecase]:visible')).toHaveCount(withSample);
});
test('sample links and the regional review matrix work from a narrow keyboard layout', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('use-cases/');
  const link = page.locator('.use-samples a').first();
  const sample = page.locator(await link.evaluate((a: HTMLAnchorElement) => a.hash));
  await link.press('Enter');
  await expect(sample.locator('.sample-body > summary')).toBeFocused();
  await expect(sample.locator('[data-start-link]')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(sample.locator('[data-start-link]')).toBeHidden();
  await page.goto('production/security/networking/');
  await axe(page);
  const matrix = page.locator('.network-review');
  await matrix.locator('summary').press('Enter');
  await expect(matrix.getByRole('columnheader', { name: 'Evidence' })).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(matrix.getByRole('region')).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  await axe(page);
});

test('workshop prerequisites stay inside the screen when each disclosure is open at 320 and 375 px', async ({ page }) => {
  for (const width of [320, 375]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('use-cases/');
    const workshops = page.locator('.sample.workshop details');
    expect(await workshops.count()).toBe(contentCount('workshops'));
    for (const d of await workshops.all()) {
      await d.locator('summary').click();
      await expect(d).toHaveAttribute('open', '');
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `document width at ${width}px`).toBeLessThanOrEqual(width);
      await d.locator('summary').click();
    }
  }
});
test('intake use-case pages wrap long analyzer settings at 320 px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const id of ['claims-intake', 'underwriting-intake']) {
    await page.goto(`use-cases/${id}/`);
    await expect(page.locator('.flow-steps').first()).toContainText('estimateFieldSourceAndConfidence=true');
    await expect(page.locator('.built')).toContainText('estimateFieldSourceAndConfidence=true');
    expect(await page.evaluate(() => document.documentElement.scrollWidth), `/use-cases/${id}/ width`).toBeLessThanOrEqual(320);
  }
});
for (const id of readdirSync('src/content/samples').map((f) => f.replace(/\.md$/, ''))) {
  test(`legacy /samples/#${id} lands on its use-cases card`, async ({ page }) => {
    await page.goto(`samples/#${id}`);
    await expect(page).toHaveURL(new RegExp(`/use-cases/#sample-${id}$`));
    const card = page.locator(`#sample-${id}`);
    await expect(card.locator('.sample-body > summary')).toBeFocused();
    await expect(card.locator('[data-start-link]')).toBeVisible();
  });
}
test('/samples/ redirects to the samples section', async ({ page }) => {
  await page.goto('samples/');
  await expect(page).toHaveURL(/\/use-cases\/#samples$/);
});
const movedPillars = { 'security-networking': 'production/security/networking/', 'identity-access': 'production/security/identity/', 'data-residency': 'production/security/data-protection/', 'governance-risk': 'production/governance/' };
for (const [old, target] of Object.entries(movedPillars)) {
  test(`/production/${old}/ redirects to /${target}`, async ({ page, request }) => {
    const html = await (await request.get(`production/${old}/`)).text();
    expect(html).toContain('http-equiv="refresh"');
    expect(html).toContain('<meta name="robots" content="noindex">');
    expect(html).toMatch(new RegExp(`<link rel="canonical" href="[^"]*/${target}"`));
    await page.goto(`production/${old}/`);
    await expect(page).toHaveURL(new RegExp(`/${target}$`));
  });
}
test('a legacy pillar #pattern anchor lands on its card on the new page', async ({ page }) => {
  const pattern = 'exact-permissions-per-tool';
  await page.goto(`production/identity-access/#${pattern}`);
  await expect(page).toHaveURL(new RegExp(`/production/security/identity/#${pattern}$`));
  await expect(page.locator(`#${pattern}`)).toBeVisible();
});
test.describe('flow diagrams', () => {
  // Every diagram route (scripts/validate.mjs enforces the same inventory).
  const slugs = (dir: string) => readdirSync(join('src', 'content', dir)).map((f) => f.replace(/\.mdx?$/, ''));
  const workshopRoutes = slugs('workshops').map((id) => `workshops/${id}/`);
  const flowRoutes = ['start/', 'production/', 'production/security/', 'production/security/identity/', 'production/security/networking/',
    'production/security/data-protection/', 'production/security/guardrails/', 'production/security/tools-actions/', 'production/security/threats/',
    'production/governance/', 'production/governance/model-risk/', 'production/governance/compliance-evidence/', 'production/governance/policy-and-protection/',
    'production/governance/review-pack/', 'production/evaluation-quality/', 'production/observability-operations/', 'production/model-lifecycle/',
    'finops/', 'finops/control/', 'finops/optimize/', ...slugs('usecases').map((id) => `use-cases/${id}/`), ...workshopRoutes];
  // Each label's rendered size: computed font size times the SVG's screen scale. A hidden drawing must leave its list.
  const labelSizes = (page: Page) => page.$$eval('figure[data-flow]', (figs) => figs.map((f) => {
    const svg = f.querySelector('svg')!;
    if (!svg.getClientRects().length) return { id: f.dataset.flow!, min: Infinity, list: !!f.querySelector('.flow-steps')?.getClientRects().length };
    const scale = svg.getScreenCTM()!.a;
    return { id: f.dataset.flow!, min: Math.min(...[...svg.querySelectorAll('text')].map((t) => parseFloat(getComputedStyle(t).fontSize) * scale)), list: true };
  }));

  test('use case and workshop pages show their flow, and the use case pairs show two', async ({ page }) => {
    for (const id of ['advisor-assistant', 'agent-assisted-payments', 'benefits-benchmarking']) {
      await page.goto(`use-cases/${id}/`);
      await expect(page.locator('[data-how-it-works] figure[data-flow]')).toHaveCount(2);
    }
    for (const route of workshopRoutes) {
      await page.goto(route);
      await expect(page.locator('figure[data-flow]')).toHaveCount(1);
    }
  });

  test('at 1440 px the advisor single-agent and multi-agent diagrams sit side by side', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('use-cases/advisor-assistant/');
    const figs = page.locator('[data-how-it-works] figure[data-flow]');
    await expect(figs).toHaveCount(2);
    await expect(figs.nth(0).locator('.flow-visual')).toBeVisible();
    await expect(figs.nth(1).locator('.flow-visual')).toBeVisible();
    const [a, b] = [(await figs.nth(0).boundingBox())!, (await figs.nth(1).boundingBox())!];
    expect(Math.abs(a.y - b.y), 'both figures start on the same row').toBeLessThan(2);
    expect(b.x, 'the multi-agent figure starts right of the single-agent one').toBeGreaterThanOrEqual(a.x + a.width);
  });

  for (const width of [1152, 1440]) {
    test(`every diagram label renders at 12 px or more at ${width} px, pairs included`, async ({ page }) => {
      test.setTimeout(120_000);
      await page.setViewportSize({ width, height: 900 });
      for (const route of flowRoutes) {
        await page.goto(route);
        const sizes = await labelSizes(page);
        expect(sizes.length, `${route} has a diagram`).toBeGreaterThan(0);
        for (const s of sizes) {
          expect(s.min, `${route} ${s.id} smallest label`).toBeGreaterThanOrEqual(12);
          expect(s.list, `${route} ${s.id} list fallback`).toBe(true);
        }
      }
    });
  }

  test('no line crosses a label, and node labels stay inside their boxes', async ({ page }) => {
    test.setTimeout(120_000);
    for (const route of flowRoutes) {
      await page.goto(route);
      const problems = await page.$$eval('figure[data-flow] svg', (svgs) => svgs.flatMap((svg) => {
        const lines = [...svg.querySelectorAll('line')].map((l) => ['x1', 'y1', 'x2', 'y2'].map((a) => Number(l.getAttribute(a))));
        return [...svg.querySelectorAll<SVGTextElement>('.flow-group > text, .flow-node > text')].flatMap((t) => {
          const b = t.getBBox();
          const out: string[] = [];
          if (lines.some(([x1, y1, x2, y2]) => Array.from({ length: 41 }, (_, k) => k / 40).some((k) => {
            const x = x1 + (x2 - x1) * k, y = y1 + (y2 - y1) * k;
            return x > b.x && x < b.x + b.width && y > b.y && y < b.y + b.height;
          }))) out.push(`a line crosses "${t.textContent}"`);
          const box = t.parentElement?.classList.contains('flow-node') ? t.parentElement.querySelector('rect')!.getBBox() : undefined;
          if (box && (b.x < box.x || b.x + b.width > box.x + box.width)) out.push(`"${t.textContent}" overflows its box`);
          return out.map((o) => `${svg.closest('figure')!.getAttribute('data-flow')}: ${o}`);
        });
      }));
      expect(problems, route).toEqual([]);
    }
  });

  test('the packet travels along drawn lines and rests off every label', async ({ page }) => {
    test.setTimeout(120_000);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const route of flowRoutes) {
      await page.goto(route);
      const problems = await page.$$eval('figure[data-flow]', (figs) => figs.flatMap((f) => {
        const svg = f.querySelector('svg')!;
        const { rests, routes } = JSON.parse(f.dataset.routes!) as { rests: number[][]; routes: number[][][] };
        const lines = [...svg.querySelectorAll('line')].map((l) => ['x1', 'y1', 'x2', 'y2'].map((a) => Number(l.getAttribute(a))));
        const onLine = ([px, py]: number[]) => lines.some(([x1, y1, x2, y2]) => {
          const dx = x2 - x1, dy = y2 - y1, u = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy || 1)));
          return Math.hypot(x1 + u * dx - px, y1 + u * dy - py) < 1;
        });
        const out: string[] = [];
        // Routes alternate: a drawn line, then a hop through the box it reached (hidden under the box), then the next line.
        const boxes = [...svg.querySelectorAll('.flow-node > rect')].map((r) => (r as SVGRectElement).getBBox());
        const inBox = ([px, py]: number[]) => boxes.some((b) => px >= b.x && px <= b.x + b.width && py >= b.y && py <= b.y + b.height);
        // A line segment of a route must run the way its arrow points (x1,y1 -> x2,y2), never against it.
        const near = (l: number[], [px, py]: number[]) => {
          const [x1, y1, x2, y2] = l, dx = x2 - x1, dy = y2 - y1, u = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy || 1)));
          return Math.hypot(x1 + u * dx - px, y1 + u * dy - py) < 1;
        };
        routes.forEach((r, i) => r.slice(1).forEach((p, k) => {
          const mid = [(p[0] + r[k][0]) / 2, (p[1] + r[k][1]) / 2];
          if (k % 2 ? !inBox(mid) : !onLine(mid)) out.push(`step ${i + 2} route leaves the lines`);
          if (k % 2 === 0 && !lines.some((l) => near(l, r[k]) && near(l, p) && (p[0] - r[k][0]) * (l[2] - l[0]) + (p[1] - r[k][1]) * (l[3] - l[1]) > 0))
            out.push(`step ${i + 2} route runs against an arrow at (${r[k].join(',')})`);
        }));
        rests.forEach(([x, y], i) => {
          if (!onLine([x, y])) out.push(`step ${i + 1} rests off a line`);
          for (const t of svg.querySelectorAll('text')) {
            const b = t.getBBox();
            if (x + 7 > b.x && x - 7 < b.x + b.width && y + 7 > b.y && y - 7 < b.y + b.height) out.push(`step ${i + 1} rest covers "${t.textContent}"`);
          }
        });
        return out.map((o) => `${f.dataset.flow}: ${o}`);
      }));
      expect(problems, route).toEqual([]);
    }
  });

  test('FinOps control packet restarts at Team A instead of running back through the gateway, then moves with the arrows', async ({ page }) => {
    await page.goto('finops/control/');
    const fig = page.locator('[data-flow="finops-gateway-limits"]');
    await fig.scrollIntoViewIfNeeded();
    await expect(fig).toHaveAttribute('data-current', /\d/);
    await fig.locator('[data-flow-action="replay"]').click();
    const sample = async () => {
      const samples: number[][] = [];
      for (let i = 0; i < 10; i++) {
        samples.push(await fig.locator('.flow-packet').evaluate((c) => [Number(c.getAttribute('cx')), Number(c.getAttribute('cy'))]));
        await page.waitForTimeout(90);
      }
      return samples;
    };
    const geometry = () => fig.evaluate((f) => {
      const box = (id: string) => { const b = (f.querySelector(`.flow-node[data-node="${id}"] rect`) as SVGRectElement).getBBox(); return { x: b.x, y: b.y, w: b.width, h: b.height }; };
      return { teamA: box('teamA'), gateway: box('gateway'), controls: box('controls') };
    });
    // Step 3 (Team A): Team A only sends arrows out, so the packet restarts on its outgoing arrow and stays between
    // Team A and the gateway. It never moves back up from Token metrics or leftward from the gateway.
    await fig.locator('[data-flow-action="next"]').click();
    await fig.locator('[data-flow-action="next"]').click();
    await expect(fig).toHaveAttribute('data-current', '3');
    const g = await geometry();
    const step3 = await sample();
    for (const [x, y] of step3) {
      expect(x, 'step 3 rests between Team A and the gateway').toBeGreaterThanOrEqual(g.teamA.x + g.teamA.w - 1);
      expect(x).toBeLessThanOrEqual(g.gateway.x + 1);
      expect(y).toBeGreaterThanOrEqual(g.teamA.y);
      expect(y).toBeLessThanOrEqual(g.teamA.y + g.teamA.h);
    }
    for (const [i, p] of step3.slice(1).entries()) expect(p[0], 'no leftward travel against the Team A arrow').toBeGreaterThanOrEqual(step3[i][0] - 0.01);
    // Step 4 (Foundry cost controls): forward along Team A -> gateway -> cost controls, so x only grows.
    await fig.locator('[data-flow-action="next"]').click();
    await expect(fig).toHaveAttribute('data-current', '4');
    const step4 = await sample();
    expect(new Set(step4.map((p) => p.join())).size, 'the packet moved').toBeGreaterThan(1);
    for (const [i, p] of step4.slice(1).entries()) expect(p[0], 'step 4 travels with the arrows').toBeGreaterThanOrEqual(step4[i][0] - 0.01);
    expect(step4[step4.length - 1][0]).toBeGreaterThan(g.gateway.x + g.gateway.w);
    expect(step4[step4.length - 1][0]).toBeLessThan(g.controls.x);
  });

  test('Replay, Previous and Next drive the steps; reduced motion keeps the packet still', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('production/security/networking/');
    const fig = page.locator('[data-flow="networking-private-path"]');
    const total = await fig.locator('.flow-steps > li').count();
    await expect(fig).not.toHaveAttribute('data-current', /./);
    await fig.locator('[data-flow-action="replay"]').click();
    await expect(fig).toHaveAttribute('data-current', '1');
    await fig.locator('[data-flow-action="next"]').click();
    await expect(fig).toHaveAttribute('data-current', '2');
    await expect(fig.locator('.flow-steps > li').nth(1)).toHaveAttribute('data-active', '');
    await expect(fig).not.toHaveAttribute('data-travelling', '');
    await fig.locator('[data-flow-action="prev"]').click();
    await fig.locator('[data-flow-action="prev"]').click();
    await expect(fig).toHaveAttribute('data-current', String(total));
    await expect(fig.locator('.flow-packet')).toHaveCSS('opacity', '0');
  });

  test('on a 375 px phone every diagram gives way to its numbered list', async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width: 375, height: 812 });
    for (const route of flowRoutes) {
      await page.goto(route);
      for (const fig of await page.locator('figure[data-flow]').all()) {
        await expect(fig.locator('.flow-visual')).toBeHidden();
        await expect(fig.locator('.flow-steps > li').first()).toBeVisible();
      }
      // Nothing on the page (a long file-path citation, say) widens the document past the phone.
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `${route} document width`).toBeLessThanOrEqual(375);
    }
  });

  test('each workshop diagram plays by itself when scrolled into view on an 844 x 390 landscape phone', async ({ page }) => {
    await page.setViewportSize({ width: 844, height: 390 });
    for (const route of workshopRoutes) {
      await page.goto(route);
      const fig = page.locator('figure[data-flow]');
      await expect(fig.locator('.flow-visual')).toBeVisible();
      await expect(fig).not.toHaveAttribute('data-current', /./);
      await fig.locator('.flow-visual').scrollIntoViewIfNeeded();
      await expect(fig, route).toHaveAttribute('data-current', /\d/, { timeout: 5000 });
    }
  });
});
test('release checks are scoped to a named candidate', async ({ page }) => {
  await page.goto('production/practices/');
  const candidate = page.getByLabel('Release candidate (name and version)');
  const pass = page.locator('input[name^="check-"][value="Pass"]');
  const notRun = page.locator('input[name^="check-"][value="Not run"]:checked');
  await expect(pass.first()).toBeDisabled();
  await candidate.fill('assistant 1.0');
  for (let i = 0; i < 5; i++) await pass.nth(i).check();
  await page.locator('#note-in-scope').fill('Trace 42 in the test run');
  await expect(page.locator('.release-summary')).toContainText('5 of 5 checks pass');
  await page.reload();
  // Reopening the page never restores a candidate the reader didn't name.
  await expect(candidate).toHaveValue('');
  await expect(notRun).toHaveCount(5);
  await expect(pass.first()).toBeDisabled();
  await candidate.fill('assistant 1.1');
  await expect(notRun).toHaveCount(5);
  await expect(page.locator('#note-in-scope')).toHaveValue('');
  await expect(page.locator('.release-summary')).toContainText('0 of 5 checks pass');
  await candidate.fill('assistant 1.0');
  await expect(pass.first()).toBeChecked();
  await expect(page.locator('#note-in-scope')).toHaveValue('Trace 42 in the test run');
  await page.locator('[data-new-candidate]').click();
  await expect(candidate).toHaveValue('');
  await expect(notRun).toHaveCount(5);
});

test.describe('production', () => {
  test('self-check restore never rewrites the address, and a shared link lands on the results', async ({ page }) => {
    await page.goto('production/');
    const first = page.locator('.sc-pillar').first();
    await first.locator('summary').click();
    await expect(page.locator('[data-download]')).toBeDisabled();
    await first.locator('fieldset').nth(0).getByLabel('No').check();
    await expect(page.locator('[data-download]')).toBeEnabled();
    const shared = page.url();
    expect(shared).toMatch(/#self-check=[\w.-]+=n$/);
    // Saved answers restore from storage without touching unrelated or empty addresses.
    await page.goto('production/#launch');
    await expect(page.locator('.sc-status')).toHaveText(/^1 of \d+ answered\.$/);
    expect(new URL(page.url()).hash).toBe('#launch');
    await page.goto('production/');
    await expect(page.locator('.sc-status')).toHaveText(/^1 of \d+ answered\.$/);
    expect(new URL(page.url()).hash).toBe('');
    // An incoming shared link restores its answers and scrolls to the results.
    await page.evaluate(() => localStorage.clear());
    await page.goto('about/');
    await page.goto(shared);
    await expect(page.locator('.sc-status')).toHaveText(/^1 of \d+ answered\.$/);
    await expect(page.locator('.sc-result')).toBeInViewport();
  });

  test('a shared link opened in the same tab replaces the loaded answers and scrolls to the results', async ({ page }) => {
    await page.goto('production/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    const sec = page.locator('.sc-pillar[data-pillar="security"]');
    const gateway = (v: string) => sec.locator(`input[name="security-networking.gateway"][value="${v}"]`);
    await sec.locator('summary').click();
    await gateway('no').check();
    await page.goto('production/#launch');
    await expect(page.locator('.sc-plan h4', { hasText: /^Security$/ })).toHaveCount(1);
    await page.evaluate(() => { location.hash = '#self-check=security-networking.gateway=y'; });
    await expect(gateway('yes')).toBeChecked();
    await expect(page.locator('.sc-plan h4')).toHaveCount(0);
    await expect(page.locator('.sc-result')).toBeInViewport();
  });

  test('a pillar with one Partly answer is a gap and is not also listed as not yet answered', async ({ page }) => {
    await page.goto('production/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    const sec = page.locator('.sc-pillar[data-pillar="security"]');
    await sec.locator('summary').click();
    await sec.locator('fieldset').first().getByLabel('Partly').check();
    const title = (await page.locator('.sc-plan h4').first().textContent())!.trim();
    await expect(page.locator('.sc-plan h4')).toHaveCount(1);
    await expect(page.locator('.sc-plan li a[href$="production/security-networking/"]')).toHaveCount(0);
    const download = page.waitForEvent('download');
    await page.locator('[data-download]').click();
    const md = readFileSync((await (await download).path())!, 'utf8');
    expect(md).toContain(`### ${title}`);
    const notYet = md.split('## Not yet answered')[1] ?? '';
    expect(notYet).not.toContain(`- ${title}:`);
  });

  test('confirmed gaps outrank incomplete pillars and the plan lists workshops', async ({ page }) => {
    await page.goto('production/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    const pillars = page.locator('.sc-pillar');
    for (let i = 0; i < 2; i++) { await pillars.nth(i).locator('summary').click(); await pillars.nth(i).locator('fieldset').first().getByLabel('Yes').check(); }
    const capacity = page.locator('.sc-pillar[data-pillar="capacity-throughput"]');
    await capacity.locator('summary').click();
    const sets = capacity.locator('fieldset');
    const n = await sets.count();
    await sets.nth(0).getByLabel('No').check();
    for (let i = 1; i < n; i++) await sets.nth(i).getByLabel('Yes').check();
    const gaps = page.locator('.sc-plan h4');
    await expect(gaps).toHaveCount(1);
    await expect(gaps.first()).toHaveText(/Capacity/);
    await expect(page.locator('.sc-plan')).toContainText('Workshop:');
    await expect(page.locator('.sc-plan h3', { hasText: 'Not yet answered' })).toHaveCount(1);
    const download = page.waitForEvent('download');
    await page.locator('[data-download]').click();
    const md = readFileSync((await (await download).path())!, 'utf8');
    expect(md).toMatch(/## Your top gaps[\s\S]*### Capacity[\s\S]*Workshop: /);
    expect(md).toContain('## Not yet answered');
  });

  test('print keeps the scores and fixes and hides the other sections', async ({ page }) => {
    await page.goto('production/');
    const first = page.locator('.sc-pillar').first();
    await first.locator('summary').click();
    await first.locator('fieldset').nth(0).getByLabel('No').check();
    await page.emulateMedia({ media: 'print' });
    for (const id of ['path', 'pillars', 'launch', 'more']) await expect(page.locator(`section[aria-labelledby="${id}"]`)).toBeHidden();
    await expect(page.locator('.sc-plan h3', { hasText: 'Scores by pillar' })).toBeVisible();
    await expect(page.locator('.sc-plan h3', { hasText: 'Your top gaps' })).toBeVisible();
    await expect(page.locator('.sc-result .radar')).toBeVisible();
  });

  test('evidence gates are a table that stacks on phones', async ({ page }) => {
    await page.goto('production/practices/');
    await expect(page.locator('table.gates tbody tr')).toHaveCount(7);
    await expect(page.locator('table.gates thead')).toContainText('Stop when');
    await page.setViewportSize({ width: 375, height: 800 });
    const width = await page.locator('table.gates').evaluate((t) => t.scrollWidth - t.clientWidth);
    expect(width).toBeLessThanOrEqual(1);
  });

  for (const width of [1440, 1024]) {
    test(`architecture diagram text is readable and does not overlap at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('production/architecture/');
      await expect(page.locator('.arch-svg')).toBeVisible();
      const texts = await page.locator('.arch-svg text').evaluateAll((els) => els.map((e) => {
        const r = e.getBoundingClientRect();
        return { t: e.textContent, x: r.left, y: r.top, r: r.right, b: r.bottom, size: parseFloat(getComputedStyle(e).fontSize) * ((e as SVGTextElement).ownerSVGElement!.getBoundingClientRect().width / 1200) };
      }));
      for (const a of texts) expect(a.size, `${a.t} font size`).toBeGreaterThanOrEqual(11);
      for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
        const a = texts[i], b = texts[j];
        const overlap = a.x < b.r && b.x < a.r && a.y < b.b && b.y < a.b;
        expect(overlap, `"${a.t}" overlaps "${b.t}"`).toBe(false);
      }
    });
  }

  test('architecture diagram switches to the linked list below 900px and covers the delivery lane', async ({ page }) => {
    await page.setViewportSize({ width: 899, height: 900 });
    await page.goto('production/architecture/');
    await expect(page.locator('.arch-svg')).toBeHidden();
    for (const id of ['content-safety', 'evaluation-gates', 'ci-cd', 'environments']) {
      await expect(page.locator(`.arch-list a[href="#${id}"]`).first()).toBeVisible();
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }
  });
});

test.describe('content', () => {
  test('advisor use case shows both ways to build it with both repository links', async ({ page }) => {
    await page.goto('use-cases/advisor-assistant/');
    const body = page.locator('[data-usecase-body]');
    await expect(body.getByRole('heading', { name: 'Two ways to build it' })).toBeVisible();
    await expect(body.locator('a[href="https://github.com/dhangerkapil/investment-advisor-agent-microsoft-iq"]')).toBeVisible();
    await expect(body.locator('a[href="https://github.com/dhangerkapil/microsoft-iq-durable-harness-foundry"]')).toBeVisible();
    const single = body.locator('p', { hasText: 'Choose the single agent' });
    await expect(single).toContainText('an approval before drafting is the control you need');
    const multi = body.locator('p', { hasText: 'Choose the multi-agent sample' });
    await expect(multi).toContainText('a separate reviewer and a number check in code before a brief is cleared');
    await expect(page.locator('[data-seen] strong')).toHaveText('Common in FSI');
  });

  test('home blockers follow the ranked top themes and link a pillar and a guide', async ({ page }) => {
    await page.goto('');
    const order = ['poc-to-production', 'governance-risk', 'cost-billing', 'capacity-throughput', 'evaluation-quality', 'security-networking'];
    const cards = page.locator('[data-blockers] [data-blocker]');
    await expect(cards).toHaveCount(order.length);
    expect(await cards.evaluateAll((els) => els.map((e) => e.getAttribute('data-blocker')))).toEqual(order);
    for (const [i, id] of order.entries()) {
      const home = movedPillars[id as keyof typeof movedPillars] ?? `production/${id}/`;
      await expect(cards.nth(i).locator(`a[href$="${home}"]`)).toHaveCount(1);
      await expect(cards.nth(i).locator('a[href*="/guides/"]')).toHaveCount(1);
    }
  });

  test('workshop pages show their own readiness check and stable track anchors', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    const setup = page.locator('[data-get-started]');
    const checkCommand = async (command: string) => {
      await expect(setup.locator('code').and(setup.getByText(command, { exact: true }))).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth), command).toBeLessThanOrEqual(320);
    };
    await page.goto('workshops/agentic-ai-immersion/');
    await checkCommand('pwsh -File scripts/Test-WorkshopReadiness.ps1 -Modules');
    await expect(page.locator('[data-get-started]')).toContainText('T0-01');
    await expect(page.locator('[data-get-started]')).toContainText('T1-01');
    await expect(page.locator('[data-access-note]')).toBeVisible();
    for (const n of [0, 1, 2, 3, 4, 5, 6, 7, 8]) await expect(page.locator(`#track-t${n}`)).toHaveCount(1);
    await expect(page.locator('#track-t3')).toContainText('T3 · Orchestrate and connect');
    await page.goto('workshops/foundry-claude-workshop/');
    await checkCommand('uv sync --locked --python 3.13 --all-extras');
    await checkCommand('az login');
    await checkCommand('python -m fsi_workshop.cli preflight');
    const prerequisites = page.getByRole('region', { name: 'Prerequisites checklist' });
    await expect(prerequisites).not.toContainText(/two Claude 5\.5 deployments/i);
    const roles = prerequisites.getByRole('listitem').filter({ hasText: 'config/models.yaml' });
    await expect(roles).toBeVisible();
    await expect(roles).toContainText(/each Claude role.*live deployment.*opus to Opus 5\.5.*sonnet to Sonnet 5\.5.*small to Haiku 5\.5/s);
    const cost = prerequisites.getByRole('definition').filter({ hasText: 'Azure usage charges' });
    await expect(cost).toBeVisible();
    await expect(cost).toContainText(/Phase 5.*34 to 36.*prompt agents.*toolboxes.*hosted agents/s);
    await expect(cost).toContainText(/Phase 7 toolboxes.*Phase 8 Search objects/);
    const intro = page.getByRole('region', { name: 'About this workshop' });
    await expect.soft(intro).not.toContainText(/run preflight first/i);
    await expect.soft(intro).toContainText(/set up the environment.*configure both files.*sign in.*preflight.*green.*notebook 01/is);
    await expect(setup.locator('li')).toContainText([
      /uv sync --locked --python 3\.13 --all-extras.*activate \.venv/is,
      /\.env\.example to \.env.*config\/models\.example\.yaml to config\/models\.yaml.*edit both.*az login/is,
      /billable.*python -m fsi_workshop\.cli preflight.*--class-size/is,
      /green.*notebook 01/i,
    ]);
    await expect(setup.locator('code')).toHaveText([
      'uv sync --locked --python 3.13 --all-extras', 'az login', 'python -m fsi_workshop.cli preflight', '--class-size',
    ]);
  });

  test('Claude workshop costs cite the billing rules wherever they appear', async ({ page }) => {
    const sources = {
      S38: 'https://learn.microsoft.com/en-us/azure/search/search-sku-manage-costs',
      S34: 'https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/manage-hosted-agent-costs',
    };
    for (const route of ['workshops/', 'workshops/foundry-claude-workshop/', 'use-cases/', 'use-cases/claude-in-foundry/', 'use-cases/hands-on-enablement/']) {
      await page.goto(route);
      const scope = page.locator('article#foundry-claude-workshop > p, section[aria-labelledby="prereq"], details')
        .filter({ hasText: 'In Phase 5, notebooks 34 to 36' });
      if (route.startsWith('use-cases/')) await scope.locator('summary').click();
      const cost = route === 'workshops/' ? scope : scope.locator('dd').filter({ hasText: 'In Phase 5' });
      await expect(cost).toBeVisible();
      await expect(cost).toContainText(/provisioned Azure AI Search.*hourly per Search Unit/s);
      await expect(cost).toContainText(/allocated CPU and memory.*sandbox runs.*idle time until it suspends or stops/s);
      await expect(page.locator('main')).not.toContainText(/Phase 9 and later|compute charges during active sessions/i);
      const onIndex = route === 'workshops/';
      const eligibility = onIndex
        ? page.locator('#foundry-claude-workshop p').filter({ hasText: 'Prepare for the lab' })
        : scope.locator('dt:text-is("Subscription") + dd');
      await expect(eligibility).toBeVisible();
      await expect(eligibility).toContainText(/Before provisioning, check Microsoft['’]s Claude requirements.*for purchase.*billing account['’]s country or region/i);
      await expect(eligibility).toContainText('active pay-as-you-go billing method');
      await expect(eligibility).toContainText('Use Lab 00 as your workshop checklist');
      await expect(eligibility).not.toContainText(/lists every eligibility rule/i);
      await expect((onIndex ? eligibility : scope).locator('a[href="#ref-N5"]')).toBeVisible();
      await expect(page.locator('.ref-list #ref-N5 > a')).toHaveAttribute('href',
        'https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-claude');
      if (!onIndex) {
        await expect(scope).toContainText('purges the deleted workshop account');
        await expect(scope).not.toContainText('so its quota is released');
      }
      for (const [id, url] of Object.entries(sources)) {
        await expect(scope.locator(`a[href="#ref-${id}"]`)).toBeVisible();
        await expect(page.locator(`.ref-list #ref-${id} > a`)).toHaveAttribute('href', url);
      }
    }
  });
});

test.describe('start and resources', () => {
  test('Resources has six role tabs, each with Learn sources, and the keyboard reaches all of them', async ({ page }) => {
    await page.goto('resources/');
    const names = ['Architects', 'Developers', 'Data scientists', 'Risk and compliance', 'FinOps', 'Leaders'];
    const tabs = page.getByRole('tab');
    await expect(tabs).toHaveText(names);
    await tabs.first().focus();
    for (let i = 0; i < names.length; i++) {
      await expect(tabs.nth(i)).toBeFocused();
      await expect(tabs.nth(i)).toHaveAttribute('aria-selected', 'true');
      const panel = page.getByRole('tabpanel');
      await expect(panel).toHaveCount(1);
      expect(await panel.locator('.learn-list a[href^="https://learn.microsoft.com/"]').count(), names[i]).toBeGreaterThan(0);
      if (i < names.length - 1) await page.keyboard.press('ArrowRight');
    }
    await page.keyboard.press('ArrowRight');
    await expect(tabs.first()).toHaveAttribute('aria-selected', 'true');
  });

  test('Resources cites the current credential and the AI-102 retirement without recommending AI-102', async ({ page }) => {
    await page.goto('resources/');
    const section = page.locator('#certifications + p');
    await expect(section).toContainText('AI-103');
    await expect(section).toContainText('30 June 2026');
    await expect(page.locator('a[href="https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-apps-and-agents-developer-associate/"]')).toHaveCount(1);
    await expect(page.locator('a[href="https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams"]')).toHaveCount(1);
    expect(await page.locator('meta[name="description"]').getAttribute('content')).toContain('data scientists');
  });

  const pick = async (page: Page, role: string, goal: string, format: string) => {
    await page.locator(`#chooser-form input[name="role"][value="${role}"]`).check();
    await page.locator(`#chooser-form input[name="goal"][value="${goal}"]`).check();
    await page.locator(`#chooser-form input[name="format"][value="${format}"]`).check();
    const card = page.locator('#chooser-result .pick');
    await expect(card).toBeVisible();
    return { first: (await card.getAttribute('data-first'))!, text: (await card.textContent())! };
  };

  test('the chooser keeps answers in the fragment, never the query, and restores them', async ({ page }) => {
    await page.goto('start/');
    const { first } = await pick(page, 'developer', 'evaluate', 'session');
    const address = new URL(page.url());
    expect(address.search).toBe('');
    expect(address.hash).toBe('#role=developer&goal=evaluate&format=session');
    expect(first).toContain('#track-');
    await page.goto(`start/${address.hash}`);
    await expect(page.locator('#chooser-form input[name="goal"][value="evaluate"]')).toBeChecked();
    await expect(page.locator('#chooser-result .pick')).toHaveAttribute('data-first', first);
    // An older query link still works once and moves to the fragment.
    await page.goto('start/?role=finops&goal=cost&format=session');
    await expect(page.locator('#chooser-form input[name="role"][value="finops"]')).toBeChecked();
    await expect.poll(() => new URL(page.url()).search).toBe('');
    expect(new URL(page.url()).hash).toBe('#role=finops&goal=cost&format=session');
    await expect(page.getByText('this page does not store or transmit your answers')).toBeVisible();
  });

  test('a partial shared link in the same tab matches a fresh load, lands on the result, and the chooser jump keeps the answers', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto('start/#role=finops&goal=cost&format=session');
    await expect(page.locator('#chooser-result .pick')).toBeInViewport();
    await page.evaluate(() => { location.hash = 'goal=cost'; });
    await expect(page.locator('#chooser-form input[name="role"]:checked')).toHaveCount(0);
    await expect(page.locator('#chooser-form input[name="format"]:checked')).toHaveCount(0);
    const sameTab = await page.locator('#chooser-result .pick').getAttribute('data-first');
    await page.goto('about:blank');
    await page.goto('start/#goal=cost');
    await expect(page.locator('#chooser-result .pick')).toHaveAttribute('data-first', sameTab!);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.getByRole('link', { name: 'Which workshop fits?' }).first().click();
    await expect(page.locator('#chooser')).toBeInViewport();
    expect(new URL(page.url()).hash).toBe('#goal=cost');
  });

  test('the chooser varies its first pick by role, goal and format, and a full workshop differs from a programme', async ({ page }) => {
    test.setTimeout(300_000);
    await page.goto('start/');
    const firsts = new Set<string>();
    for (const role of ['architect', 'developer', 'lead', 'risk', 'finops']) {
      for (const goal of ['first-agent', 'knowledge', 'evaluate', 'cost', 'production']) {
        const plans: Record<string, string> = {};
        for (const format of ['session', 'workshop', 'programme']) {
          const { first, text } = await pick(page, role, goal, format);
          firsts.add(first);
          plans[format] = text;
        }
        expect(plans.workshop, `${role} ${goal}`).not.toBe(plans.programme);
      }
    }
    expect(firsts.size).toBeGreaterThanOrEqual(3);
    // Every first pick lands on a real anchor or sample card.
    for (const href of firsts) {
      const target = new URL(href, page.url());
      const res = await page.request.get(`${target.origin}${target.pathname}`);
      expect(res.status(), href).toBeLessThan(400);
      await page.goto(target.href);
      if (!target.hash) continue;
      await expect(page.locator(`[id="${decodeURIComponent(target.hash.slice(1))}"]`), href).toHaveCount(1);
    }
  });

  test('the building blocks link each hands-on track to its row on the workshop page', async ({ page }) => {
    await page.goto('start/');
    const links = page.locator('.taught a');
    const hrefs = new Set(await links.evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute('href')!)));
    expect(hrefs.size).toBeGreaterThanOrEqual(6);
    await page.goto('workshops/agentic-ai-immersion/');
    for (const href of hrefs) {
      expect(href).toMatch(/\/workshops\/agentic-ai-immersion\/#track-t\d$/);
      await expect(page.locator(`#${href.split('#')[1]}`)).toHaveCount(1);
    }
  });

  test('the start steps run in two lanes with the order note, and long-lead decisions name a start, a milestone and an owner', async ({ page }) => {
    await page.goto('start/');
    await expect(page.locator('.order-note')).toHaveText('This is a typical order, not a schedule. Your environment, approval process and business processes can change the order and how long each step takes.');
    await expect(page.locator('.order-note')).toBeVisible();
    const steps = page.locator('ol.steps > li.step');
    await expect(steps).toHaveCount(5);
    for (let i = 0; i < 5; i++) {
      await expect(steps.nth(i).locator('[data-lane="builders"] li').first()).toBeVisible();
      await expect(steps.nth(i).locator('[data-lane="platform"] li').first()).toBeVisible();
    }
    await expect(steps.nth(2)).toContainText('network injection is configured when the Foundry account is created');
    await expect(steps.nth(2)).toContainText('public network access set to Disabled');
    await expect(steps.nth(4)).toContainText('A private endpoint alone does not turn off the public path');
    await expect(page.locator('#steps').locator('..')).toContainText('a private endpoint is the networking decision');
    await expect(page.locator('[data-flow="start-flow"]')).toHaveCount(1);
    const decisions = page.locator('.decision');
    expect(await decisions.count()).toBeGreaterThanOrEqual(6);
    for (const field of ['start', 'by', 'owner']) {
      const values = await decisions.locator(`dd[data-field="${field}"]`).allTextContents();
      expect(values.length, field).toBe(await decisions.count());
      for (const v of values) expect(v.trim(), field).not.toBe('');
    }
    for (const v of await decisions.locator('dd[data-field="start"]').allTextContents()) expect(v).toMatch(/^Step [1-5]\b/);
    await expect(page.locator('.decision', { hasText: 'Identity' }).locator('dd[data-field="by"]')).toHaveText('The first sandbox agent');
    await expect(page.locator('.decision', { hasText: 'Networking' }).locator('dd[data-field="by"]')).toHaveText('Before the pilot resource is created');
    await expect(page.locator('body')).not.toContainText(/C-[A-Z]-\d/);
  });

  test('/start/ never shows a duration in its text, payloads or descriptions, for every chooser answer', async ({ page }) => {
    test.setTimeout(300_000);
    const banned = /\b(?:days?|weeks?|hours?|minutes?)\b/i;
    for (const bad of ['Day 1', '1 day', '10-day plan', '30 days', 'day 30', 'About a day', 'Two days or more', 'one-day cut', 'the optional third day', 'Optional day', 'day one', 'half-day', 'A few hours', 'two-hour executive briefing', '90 minutes']) expect(bad, bad).toMatch(banned);
    expect('Steps 1 to 5').not.toMatch(banned);
    const res = await page.request.get('start/');
    const html = await res.text();
    for (const m of html.matchAll(/\sdata-[\w-]+="([^"]*)"/g)) expect(m[1], m[0]).not.toMatch(banned);
    for (const m of html.matchAll(/<script[^>]*type="application\/(?:ld\+)?json"[^>]*>([\s\S]*?)<\/script>/g)) expect(m[1]).not.toMatch(banned);
    await page.goto('start/');
    for (const sel of ['meta[name="description"]', 'meta[property="og:description"]']) {
      const content = await page.locator(sel).getAttribute('content');
      expect(content, sel).toBeTruthy();
      expect(content!, sel).not.toMatch(banned);
    }
    expect(await page.locator('body').innerText()).not.toMatch(banned);
    const values = async (name: string) => page.locator(`#chooser-form input[name="${name}"]`).evaluateAll((els) => els.map((e) => (e as HTMLInputElement).value));
    const [roles, goals, formats] = [await values('role'), await values('goal'), await values('format')];
    expect(formats).toEqual(['session', 'workshop', 'programme']);
    for (const role of roles) for (const goal of goals) for (const format of formats) {
      const { text } = await pick(page, role, goal, format);
      expect(text, `${role} ${goal} ${format}`).not.toMatch(banned);
      expect(await page.locator('#chooser').innerText(), `${role} ${goal} ${format}`).not.toMatch(banned);
    }
  });

  test('repository images render with alt text and credit on home and use cases', async ({ page }) => {
    test.slow();
    for (const path of ['', 'use-cases/']) {
      await page.goto(path);
      const figures = page.locator('.repo-figure');
      expect(await figures.count(), `/${path}`).toBeGreaterThanOrEqual(3);
      const meter = figures.locator('img[src$="/request-level-metering-flow.webp"]');
      // Every sample except benefits-intelligence-agents, whose repository has no image, carries a figure.
      if (path === 'use-cases/') {
        expect(await figures.count()).toBe((await page.locator('[data-sample]').count()) - 1);
        for (const summary of await page.locator('.sample-body > summary').all()) await summary.click();
        const scope = page.locator('#sample-foundry-usage-metering [data-start-details]');
        await expect(scope).toContainText(/observed.*direct Azure OpenAI.*Model Router.*different log ID/);
        await expect(scope).toContainText(/401.*404.*unmatched errors/);
        await axe(page);
      }
      await expect(meter).toHaveAccessibleName(/direct Azure OpenAI.*apim-request-id.*CorrelationId.*Model Router.*response token counts.*unmatched errors.*Protected tables/);
      for (const f of await figures.all()) {
        const img = f.locator('img');
        expect(((await img.getAttribute('alt')) ?? '').length).toBeGreaterThan(20);
        expect(await img.getAttribute('src')).toMatch(/^\/ai-for-fsi\/repos\//);
        await expect(f.locator('figcaption')).toContainText('repository');
        expect(await f.locator('figcaption a').getAttribute('href')).toBe(await img.getAttribute('src'));
        await img.scrollIntoViewIfNeeded();
        await expect.poll(() => img.evaluate((i) => (i as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      }
    }
    const srcs = await page.goto('').then(() => page.locator('.feature .repo-figure img').evaluateAll((is) => is.map((i) => i.getAttribute('src'))));
    expect(new Set(srcs).size).toBe(srcs.length);
  });

  test('a Home card caption link is not covered by the card link and opens the image', async ({ page }) => {
    for (const width of [375, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('');
      const link = page.locator('.card .repo-figure figcaption a').first();
      await link.scrollIntoViewIfNeeded();
      // Home sections use content-visibility: auto, so let the browser render the scrolled-to section before hit testing.
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      const hit = await link.evaluate((a) => {
        // The link can wrap at 375px, so test the centre of each line box rather than the bounding box.
        return [...a.getClientRects()].filter((r) => r.width > 2).every((r) => {
          const el = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
          return !!el && a.contains(el);
        });
      });
      expect(hit, `${width}px`).toBe(true);
      const href = await link.getAttribute('href');
      await link.click();
      await page.waitForURL((u) => u.pathname === href);
    }
  });
});

test.describe('review pack', () => {
  for (const width of [375, 1440]) {
    test(`Tab keeps each review item visible at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: width === 375 ? 812 : 900 });
      await page.goto('production/governance/review-pack/');
      await page.getByRole('link', { name: 'Jump to progress and export' }).click();
      await expect(page.locator('[data-export]')).toBeInViewport();
      await page.getByRole('link', { name: 'Back to the pack' }).click();
      await expect(page.locator('#pack')).toBeInViewport();
      const items = page.locator('.pack-item');
      expect(await items.count()).toBeGreaterThan(0);
      for (const item of await items.all()) {
        const radio = item.locator('input:checked');
        await tabTo(page, radio, 30);
        // A sticky overlay can cover a focused control that is still inside the viewport.
        expect(await radio.evaluate((el) => {
          const r = el.getBoundingClientRect();
          return el.matches(':focus-visible') && document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === el;
        })).toBe(true);
      }
    });
  }

  test('works from the keyboard, keeps status in this browser and filters by asker', async ({ page }) => {
    await page.goto('production/governance/review-pack/');
    const status = page.locator('.pack-status');
    await expect(status).toHaveText(/^0 of \d+ ready, 0 drafted\.$/);
    const radios = page.locator('.pack-item').first().locator('input[type="radio"]');
    await tabTo(page, radios.first(), 400);
    await page.keyboard.press('ArrowRight');
    await expect(radios.nth(1)).toBeChecked();
    await page.keyboard.press('ArrowRight');
    await expect(radios.nth(2)).toBeChecked();
    await expect(status).toHaveText(/^1 of \d+ ready, 0 drafted\.$/);
    await page.reload();
    await expect(page.locator('.pack-item').first().locator('input[value="Ready"]')).toBeChecked();
    const privacy = page.getByRole('radio', { name: 'Privacy' });
    await tabTo(page, page.getByRole('radio', { name: 'All reviewers' }), 400);
    await privacy.focus();
    await page.keyboard.press('Space');
    await expect(page.locator('.pack-group[data-asker="privacy"]')).toBeVisible();
    await expect(page.locator('.pack-group[data-asker="security"]')).toBeHidden();
    await page.locator('[data-reset]').click();
    await expect(status).toHaveText(/^0 of \d+ ready, 0 drafted\.$/);
    expect(await page.evaluate(() => localStorage.getItem('fsi:review-pack:v1'))).toBeNull();
  });

  test('exports a cover sheet with every link and sends nothing over the network', async ({ page }) => {
    await page.goto('production/governance/review-pack/');
    await page.waitForLoadState('networkidle');
    const requests: string[] = [];
    page.on('request', (r) => { if (!r.url().startsWith('blob:') && !r.url().startsWith('data:')) requests.push(r.url()); });
    await page.getByLabel('Name', { exact: true }).fill('Claims assistant');
    await page.locator('.pack-item').first().getByLabel('Drafted').check();
    const download = page.waitForEvent('download');
    await page.locator('[data-export]').click();
    const file = await download;
    expect(file.suggestedFilename()).toBe('review-pack.md');
    const md = readFileSync((await file.path())!, 'utf8');
    expect(md).toContain('# Review pack cover sheet');
    expect(md).toContain('System under review: Claims assistant');
    expect(md).toMatch(/1 drafted/);
    for (const asker of ['Security architecture', 'Model risk', 'Third-party risk', 'Privacy', 'Operational resilience']) expect(md).toContain(`## ${asker}`);
    const links = [...md.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map((m) => m[1]);
    const pageLinks = await page.locator('.references a[href^="https://"]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
    for (const href of links) expect(pageLinks).toContain(href);
    expect(new Set(links).size).toBeGreaterThan(15);
    expect(requests).toEqual([]);
  });
});

test.describe('finops self-check', () => {
  test('scores phases with the published rule and breaks ties in lifecycle order', () => {
    const control = phases.find((p) => p.id === 'control')!;
    const [a, b, c] = control.capabilities;
    const given = { [a.id]: 'yes', [b.id]: 'partly', [c.id]: 'no' } as const;
    expect(control.capabilities.length).toBe(4);
    expect(phaseScore(control, given)).toBe(0.75);
    expect(level(0.74)).toBe('Crawl');
    expect(level(0.75)).toBe('Walk');
    expect(level(1.5)).toBe('Run');
    const all = Object.fromEntries(phases.flatMap((p) => p.capabilities.map((x) => [x.id, 'yes' as const])));
    const next = nextActions({ ...all, ...given, [control.capabilities[3].id]: undefined });
    expect(next.map((x) => x.capability.id)).toEqual([c.id, control.capabilities[3].id, b.id]);
    expect(nextActions({}).map((x) => x.phase.id)).toEqual(['access', 'access', 'access']);
    expect(nextActions(all)).toEqual([]);
  });

  test('scores, saves, exports a role-filtered checklist and sends nothing over the network', async ({ page }) => {
    await page.goto('finops/self-check/');
    await page.waitForLoadState('networkidle');
    await page.getByRole('link', { name: 'Read the access guidance' }).click();
    await expect(page).toHaveURL(/\/finops\/#access$/);
    await expect(page.locator('h2#access')).toHaveText('Who can see cost');
    await page.goto('finops/self-check/');
    await page.waitForLoadState('networkidle');
    const control = page.locator('.fc-phase[data-phase="control"]');
    const caps = control.locator('.fc-cap');
    await caps.nth(0).getByLabel('Yes').check();
    await caps.nth(1).getByLabel('Partly').check();
    await caps.nth(2).getByLabel('Not yet').check();
    await expect(page.locator('[data-level-for="control"]')).toHaveText(': Walk, 0.75 of 2');
    await expect(page.locator('.fc-status')).toHaveText(/^3 of \d+ capabilities answered\.$/);
    await expect(page.locator('.fc-next li')).toHaveCount(3);
    await page.reload();
    await expect(caps.nth(0).getByLabel('Yes')).toBeChecked();
    await page.waitForLoadState('networkidle');
    const requests: string[] = [];
    page.on('request', (r) => { if (!r.url().startsWith('blob:') && !r.url().startsWith('data:')) requests.push(r.url()); });
    await page.getByRole('radio', { name: 'FinOps and finance' }).check();
    const download = page.waitForEvent('download');
    await page.locator('[data-export]').click();
    const md = readFileSync((await (await download).path())!, 'utf8');
    expect(md).toContain('# FinOps maturity checklist');
    expect(md).toContain('Role: FinOps and finance');
    expect(md).toContain('## Control: Walk (0.75 of 2)');
    const offline = phases.find((p) => p.id === 'optimize')!.capabilities.find((c) => c.id === 'optimize.batch')!;
    expect(md).not.toContain(offline.text);
    await page.getByRole('radio', { name: 'Developer', exact: true }).check();
    const developerDownload = page.waitForEvent('download');
    await page.locator('[data-export]').click();
    const developer = readFileSync((await (await developerDownload).path())!, 'utf8');
    expect(developer).toContain(offline.text);
    expect(offline.text).toContain('eligibility for Batch or Flex');
    expect(offline.text).toContain('original endpoint');
    await expect(page.locator('#cap-optimize-batch a')).toHaveAttribute('href', '#ref-S11');
    await page.locator('[data-reset]').click();
    expect(await page.evaluate(() => localStorage.getItem('fsi:finops-check:v1'))).toBeNull();
    expect(requests).toEqual([]);
  });
});
test('agent filters match the implementations and samples across all use cases', async ({ page }) => {
  await page.goto('use-cases/');
  const expected = {
    'Hosted agents': ['advisor-assistant', 'agent-assisted-payments', 'benefits-benchmarking', 'employee-assistant', 'regulatory-reporting'],
    'Prompt agents': ['claims-intake', 'hands-on-enablement', 'market-intelligence-briefs'],
  };
  const cards = page.locator('[data-usecase]');
  await expect(cards).toHaveCount(15);
  for (const [name, ids] of Object.entries(expected)) {
    const filter = page.getByRole('button', { name, exact: true });
    await filter.click();
    await expect(filter).toHaveAttribute('aria-pressed', 'true');
    const visible = page.locator('[data-usecase]:visible');
    await expect(visible).toHaveCount(ids.length);
    expect(await visible.evaluateAll((els) => els.map((el) => el.id).sort())).toEqual(ids);
    await filter.click();
    await expect(page.locator('[data-usecase]:visible')).toHaveCount(15);
  }
});

test('diagram badges follow the journey, tracks and selected phases', async ({ page }) => {
  for (const [route, expected] of [
    ['start/', ['1', '1', '2', '2', '3', '3', '4', '5', '5']],
    ['workshops/agentic-ai-immersion/', Array.from({ length: 9 }, (_, n) => `T${n}`)],
    ['workshops/foundry-claude-workshop/', ['', '1', '2', '3', '4', '5', '8', '11', '12', '13', '14']],
  ] as const) {
    await page.goto(route);
    const diagram = page.locator('figure').filter({ has: page.locator('.named-steps') });
    await expect(diagram.locator('.flow-steps > li')).toHaveCount(expected.length);
    for (const [index, value] of expected.entries()) {
      const badge = diagram.locator(`.flow-node[data-step="${index + 1}"] .flow-badge text`);
      if (value) await expect(badge).toHaveText(value);
      else await expect(badge).toHaveCount(0);
    }
  }
});
