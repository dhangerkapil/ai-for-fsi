import { readFile } from 'node:fs/promises';
import { AxeBuilder } from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

async function open(page: Page, path: string) {
  const response = await page.goto(path);
  expect(response?.status()).toBe(200);
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
}

async function download(page: Page, name: string) {
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name, exact: true }).click();
  const file = await pending;
  return readFile(await file.path(), 'utf8');
}

const journeys = [
  { sector: 'Banking', change: '37%', result: '6 percentage points apart', action: 'KYC analyst' },
  { sector: 'Capital Markets', change: '3,900', result: '100 shares unallocated', action: 'Trade Support' },
  { sector: 'Insurance', change: '28 Feb', result: 'dates cross renewal', action: 'Claims adjuster' },
];

for (const { sector, change, result, action } of journeys) {
  test(`${sector}: take a changed case to a reviewer in three actions`, async ({ page }) => {
    await open(page, './');
    const tabs = page.getByRole('navigation', { name: 'Industries' });
    await expect(tabs.getByRole('link')).toHaveText(journeys.map((item) => item.sector));
    await tabs.getByRole('link', { name: sector }).click();
    await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
    await page.getByRole('button', { name: 'Change one fact' }).click();
    await expect(page.locator('#finding')).toContainText(result);
    await expect(page.locator('ins')).toHaveText(change);
    const brief = await download(page, 'Download brief');
    for (const part of [result, action, change, 'Critical failures', '?fact=changed', 'synthetic case']) {
      expect(brief).toContain(part);
    }
    await page.reload();
    await expect(page.locator('#finding')).toContainText(result);
    await page.getByRole('button', { name: 'Reset the case' }).click();
    await expect(page.locator('#finding')).not.toContainText(result);
    await expect(page).not.toHaveURL(/fact=/);
    await expect(page.locator('.record ins')).toHaveCount(0);
  });
}

test('each secondary case carries its changed evidence and reviewer into the mobile handoff', async ({ page }) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 640 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const scenarios = [
    ['banking/card-dispute/', 'Posted', 'A matching credit posted', 'Disputes specialist'],
    ['banking/credit-memo/', 'Unit missing', 'The scale is unknown', 'Credit analyst'],
    ['capital-markets/advisor-prep/', 'Version 4', 'The brief is out of date', 'Relationship advisor'],
    ['capital-markets/fund-report/', '31 May', 'Two different periods', 'Performance analyst'],
    ['insurance/benefits-review/', 'Per member', 'Different populations', 'Benefits analyst'],
    ['insurance/submission/', '11 sites', 'One location unresolved', 'Underwriting assistant'],
  ];
  for (const [route, change, result, owner] of scenarios) {
    await open(page, route);
    await page.getByRole('button', { name: 'Change one fact' }).click();
    await expect(page.locator('ins')).toHaveText(change);
    await expect(page.locator('#finding')).toContainText(result);
    const brief = await download(page, 'Download brief');
    for (const fact of [change, result, owner, `${route}?fact=changed`]) expect(brief).toContain(fact);
    await page.locator('.experiment summary').click();
    const prompt = await page.getByLabel('Example prompt with synthetic inputs').inputValue();
    const set = (await download(page, 'Get 4 synthetic test cases')).trim().split('\n').map((row) => JSON.parse(row));
    expect(JSON.parse(prompt.split('Case input:')[1])).toEqual(set[1].input);
    expect(set[1].input.rule_result).toBe(result);
    expect(set[1].reference.owner).toBe(owner);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  }
});

