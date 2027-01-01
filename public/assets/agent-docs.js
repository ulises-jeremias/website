/**
 * Lazy-loaded client controller for AgentDocsBar (For Humans / For Agents).
 * Loaded on first user interaction so initial route loads stay at 0 B external JS.
 */

const LABELS = {
  en: {
    eyebrow: 'llmstxt.org v2.1',
    desc: 'Clean Markdown mirror stripped of navigation and visual chrome.',
    copyMd: 'Copy .md',
    copyCurl: 'Copy curl',
    copyPrompt: 'Copy prompt',
    openRaw: 'Open .md',
    pageLabel: 'Page (.md)',
    indexLabel: 'Index (v2.1)',
    fullLabel: 'Full context',
    copied: 'Copied',
    failed: 'Failed',
    loading: 'Loading...',
    prompt: (mdUrl, llmsUrl) =>
      `Read ${mdUrl} (and ${llmsUrl} for the full index) before answering questions or writing code.`,
  },
  es: {
    eyebrow: 'llmstxt.org v2.1',
    desc: 'Espejo Markdown limpio sin navegación ni controles visuales.',
    copyMd: 'Copiar .md',
    copyCurl: 'Copiar curl',
    copyPrompt: 'Copiar prompt',
    openRaw: 'Abrir .md',
    pageLabel: 'Página (.md)',
    indexLabel: 'Índice (v2.1)',
    fullLabel: 'Contexto',
    copied: 'Copiado',
    failed: 'Error',
    loading: 'Cargando...',
    prompt: (mdUrl, llmsUrl) =>
      `Lee ${mdUrl} (y ${llmsUrl} para el índice completo) antes de responder preguntas o escribir código.`,
  },
};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function makeEndpoint(label, href, text) {
  const wrap = el('div', 'ad-ep');
  wrap.append(el('span', '', label));
  const link = el('a', '', text);
  link.href = href;
  wrap.append(link);
  return wrap;
}

const controllers = new WeakMap();

export function initAgentDocs(root) {
  if (controllers.has(root)) return controllers.get(root);

  const lang = root.dataset.lang === 'es' ? 'es' : 'en';
  const copy = LABELS[lang];
  const mdPath = root.dataset.md || '/index.md';
  const origin = window.location.origin;
  const fullMdUrl = `${origin}${mdPath}`;
  const fullLlmsUrl = `${origin}/llms.txt`;
  const fullCtxUrl = `${origin}/llms-full.txt`;
  const curlCmd = `curl -sL ${fullMdUrl}`;
  const promptText = copy.prompt(fullMdUrl, fullLlmsUrl);

  const panel = root.querySelector('[data-ad-p]');
  const statusEl = root.querySelector('[data-ad-st]');
  const humansBtn = root.querySelector('[data-ad-m="h"]');
  const agentsBtn = root.querySelector('[data-ad-m="a"]');

  let cache = null;
  let built = false;
  let codeEl = null;
  let metaEl = null;

  const loadMarkdown = async () => {
    if (cache !== null) return cache;
    const res = await fetch(mdPath, { headers: { Accept: 'text/markdown, text/plain' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    cache = await res.text();
    return cache;
  };

  const flash = (button, text) => {
    if (!button) return;
    const prev = button.textContent;
    button.textContent = text;
    if (statusEl) statusEl.textContent = text;
    window.setTimeout(() => {
      button.textContent = prev;
    }, 1600);
  };

  const copyValue = async (button, getValue) => {
    try {
      await navigator.clipboard.writeText(await getValue());
      flash(button, copy.copied);
    } catch {
      flash(button, copy.failed);
    }
  };

  const buildPanel = () => {
    if (built || !panel) return;
    built = true;

    const body = el('div', 'ad-body');
    const head = el('div', 'ad-head');
    const intro = el('div');
    intro.append(el('p', 'ad-eyebrow', copy.eyebrow), el('p', 'ad-desc', copy.desc));

    const actions = el('div', 'ad-actions');
    const copyMdBtn = el('button', 'ad-pill ad-btn', copy.copyMd);
    copyMdBtn.type = 'button';
    copyMdBtn.addEventListener('click', () => copyValue(copyMdBtn, loadMarkdown));

    const copyCurlBtn = el('button', 'ad-pill ad-btn', copy.copyCurl);
    copyCurlBtn.type = 'button';
    copyCurlBtn.addEventListener('click', () => copyValue(copyCurlBtn, () => curlCmd));

    const copyPromptBtn = el('button', 'ad-pill ad-btn', copy.copyPrompt);
    copyPromptBtn.type = 'button';
    copyPromptBtn.addEventListener('click', () => copyValue(copyPromptBtn, () => promptText));

    const openLink = el('a', 'ad-pill', copy.openRaw);
    openLink.href = mdPath;
    actions.append(copyMdBtn, copyCurlBtn, copyPromptBtn, openLink);
    head.append(intro, actions);

    const grid = el('div', 'ad-grid');
    grid.append(
      makeEndpoint(copy.pageLabel, mdPath, fullMdUrl),
      makeEndpoint(copy.indexLabel, '/llms.txt', fullLlmsUrl),
      makeEndpoint(copy.fullLabel, '/llms-full.txt', fullCtxUrl),
    );

    const preWrap = el('div', 'ad-pre-wrap');
    const preHead = el('div', 'ad-pre-head');
    metaEl = el('span', '', copy.loading);
    preHead.append(el('span', '', mdPath), metaEl);

    const pre = el('pre', 'ad-pre');
    codeEl = el('code');
    pre.append(codeEl);
    preWrap.append(preHead, pre);

    body.append(head, grid, preWrap);
    panel.replaceChildren(body);
  };

  const setMode = async (isAgents) => {
    humansBtn?.classList.toggle('is-active', !isAgents);
    humansBtn?.setAttribute('aria-pressed', String(!isAgents));
    agentsBtn?.classList.toggle('is-active', isAgents);
    agentsBtn?.setAttribute('aria-pressed', String(isAgents));
    agentsBtn?.setAttribute('aria-expanded', String(isAgents));
    if (!panel) return;
    if (isAgents) buildPanel();
    panel.hidden = !isAgents;

    if (isAgents && codeEl) {
      try {
        const text = await loadMarkdown();
        codeEl.textContent = text;
        if (metaEl) {
          const lines = text.split('\n').length;
          const kib = (new Blob([text]).size / 1024).toFixed(1);
          metaEl.textContent = `${lines} lines · ${kib} KiB`;
        }
      } catch {
        codeEl.textContent = mdPath;
        if (metaEl) metaEl.textContent = copy.failed;
      }
    }
  };

  humansBtn?.addEventListener('click', () => {
    void setMode(false);
  });
  agentsBtn?.addEventListener('click', () => {
    void setMode(true);
  });
  root.querySelectorAll('[data-ad-cm]').forEach((btn) => {
    btn.addEventListener('click', () => {
      void copyValue(btn, loadMarkdown);
    });
  });

  const api = {
    openAgents: () => setMode(true),
    copyMarkdown: (btn) => copyValue(btn, loadMarkdown),
  };
  controllers.set(root, api);
  return api;
}
