import { beforeEach, describe, expect, it, vi } from 'vitest';
import { enhanceResourceCodeBlocks, enhanceResourceFilters } from './enhance-resources.js';

describe('enhanceResourceCodeBlocks', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div class="resource-prose">
        <pre data-language="bash"><code>veasel --version\n</code></pre>
        <pre><code class="language-toml">[project]\nname = "demo"</code></pre>
      </div>
    `;
  });

  it('adds one copy button per code block and copies code text cleanly', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    enhanceResourceCodeBlocks(document, { writeText });
    enhanceResourceCodeBlocks(document, { writeText });

    const buttons = document.querySelectorAll<HTMLButtonElement>('.resource-code__copy');
    expect(buttons).toHaveLength(2);
    expect(buttons[0].getAttribute('aria-label')).toBe('Copy bash snippet');
    expect(buttons[1].getAttribute('aria-label')).toBe('Copy toml snippet');

    buttons[0].click();

    await vi.waitFor(() => expect(writeText).toHaveBeenCalledWith('veasel --version\n'));
    expect(buttons[0].textContent).toBe('Copied');
    expect(document.querySelector('[role="status"]')?.textContent).toBe('Copied.');
  });

  it('reports clipboard failure without breaking manual selection', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('denied'));
    enhanceResourceCodeBlocks(document, { writeText });

    const button = document.querySelector<HTMLButtonElement>('.resource-code__copy')!;
    button.click();

    await vi.waitFor(() => expect(button.textContent).toBe('Copy failed'));
    expect(document.querySelector('[role="status"]')?.textContent).toContain('Copy failed');
  });
});

describe('enhanceResourceFilters', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '/resources');
    document.body.innerHTML = `
      <section data-resource-library>
        <div>
          <button type="button" data-filter-category="all" aria-pressed="true">All</button>
          <button type="button" data-filter-category="agentic-workflows" aria-pressed="false">Agentic</button>
          <button type="button" data-filter-category="desktop-frameworks" aria-pressed="false">Desktop</button>
        </div>
        <div>
          <button type="button" data-filter-ecosystem="all" aria-pressed="true">All ecosystems</button>
          <button type="button" data-filter-ecosystem="Vulpi" aria-pressed="false">Vulpi</button>
        </div>
        <p data-resource-count data-count-template="{visible} of {total}">2 of 2</p>
        <article data-resource-card data-category="agentic-workflows" data-ecosystems="Veasel Labs|Agent Toolkit"></article>
        <article data-resource-card data-category="desktop-frameworks" data-ecosystems="Vulpi|V"></article>
        <div data-resource-empty hidden>
          <button type="button" data-resource-reset>Reset</button>
        </div>
      </section>
    `;
  });

  it('filters cards by category and ecosystem and supports reset', () => {
    enhanceResourceFilters(document);

    const cards = document.querySelectorAll<HTMLElement>('[data-resource-card]');
    const count = document.querySelector<HTMLElement>('[data-resource-count]')!;
    const empty = document.querySelector<HTMLElement>('[data-resource-empty]')!;

    const desktopBtn = document.querySelector<HTMLButtonElement>('[data-filter-category="desktop-frameworks"]')!;
    desktopBtn.click();

    expect(cards[0].hidden).toBe(true);
    expect(cards[1].hidden).toBe(false);
    expect(count.textContent).toBe('1 of 2');
    expect(empty.hidden).toBe(true);

    const agenticBtn = document.querySelector<HTMLButtonElement>('[data-filter-category="agentic-workflows"]')!;
    const vulpiBtn = document.querySelector<HTMLButtonElement>('[data-filter-ecosystem="Vulpi"]')!;
    agenticBtn.click();
    vulpiBtn.click();

    expect(cards[0].hidden).toBe(true);
    expect(cards[1].hidden).toBe(true);
    expect(count.textContent).toBe('0 of 2');
    expect(empty.hidden).toBe(false);

    const resetBtn = document.querySelector<HTMLButtonElement>('[data-resource-reset]')!;
    resetBtn.click();

    expect(cards[0].hidden).toBe(false);
    expect(cards[1].hidden).toBe(false);
    expect(count.textContent).toBe('2 of 2');
    expect(empty.hidden).toBe(true);
  });
});
