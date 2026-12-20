import AxeBuilder from '@axe-core/playwright';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, type Locator, type Page } from '@playwright/test';

const pages = ['', 'start/', 'workshops/', 'use-cases/', 'production/', 'production/practices/', 'production/architecture/', 'samples/', 'resources/', 'writing/', 'about/'];

async function axe(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
}

for (const path of pages) {
  for (const theme of ['light', 'dark'] as const) {
    test(`/${path} has no axe violations in ${theme}`, async ({ page }) => {
      test.setTimeout(60_000);
      await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
      await page.goto(path);
      await expect(page.locator('main h1')).toHaveCount(1);
      await axe(page);
    });
  }
}

const contentCount = (dir: string) => readdirSync(join('src', 'content', dir), { recursive: true }).filter((f) => String(f).endsWith('.md')).length;
const moduleTotal = readdirSync(join('src', 'content', 'workshops')).reduce((sum, f) => sum + Number(/^moduleCount:\s*(\d+)/m.exec(readFileSync(join('src', 'content', 'workshops', f), 'utf8'))?.[1] ?? NaN), 0);
// Distinct Microsoft sources (learn.json URLs) that the built pages actually link.
const learnUrls = new Set((Object.values(JSON.parse(readFileSync(join('src', 'data', 'learn.json'), 'utf8'))) as { url: string }[]).map((l) => l.url.split('#')[0]));
const citedCount = new Set(readdirSync('dist', { recursive: true }).map(String).filter((f) => f.endsWith('.html'))
  .flatMap((f) => [...readFileSync(join('dist', f), 'utf8').matchAll(/href="(https:\/\/[^"#]+)/g)].map((m) => m[1].replace(/&amp;/g, '&')))
  .filter((u) => learnUrls.has(u))).size;

test('home stats match the content files', async ({ page }) => {
  await page.goto('');
  const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);
  const expected: [string, number][] = [
    [plural(contentCount('practices'), 'field practice', 'field practices'), contentCount('practices')],
    [plural(contentCount('usecases'), 'use case', 'use cases'), contentCount('usecases')],
    [plural(contentCount('pillars'), 'production pillar', 'production pillars'), contentCount('pillars')],
    [plural(contentCount('guides'), 'field guide', 'field guides'), contentCount('guides')],
    [plural(contentCount('workshops'), 'workshop', 'workshops'), contentCount('workshops')],
    ['workshop modules', moduleTotal],
    [plural(contentCount('samples'), 'working sample', 'working samples'), contentCount('samples')],
    ['Microsoft sources cited', citedCount],
  ];
  expect(expected.every(([, n]) => Number.isFinite(n) && n > 0)).toBe(true);
  await expect(page.locator('.stats > div')).toHaveCount(expected.length);
  for (const [label, value] of expected) await expect(page.locator(`.stats [data-stat="${label}"] strong`)).toHaveText(String(value));
  await expect(page.locator('.stats-note')).toContainText('fictional customer, account and transaction data');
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
    const list = page.locator(`[aria-label="${layer}: Microsoft Learn sources"]`);
    for (const id of ids) await expect(list.locator(`a[href="${learn[id].url}"]`), `${id} under ${layer}`).toHaveCount(1);
  }
  // Learn's own "(Preview)" title suffix stays when no Preview chip replaces it.
  await expect(page.locator(`a[href="${learn.B2.url}"]`)).toHaveText(learn.B2.title);
  // A release chip never stands alone: the Claude page is GA only for Azure-hosted Version 2 models (F66).
  await expect(page.locator('[data-release-scope="N4"]')).toHaveText(/^GA\s*for Version 2 models hosted on Azure; other versions vary/);
  // K2 keeps Learn's exception: Transform rules are still preview (F66).
  const k2 = /^Preview\s*for agent content safety.*hosted network egress controls are GA except Transform rules, which remain in preview$/;
  await expect(page.locator('[data-release-scope="K2"]')).toHaveText(k2);
  await page.goto('resources/');
  await expect(page.locator('[data-release-scope="K2"]').first()).toHaveText(k2);
});

test('every Preview or GA chip in a Learn list names the capability it covers', async ({ page }) => {
  const scoped = readFileSync(join('src', 'lib', 'content.ts'), 'utf8');
  for (const path of [...pages, 'use-cases/contract-review/', 'guides/throughput-and-429s/']) {
    await page.goto(path);
    for (const li of await page.locator('.learn-list li').all()) {
      const chips = li.locator('.chip:not(.watch)');
      if (!(await chips.count())) continue;
      const label = li.locator('.learn-label');
      await expect(label.locator('.chip'), `/${path}`).toHaveCount(1);
      const id = await label.getAttribute('data-release-scope');
      expect(scoped, `${id} has a releaseScope`).toContain(`${id}: '`);
      expect(((await label.locator('.learn-scope').textContent()) ?? '').trim().length, `/${path} ${id} scope`).toBeGreaterThan(12);
    }
  }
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

test('the stats strip never covers the hero checkpoint caption', async ({ page }) => {
  for (const width of [901, 1024, 1180, 1181, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('');
    const caption = await page.locator('#stack-caption').boundingBox();
    const stats = await page.locator('.stats').boundingBox();
    expect(stats!.y, `stats top vs caption bottom at ${width}px`).toBeGreaterThanOrEqual(caption!.y + caption!.height);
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

test('search opens with the keyboard and finds a field guide', async ({ page }) => {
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
  for (const link of await links.all()) {
    await link.scrollIntoViewIfNeeded();
    await expect(link).toBeInViewport();
  }
  await axe(page);
  await links.last().focus();
  await page.keyboard.press('Escape');
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(menu).toBeFocused();
  await expect(links.first()).toBeHidden();
  await axe(page);
});

// The header switches to the menu button at 85em, so it tracks the browser's default font size.
// (78em fitted Windows fonts but overflowed by about 60 px with text spacing on Linux CI fonts; 85em also fits Verdana.)
// Text spacing is the WCAG 1.4.12 set: letter 0.12em, word 0.16em, line height 1.5.
// Phone widths cover both sides of the 480 px subtitle switch at the default size.
for (const fontSize of [16, 20, 24]) {
  for (const spaced of [false, true]) {
    test(`header controls stay in the viewport around the menu switch at ${fontSize}px${spaced ? ' with text spacing' : ''}`, async ({ page }) => {
      test.setTimeout(120_000);
      if (fontSize !== 16) await (await page.context().newCDPSession(page)).send('Page.setFontSizes', { fontSizes: { standard: fontSize } });
      const breakpoint = 85 * fontSize;
      for (const width of [375, 480, 481, breakpoint, breakpoint + 1, Math.max(1440, breakpoint + 200)]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto('');
        if (spaced) await page.addStyleTag({ content: '* { letter-spacing: 0.12em !important; word-spacing: 0.16em !important; line-height: 1.5 !important; }' });
        const menu = page.getByRole('button', { name: 'Menu' });
        const compact = await menu.isVisible();
        expect(compact, `menu button at ${width}px`).toBe(width <= breakpoint);
        expect(await page.evaluate(() => document.documentElement.scrollWidth), `document width at ${width}px`).toBeLessThanOrEqual(width);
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
    for (const name of ['role', 'goal', 'time']) {
      const group = page.locator(`#chooser-form input[name="${name}"]`);
      await tabTo(page, group.first());
      await page.keyboard.press('Space');
      await expect(group.first()).toBeChecked();
      await page.keyboard.press('ArrowDown');
      await expect(group.nth(1)).toBeChecked();
    }
    await expect(page.locator('#chooser-result .pick')).toBeVisible();
    expect(new URL(page.url()).hash).toMatch(/^#role=[\w-]+&goal=[\w-]+&time=[\w-]+$/);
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

test.describe('production r6', () => {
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
    const sec = page.locator('.sc-pillar[data-pillar="security-networking"]');
    await sec.locator('summary').click();
    await sec.locator('fieldset').first().getByLabel('No').check();
    await page.goto('production/#launch');
    await expect(page.locator('.sc-plan h4', { hasText: /network/i })).toHaveCount(1);
    await page.evaluate(() => { location.hash = '#self-check=security-networking.gateway=y'; });
    await expect(sec.locator('fieldset').first().getByLabel('Yes')).toBeChecked();
    await expect(page.locator('.sc-plan h4')).toHaveCount(0);
    await expect(page.locator('.sc-result')).toBeInViewport();
  });

  test('a pillar with one Partly answer is a gap and is not also listed as not yet answered', async ({ page }) => {
    await page.goto('production/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    const sec = page.locator('.sc-pillar[data-pillar="security-networking"]');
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
    for (let i = 0; i < 3; i++) { await pillars.nth(i).locator('summary').click(); await pillars.nth(i).locator('fieldset').first().getByLabel('Yes').check(); }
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

test.describe('content r6', () => {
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
    await expect(page.locator('[data-seen] strong')).toHaveText('Seen in the field');
  });

  test('home blockers follow the ranked top themes and link a pillar and a guide', async ({ page }) => {
    await page.goto('');
    const order = ['poc-to-production', 'governance-risk', 'cost-billing', 'capacity-throughput', 'evaluation-quality', 'security-networking'];
    const cards = page.locator('[data-blockers] [data-blocker]');
    await expect(cards).toHaveCount(order.length);
    expect(await cards.evaluateAll((els) => els.map((e) => e.getAttribute('data-blocker')))).toEqual(order);
    for (const [i, id] of order.entries()) {
      await expect(cards.nth(i).locator(`a[href$="production/${id}/"]`)).toHaveCount(1);
      await expect(cards.nth(i).locator('a[href*="/guides/"]')).toHaveCount(1);
    }
  });

  test('workshop pages show their own readiness check and stable track anchors', async ({ page }) => {
    await page.goto('workshops/agentic-ai-immersion/');
    await expect(page.locator('[data-get-started]')).toContainText('T0-01');
    await expect(page.locator('[data-get-started]')).toContainText('T1-01');
    await expect(page.locator('[data-preview-note]')).toBeVisible();
    for (const n of [0, 1, 2, 3, 4, 5, 6, 7, 8]) await expect(page.locator(`#track-t${n}`)).toHaveCount(1);
    await expect(page.locator('#track-t3')).toContainText('T3 · Orchestrate and connect');
    await page.goto('workshops/foundry-claude-workshop/');
    await expect(page.locator('[data-get-started]')).toContainText('preflight');
  });
});

test.describe('start-resources r6', () => {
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

  const pick = async (page: Page, role: string, goal: string, time: string) => {
    await page.locator(`#chooser-form input[name="role"][value="${role}"]`).check();
    await page.locator(`#chooser-form input[name="goal"][value="${goal}"]`).check();
    await page.locator(`#chooser-form input[name="time"][value="${time}"]`).check();
    const card = page.locator('#chooser-result .pick');
    await expect(card).toBeVisible();
    return { first: (await card.getAttribute('data-first'))!, text: (await card.textContent())! };
  };

  test('the chooser keeps answers in the fragment, never the query, and restores them', async ({ page }) => {
    await page.goto('start/');
    const { first } = await pick(page, 'developer', 'evaluate', 'hours');
    const address = new URL(page.url());
    expect(address.search).toBe('');
    expect(address.hash).toBe('#role=developer&goal=evaluate&time=hours');
    expect(first).toContain('#track-');
    await page.goto(`start/${address.hash}`);
    await expect(page.locator('#chooser-form input[name="goal"][value="evaluate"]')).toBeChecked();
    await expect(page.locator('#chooser-result .pick')).toHaveAttribute('data-first', first);
    // An older query link still works once and moves to the fragment.
    await page.goto('start/?role=finops&goal=cost&time=hours');
    await expect(page.locator('#chooser-form input[name="role"][value="finops"]')).toBeChecked();
    await expect.poll(() => new URL(page.url()).search).toBe('');
    expect(new URL(page.url()).hash).toBe('#role=finops&goal=cost&time=hours');
    await expect(page.getByText('this page does not store or transmit your answers')).toBeVisible();
  });

  test('a partial shared link in the same tab matches a fresh load, lands on the result, and the chooser jump keeps the answers', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto('start/#role=finops&goal=cost&time=hours');
    await expect(page.locator('#chooser-result .pick')).toBeInViewport();
    await page.evaluate(() => { location.hash = 'goal=cost'; });
    await expect(page.locator('#chooser-form input[name="role"]:checked')).toHaveCount(0);
    await expect(page.locator('#chooser-form input[name="time"]:checked')).toHaveCount(0);
    const sameTab = await page.locator('#chooser-result .pick').getAttribute('data-first');
    await page.goto('about:blank');
    await page.goto('start/#goal=cost');
    await expect(page.locator('#chooser-result .pick')).toHaveAttribute('data-first', sameTab!);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.getByRole('link', { name: 'Which workshop fits?' }).first().click();
    await expect(page.locator('#chooser')).toBeInViewport();
    expect(new URL(page.url()).hash).toBe('#goal=cost');
  });

  test('the chooser varies its first pick by role, goal and time, and a day differs from two days or more', async ({ page }) => {
    test.setTimeout(300_000);
    await page.goto('start/');
    const firsts = new Set<string>();
    for (const role of ['architect', 'developer', 'lead', 'risk', 'finops']) {
      for (const goal of ['first-agent', 'knowledge', 'evaluate', 'cost', 'production']) {
        const plans: Record<string, string> = {};
        for (const time of ['hours', 'day', 'days']) {
          const { first, text } = await pick(page, role, goal, time);
          firsts.add(first);
          plans[time] = text;
        }
        expect(plans.day, `${role} ${goal}`).not.toBe(plans.days);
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

  test('the network mode is chosen before week 1 and the pilot disables public network access', async ({ page }) => {
    await page.goto('start/');
    const weeks = page.locator('.weeks > li');
    await expect(weeks.first()).toContainText('Before week 1');
    await expect(weeks.first()).toContainText('network injection is configured when the Foundry account is created');
    await expect(weeks.nth(1)).toContainText('sandbox');
    await expect(page.locator('.weeks')).toContainText('set public network access to Disabled');
  });

  test('repository images render with alt text and credit on home and samples', async ({ page }) => {
    test.slow();
    for (const path of ['', 'samples/']) {
      await page.goto(path);
      const figures = page.locator('.repo-figure');
      expect(await figures.count(), `/${path}`).toBeGreaterThanOrEqual(3);
      // Every sample except benefits-intelligence-agents, whose repository has no image, carries a figure.
      if (path === 'samples/') expect(await figures.count()).toBe((await page.locator('[data-sample]').count()) - 1);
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