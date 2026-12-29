export type ClipboardWriter = Pick<Clipboard, 'writeText'>;

export interface CopyLabels {
  copy?: string;
  copied?: string;
  failed?: string;
}

function resolveLanguage(pre: HTMLElement, code: HTMLElement): string | undefined {
  const languageClass = Array.from(code.classList).find((name) => name.startsWith('language-'));
  const raw = pre.dataset.language ?? code.dataset.language ?? languageClass?.slice('language-'.length);
  if (raw) {
    pre.dataset.language = raw;
  }
  return raw?.replace(/[-_]+/g, ' ').trim() || undefined;
}

/**
 * Progressive enhancement: adds one-click Copy buttons to rendered code blocks
 * inside `.resource-prose`. Fully accessible and degrades cleanly without JS.
 */
export function enhanceResourceCodeBlocks(
  root: ParentNode,
  clipboard?: ClipboardWriter,
  labels: CopyLabels = {},
): void {
  const copyLabel = labels.copy ?? 'Copy';
  const copiedLabel = labels.copied ?? 'Copied';
  const failedLabel = labels.failed ?? 'Copy failed';

  for (const pre of root.querySelectorAll<HTMLElement>('.resource-prose pre')) {
    const code = pre.querySelector<HTMLElement>('code');
    if (!code || pre.dataset.copyReady === 'true') continue;

    pre.dataset.copyReady = 'true';

    const language = resolveLanguage(pre, code);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'resource-code__copy';
    button.textContent = copyLabel;
    button.setAttribute('aria-label', language ? `${copyLabel} ${language} snippet` : `${copyLabel} snippet`);

    const status = document.createElement('span');
    status.className = 'resource-code__status';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');

    button.addEventListener('click', async () => {
      try {
        const writer = clipboard ?? navigator.clipboard;
        if (!writer) throw new Error('Clipboard unavailable');
        await writer.writeText(code.textContent ?? '');
        button.textContent = copiedLabel;
        button.dataset.state = 'copied';
        status.textContent = `${copiedLabel}.`;
        window.setTimeout(() => {
          button.textContent = copyLabel;
          delete button.dataset.state;
        }, 2000);
      } catch {
        button.textContent = failedLabel;
        button.dataset.state = 'error';
        status.textContent = `${failedLabel}. Select and copy manually.`;
      }
    });

    pre.append(button, status);
  }
}

/**
 * Progressive enhancement: wires category and ecosystem filter pills on the
 * `/resources` index while preserving a full static HTML fallback without JS.
 */
export function enhanceResourceFilters(root: ParentNode): void {
  const container = root.querySelector<HTMLElement>('[data-resource-library]');
  if (!container || container.dataset.filtersReady === 'true') return;

  container.dataset.filtersReady = 'true';

  const categoryButtons = Array.from(container.querySelectorAll<HTMLButtonElement>('[data-filter-category]'));
  const ecosystemButtons = Array.from(container.querySelectorAll<HTMLButtonElement>('[data-filter-ecosystem]'));
  const cards = Array.from(container.querySelectorAll<HTMLElement>('[data-resource-card]'));
  const emptyState = container.querySelector<HTMLElement>('[data-resource-empty]');
  const statusNode = container.querySelector<HTMLElement>('[data-resource-count]');
  const resetButton = container.querySelector<HTMLButtonElement>('[data-resource-reset]');

  let activeCategory = 'all';
  let activeEcosystem = 'all';

  const params = new URLSearchParams(window.location.search);
  const initialCategory = params.get('category');
  const initialEcosystem = params.get('ecosystem');
  if (initialCategory && categoryButtons.some((btn) => btn.dataset.filterCategory === initialCategory)) {
    activeCategory = initialCategory;
  }
  if (initialEcosystem && ecosystemButtons.some((btn) => btn.dataset.filterEcosystem === initialEcosystem)) {
    activeEcosystem = initialEcosystem;
  }

  const syncUrl = () => {
    const next = new URL(window.location.href);
    if (activeCategory === 'all') {
      next.searchParams.delete('category');
    } else {
      next.searchParams.set('category', activeCategory);
    }
    if (activeEcosystem === 'all') {
      next.searchParams.delete('ecosystem');
    } else {
      next.searchParams.set('ecosystem', activeEcosystem);
    }
    window.history.replaceState(null, '', next.toString());
  };

  const apply = (shouldSyncUrl = true) => {
    let visibleCount = 0;

    for (const card of cards) {
      const cardCategory = card.dataset.category ?? '';
      const cardEcosystems = (card.dataset.ecosystems ?? '').split('|').filter(Boolean);
      const matchesCategory = activeCategory === 'all' || cardCategory === activeCategory;
      const matchesEcosystem = activeEcosystem === 'all' || cardEcosystems.includes(activeEcosystem);
      const visible = matchesCategory && matchesEcosystem;

      card.hidden = !visible;
      if (visible) visibleCount += 1;
    }

    for (const button of categoryButtons) {
      const isSelected = button.dataset.filterCategory === activeCategory;
      button.setAttribute('aria-pressed', String(isSelected));
      button.classList.toggle('is-active', isSelected);
    }

    for (const button of ecosystemButtons) {
      const isSelected = button.dataset.filterEcosystem === activeEcosystem;
      button.setAttribute('aria-pressed', String(isSelected));
      button.classList.toggle('is-active', isSelected);
    }

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }

    if (statusNode) {
      const template = statusNode.dataset.countTemplate ?? '{visible} / {total}';
      statusNode.textContent = template
        .replace('{visible}', String(visibleCount))
        .replace('{total}', String(cards.length));
    }

    if (shouldSyncUrl) {
      syncUrl();
    }
  };

  for (const button of categoryButtons) {
    button.addEventListener('click', () => {
      activeCategory = button.dataset.filterCategory ?? 'all';
      apply();
    });
  }

  for (const button of ecosystemButtons) {
    button.addEventListener('click', () => {
      activeEcosystem = button.dataset.filterEcosystem ?? 'all';
      apply();
    });
  }

  resetButton?.addEventListener('click', () => {
    activeCategory = 'all';
    activeEcosystem = 'all';
    apply();
  });

  apply(false);
}