test('case views, local checks, time math, printed handoff and evaluation set agree', async ({ page }) => {
  await open(page, 'capital-markets/?fact=changed');
  await page.getByRole('button', { name: /Highlight E3/ }).click();
  await expect(page.locator('.record.selected')).toContainText('Fund B');
  await page.getByRole('button', { name: /Highlight E4/ }).click();
  await expect(page.locator('.record.selected')).toContainText('Checking the second split');
  await page.getByRole('button', { name: /Draft 03/ }).click();
  await expect(page.locator('#step-detail')).toContainText('100 shares');
  await page.getByText('Check the draft.', { exact: true }).click();
  await expect(page.getByText('Unsupported.', { exact: true })).toBeVisible();
  await page.getByText('Try this case in Microsoft Foundry.', { exact: true }).click();
  const prompt = await page.getByLabel('Example prompt with synthetic inputs').inputValue();
  expect(prompt).toContain('3,900');
  expect(prompt).not.toContain('reference');
  await page.getByRole('checkbox').first().check();
  await page.reload();
  await expect(page.getByText('3 open items')).toBeVisible();
  await page.getByText('Estimate reviewer time').click();
  await page.getByLabel('Files per month').fill('120');
  await page.getByLabel('Current min / file').fill('8');
  await page.getByLabel('Assisted min / file').fill('11');
  await expect(page.locator('output')).toContainText('6 hours more');
  const brief = await download(page, 'Download pilot brief');
  expect(brief).toContain('[x] Permission');
  expect(brief).toContain('6 hours more');
  expect(brief).not.toContain('localhost');
  await page.getByLabel('Assisted min / file').fill('-3');
  await expect(page.locator('output')).toContainText('positive values');
  const set = (await download(page, 'Get 4 synthetic test cases')).trim().split('\n').map((row) => JSON.parse(row));
  expect(set).toHaveLength(4);
  expect(set[0].input.evidence[2].value).toBe('4,000');
  expect(set[1].input.evidence[2].value).toBe('3,900');
  expect(JSON.parse(prompt.split('Case input:')[1])).toEqual(set[1].input);
  expect(set[2].input.evidence.map((line: { id: string }) => line.id)).toEqual(['E1', 'E2', 'E4']);
  expect(set[2].reference.expected).toContain('E3 is missing');
  expect(set[3].input.draft_available).toBe(false);
  expect(set[3].reference.next).toContain('manual review');
  await page.getByRole('button', { name: 'Clear checks' }).click();
  await expect(page.getByText('4 open items')).toBeVisible();
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.case-file')).not.toBeVisible();
  await expect(page.locator('.print-brief')).toContainText('100 shares unallocated');
  await expect(page.locator('.print-brief')).toBeVisible();
});

test('search distinguishes settlement meanings, handles acronyms and recovers from typos', async ({ page }) => {
  await open(page, './');
  await page.keyboard.press('/');
  const input = page.getByRole('searchbox', { name: 'Search terms' });
  await expect(input).toBeFocused();
  await input.fill('settlement');
  const links = page.locator('.search-results a');
  for (const { sector } of journeys) {
    await expect(links.filter({ hasText: `Case · ${sector}` }).first()).toBeVisible();
  }
  await input.fill('no_such_topic');
  await expect(page.locator('.search-count')).toContainText('No matches');
  await input.fill('allocatoin');
  await expect(links.first()).toContainText('trade allocations');
  await input.fill('agent evaluation');
  await expect(links.first()).toContainText('decision boundaries in payments');
  await input.fill('source grounding');
  await expect(links.first()).toContainText('Trace a finding');
  await input.fill('FNOL');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/insurance\/$/);
  await page.locator('.case-picker summary').click();
  await page.locator('.case-picker a', { hasText: 'Employee benefits' }).click();
  await expect(page.locator('#case-title')).toContainText('benefits benchmark');
});

test('filter history, exercise source and linked case use the site subpath', async ({ page }) => {
  await open(page, 'workshops/');
  await page.getByLabel('Filter by industry').selectOption('capital-markets');
  await page.getByLabel('Filter by format').selectOption('Lab');
  await expect(page).toHaveURL(/industry=capital-markets&format=Lab/);
  await expect(page.locator('.catalog-row:visible', { hasText: 'claims file' })).toHaveCount(0);
  await page.goBack();
  await expect(page.getByLabel('Filter by format')).toHaveValue('');
  await page.getByLabel('Search the library').fill('settlement');
  await page.locator('.catalog-row:visible', { hasText: 'settlement exception' }).click();
  await expect(page.getByRole('link', { name: 'Open lab' })).toHaveAttribute(
    'href', 'https://dhangerkapil.github.io/foundry-compute-finetuning/labs/lab03b#do',
  );
  await page.getByRole('link', { name: /trade allocations/ }).click();
  await expect(page).toHaveURL('capital-markets/#cases');
});

