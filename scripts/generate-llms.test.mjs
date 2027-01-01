// @vitest-environment node
import { afterEach, describe, expect, it } from 'vitest';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildLlmsTxt, generateLlmsArtifacts, htmlToMarkdown, routeToMarkdownPath } from './generate-llms.mjs';

const tempDirs = [];

function makeTempDir() {
  const dir = mkdtempSync(join(tmpdir(), 'website-llms-test-'));
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  while (tempDirs.length > 0) {
    rmSync(tempDirs.pop(), { recursive: true, force: true });
  }
});

describe('generate-llms.mjs', () => {
  it('maps routes to clean .md paths consistently', () => {
    expect(routeToMarkdownPath('/')).toBe('index.md');
    expect(routeToMarkdownPath('/es/')).toBe('es/index.md');
    expect(routeToMarkdownPath('/es')).toBe('es/index.md');
    expect(routeToMarkdownPath('/agent-toolkit/')).toBe('agent-toolkit.md');
    expect(routeToMarkdownPath('/open-source')).toBe('open-source.md');
    expect(routeToMarkdownPath('/resources/')).toBe('resources.md');
    expect(routeToMarkdownPath('/resources/multi-agent-coding-setup/')).toBe('resources/multi-agent-coding-setup.md');
    expect(routeToMarkdownPath('/blog/hello-world/')).toBe('blog/hello-world.md');
    expect(routeToMarkdownPath('/about/index.html')).toBe('about.md');
  });

  it('builds a valid llmstxt.org v2.1 index with required sections and zero em/en-dashes', () => {
    const txt = buildLlmsTxt({
      '/resources/': [
        {
          route: '/resources/sample-guide/',
          title: 'Sample Guide \u2014 Tested',
          desc: 'Example guide \u2013 ready to use',
        },
      ],
    });

    expect(txt.startsWith('# Ulises Jeremias Cornejo Fandos\n')).toBe(true);
    expect(txt).toContain('\n> Personal engineering portfolio');
    expect(txt).toContain('https://www.ulises-jeremias.dev/llms-full.txt');
    for (const heading of [
      '## Home',
      '## Projects',
      '## Open Source',
      '## Agent Toolkit',
      '## Resources',
      '## Blog',
      '## Optional',
    ]) {
      expect(txt).toContain(heading);
    }
    expect(txt).toContain('https://www.ulises-jeremias.dev/resources/sample-guide.md');
    expect(txt).not.toMatch(/[\u2013\u2014]/);
  });

  it('converts HTML to clean Markdown without chrome and normalizes dashes', () => {
    const html = `
      <!doctype html>
      <html>
        <head><title>Test Page</title></head>
        <body>
          <header data-testid="site-header"><a href="/">Nav Link</a></header>
          <section class="section-hero">
            <h1>Hero Title \u2014 Part 1</h1>
            <p>Subtitle &ndash; concise summary.</p>
          </section>
          <main id="main-content">
            <p>Read <a href="/projects">all projects</a> and run <code>pnpm build</code>.</p>
            <ul><li>One</li><li>Two</li></ul>
            <pre><code class="language-bash">echo "hello"</code></pre>
            <table><tr><th>Tool</th><th>Role</th></tr><tr><td>Astro</td><td>SSG</td></tr></table>
            <script>window.evil = true;</script>
            <style>.x { color: red; }</style>
            <svg><circle /></svg>
            <button>Click me</button>
          </main>
          <div data-agent-docs-bar><span>For Agents</span></div>
          <footer data-testid="site-footer">Footer content</footer>
        </body>
      </html>
    `;

    const md = htmlToMarkdown(html, { route: '/test/', md: 'test.md' });
    expect(md).toContain('Source: https://www.ulises-jeremias.dev/test/');
    expect(md).toContain('Markdown: https://www.ulises-jeremias.dev/test.md');
    expect(md).toContain('# Hero Title - Part 1');
    expect(md).toContain('Subtitle - concise summary.');
    expect(md).toContain('[all projects](https://www.ulises-jeremias.dev/projects)');
    expect(md).toContain('`pnpm build`');
    expect(md).toContain('```bash\necho "hello"\n```');
    expect(md).toContain('| Tool | Role |');
    expect(md).not.toContain('Nav Link');
    expect(md).not.toContain('Footer content');
    expect(md).not.toContain('For Agents');
    expect(md).not.toContain('window.evil');
    expect(md).not.toContain('Click me');
    expect(md).not.toMatch(/[\u2013\u2014]/);
  });

  it('generates llms.txt, llms-full.txt, and .md mirrors for built HTML pages', () => {
    const dist = makeTempDir();
    mkdirSync(join(dist, 'resources', 'guide-a'), { recursive: true });
    mkdirSync(join(dist, 'es'), { recursive: true });

    writeFileSync(join(dist, 'index.html'), '<main><h1>Home</h1><p>Welcome \u2014 test.</p></main>');
    writeFileSync(join(dist, '404.html'), '<main><h1>404</h1></main>');
    writeFileSync(
      join(dist, 'resources', 'guide-a', 'index.html'),
      '<head><meta name="description" content="Guide A desc" /></head><main><h1>Guide A</h1><p>Details.</p></main>',
    );
    writeFileSync(join(dist, 'es', 'index.html'), '<main><h1>Inicio</h1><p>Bienvenido.</p></main>');

    const result = generateLlmsArtifacts(dist);
    expect(result.count).toBe(3);

    const llms = readFileSync(join(dist, 'llms.txt'), 'utf8');
    const full = readFileSync(join(dist, 'llms-full.txt'), 'utf8');
    const guide = readFileSync(join(dist, 'resources', 'guide-a.md'), 'utf8');
    const esHome = readFileSync(join(dist, 'es', 'index.md'), 'utf8');

    expect(llms).toContain('https://www.ulises-jeremias.dev/resources/guide-a.md');
    expect(llms).toContain('Guide A desc');
    expect(full).toContain('# Home');
    expect(full).toContain('# Guide A');
    expect(guide).toContain('# Guide A');
    expect(esHome).toContain('# Inicio');
    for (const content of [llms, full, guide, esHome]) {
      expect(content).not.toMatch(/[\u2013\u2014]/);
    }
  });
});
