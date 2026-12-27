// Client behaviour for Tabs.astro and FilterBar.astro. Loaded once by the shell; does nothing on pages without them.

for (const root of document.querySelectorAll<HTMLElement>('[data-tabs]')) {
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const select = (tab: HTMLButtonElement, focus = true) => {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')!)!.hidden = !on;
    }
    if (!focus) return;
    tab.focus();
    // Keep the selected tab fully visible when the tab list scrolls on narrow screens. Only on user action, so the
    // initial selection never moves the page.
    tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };
  select(tabs.find((t) => t.getAttribute('aria-selected') === 'true') ?? tabs[0], false);
  root.addEventListener('click', (e) => {
    const tab = (e.target as Element).closest<HTMLButtonElement>('[role="tab"]');
    if (tab) select(tab);
  });
  root.querySelector('[role="tablist"]')!.addEventListener('keydown', (e) => {
    const key = (e as KeyboardEvent).key;
    const i = tabs.indexOf(document.activeElement as HTMLButtonElement);
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[key];
    if (next === undefined || i < 0) return;
    e.preventDefault();
    select(tabs[(next + tabs.length) % tabs.length]);
  });
}

for (const form of document.querySelectorAll<HTMLFormElement>('[data-filter]')) {
  const items = Array.from(document.querySelectorAll<HTMLElement>(form.dataset.filter!));
  const reset = form.querySelector<HTMLButtonElement>('[type="reset"]')!;
  const count = form.querySelector<HTMLElement>('.filter-count')!;
  const apply = () => {
    const active = Array.from(form.querySelectorAll<HTMLFieldSetElement>('fieldset[data-group]')).map((g) => ({
      group: g.dataset.group!,
      values: Array.from(g.querySelectorAll<HTMLButtonElement>('[aria-pressed="true"]')).map((b) => b.dataset.value!),
    })).filter((g) => g.values.length);
    let shown = 0;
    for (const item of items) {
      const match = active.every(({ group, values }) => (item.dataset[`filter${group[0].toUpperCase()}${group.slice(1)}`] ?? '').split('|').some((v) => values.includes(v)));
      item.toggleAttribute('hidden', !match);
      if (match) shown += 1;
    }
    reset.disabled = active.length === 0;
    count.textContent = `Showing ${shown} of ${items.length}`;
    // Filter state lives in the URL (?segment=Banking&capability=Foundry+IQ) so a filtered view can be shared.
    const params = new URLSearchParams(location.search);
    for (const g of form.querySelectorAll<HTMLFieldSetElement>('fieldset[data-group]')) params.delete(g.dataset.group!);
    for (const { group, values } of active) for (const v of values) params.append(group, v);
    const query = params.toString();
    const search = query ? `?${query}` : '';
    if (search !== location.search) history.replaceState(history.state, '', `${location.pathname}${search}${location.hash}`);
  };
  form.addEventListener('click', (e) => {
    const chip = (e.target as Element).closest<HTMLButtonElement>('button[data-value]');
    if (!chip) return;
    chip.setAttribute('aria-pressed', String(chip.getAttribute('aria-pressed') !== 'true'));
    apply();
  });
  form.addEventListener('reset', () => {
    for (const chip of form.querySelectorAll('[aria-pressed="true"]')) chip.setAttribute('aria-pressed', 'false');
    apply();
    form.querySelector<HTMLButtonElement>('button[data-value]')?.focus();
  });
  const params = new URLSearchParams(location.search);
  for (const g of form.querySelectorAll<HTMLFieldSetElement>('fieldset[data-group]')) {
    for (const preset of params.getAll(g.dataset.group!)) g.querySelector(`button[data-value="${CSS.escape(preset)}"]`)?.setAttribute('aria-pressed', 'true');
  }
  apply();
}