test('search can retry a failed index request without sending the query', async ({ page }) => {
  await page.route('**/search-index.json', (route) => route.fulfill({ status: 503 }), { times: 1 });
  await open(page, './');
  await page.keyboard.press('/');
  await expect(page.locator('.search-count')).toContainText('Search is unavailable');
  await page.keyboard.press('Escape');
  const request = page.waitForRequest('**/search-index.json');
  await page.keyboard.press('/');
  await page.getByLabel('Search terms').fill('401(k)');
  await expect(page.locator('.search-results')).toContainText('performance figures');
  expect(new URL((await request).url()).search).toBe('');
});

test('readers can return to saved work without putting their selections into shared links', async ({ page }) => {
  await open(page, 'workshops/claims-intake/');
  await page.getByRole('button', { name: 'Save for later' }).click();
  await page.reload();
  await page.getByRole('link', { name: 'View saved resources' }).click();
  await expect(page).toHaveURL(/\/workshops\/\?saved=1$/);
  const results = page.locator('.catalog-row:visible');
  await expect(results).toHaveCount(1);
  await expect(results.first()).toContainText('Assemble a claims file');
  await results.first().click();
  await page.getByRole('button', { name: 'Saved on this device' }).click();
  await page.goBack();
  await expect(page.locator('#no-matches')).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(page.locator('#no-matches')).not.toBeVisible();
  await expect(page).not.toHaveURL(/saved=/);
});

test('denied storage does not remove the case, checklist or export', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Unavailable', 'SecurityError'); } });
  });
  await open(page, 'banking/card-dispute/');
  await page.getByRole('checkbox').first().check();
  await expect(page.getByText(/Browser storage is unavailable/)).toBeVisible();
  expect(await download(page, 'Download pilot brief')).toContain('[x] Permission');
  await open(page, 'workshops/?saved=1');
  await expect(page.getByRole('checkbox', { name: 'Saved items unavailable' })).toBeDisabled();
  await page.getByRole('link', { name: /Triage a card dispute/ }).click();
  await expect(page.getByText('Saving is unavailable. Bookmark this page instead.')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Open lab' })).toBeVisible();
});

test('readers can reach the handoff and change cases on a small phone', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 740 });
  await open(page, 'insurance/');
  await page.getByRole('button', { name: 'Change one fact' }).click();
  await expect(page.locator('#finding')).toBeInViewport();
  const menu = page.getByRole('button', { name: 'Menu', exact: true });
  await menu.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('link', { name: 'Cases', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await menu.click();
  await page.getByRole('link', { name: 'Pilot review', exact: true }).click();
  await expect(page.locator('#pilot-title')).toBeInViewport();
  await page.getByRole('button', { name: 'Switch color theme' }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('responsive layouts and accessible interactive states', async ({ page }) => {
  test.setTimeout(90000);
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  for (const width of [375, 768, 1440, 1920]) {
    await page.setViewportSize({ width, height: width > 1440 ? 1080 : 900 });
    for (const theme of ['light', 'dark']) {
      await open(page, `./?scoutTheme=${theme}`);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      if (process.env.CAPTURE_GUIDE) {
        await page.screenshot({ path: `artifacts/cases-${width}-${theme}.png`, fullPage: true });
      }
      if (width === 375 || width === 1440) {
        await page.getByRole('button', { name: 'Change one fact' }).click();
        await checkAccessibility(page);
      }
    }
  }
  await page.setViewportSize({ width: 375, height: 812 });
  for (const route of ['workshops/', 'workshops/claims-intake/', 'about/', 'banking/credit-memo/']) {
    await open(page, route);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
    await checkAccessibility(page);
  }
  await page.keyboard.press('Control+k');
  await expect(page.getByRole('dialog')).toBeVisible();
  await checkAccessibility(page);
  expect(errors).toEqual([]);
});

async function checkAccessibility(page: Page) {
  const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(audit.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((node) => `${node.target}: ${node.failureSummary}`) }))).toEqual([]);
}
