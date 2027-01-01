#!/usr/bin/env node
/**
 * Build-time llmstxt.org v2.1 generator for ulises-jeremias/website.
 * Converts built Astro HTML pages under dist/ into clean Markdown mirrors,
 * /llms.txt, and /llms-full.txt so agent context never drifts from live pages.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

export const SITE_URL = 'https://www.ulises-jeremias.dev';

export const LLMS_SECTIONS = [
  {
    heading: 'Home',
    pages: [
      {
        route: '/',
        title: 'Digital Nest (Home)',
        desc: 'Living engineering portfolio of Ulises Jeremias across agentic runtimes, HorneroOS, Vulpi, Vlang Science, Agent Toolkit, Create Awesome, and NaNLABS',
      },
    ],
  },
  {
    heading: 'Projects',
    pages: [
      {
        route: '/projects/',
        title: 'Work & Ecosystem Atlas',
        desc: 'Directory of active software, maintained libraries, case studies, and canonical project websites',
      },
      {
        route: '/agentic/',
        title: 'Agentic Engineering & Veasel Code',
        desc: 'Agentic runtime architecture, Veasel Code, local-first workflows, and orchestration systems',
      },
      {
        route: '/hornero-os/',
        title: 'HorneroOS',
        desc: 'Arch Linux, Hyprland, and Quickshell developer workstation designed for reproducibility and craft',
      },
      {
        route: '/vulpi/',
        title: 'Vulpi',
        desc: 'Native desktop application framework built in V using web technologies without bundling Chromium',
      },
      {
        route: '/v/',
        title: 'V Language & Vlang Science',
        desc: 'V Core Team work, VSL, VTL, llama.v, scientific computing, and native tooling ecosystem',
      },
      {
        route: '/create-awesome/',
        title: 'Create Awesome',
        desc: 'Composable multi-language app scaffolding across Node.js, Python, V, and Rust',
      },
      {
        route: '/dotfiles/',
        title: 'Dotfiles & Workstation Setup',
        desc: 'Multi-host chezmoi dotfiles, shell ergonomics, dynamic theming, and reproducible Linux config',
      },
    ],
  },
  {
    heading: 'Open Source',
    pages: [
      {
        route: '/open-source/',
        title: 'Open Source Evidence Ledger',
        desc: 'Owned projects, maintained ecosystem libraries, organizations, and merged upstream contributions with repository provenance',
      },
    ],
  },
  {
    heading: 'Agent Toolkit',
    pages: [
      {
        route: '/agent-toolkit/',
        title: 'Agent Toolkit',
        desc: 'Portable skills, subagents, loops, and MCP integrations for multi-model coding agents',
      },
    ],
  },
  {
    heading: 'Resources',
    dynamicPrefix: '/resources/',
    pages: [
      {
        route: '/resources/',
        title: 'Free Technical Resource Library',
        desc: 'Standalone copy-paste-ready engineering blueprints grounded in shipped repositories across Veasel, Agent Toolkit, Vulpi, HorneroOS, Witty, and Vlang Science',
      },
    ],
  },
  {
    heading: 'Blog',
    dynamicPrefix: '/blog/',
    pages: [
      {
        route: '/blog/',
        title: 'Field Notes (Blog)',
        desc: 'Technical essays on agentic runtimes, Wayland desktop architecture, V scientific computing, and developer tooling',
      },
    ],
  },
  {
    heading: 'Experience, About & Community',
    pages: [
      {
        route: '/about/',
        title: 'About Ulises Jeremias',
        desc: 'Background, roles, La Plata roots, languages, and active engineering domains',
      },
      {
        route: '/nanlabs/',
        title: 'NaNLABS Architecture Practice',
        desc: 'Solutions Architect and Architecture Practice Leader work at NaNLABS',
      },
      {
        route: '/resume/',
        title: 'Resume / CV',
        desc: 'Career history, technical leadership, open-source stewardship, and education',
      },
      {
        route: '/community/',
        title: 'Community & Contribution Paths',
        desc: 'Shared Discord workshop, contribution guidelines, and open-source collaboration paths',
      },
      {
        route: '/sponsor/',
        title: 'Sponsorship & Partnerships',
        desc: 'Transparent GitHub Sponsors tiers, scoped technical partnerships, and independence principles',
      },
    ],
  },
];

export const OPTIONAL_LINKS = [
  {
    title: 'Spanish Home (/es/index.md)',
    url: `${SITE_URL}/es/index.md`,
    desc: 'Spanish mirror of the Digital Nest portfolio homepage',
  },
  {
    title: 'Spanish Projects (/es/projects.md)',
    url: `${SITE_URL}/es/projects.md`,
    desc: 'Spanish mirror of the Work & Ecosystem Atlas',
  },
  {
    title: 'Spanish Resources (/es/resources.md)',
    url: `${SITE_URL}/es/resources.md`,
    desc: 'Spanish mirror of the Free Technical Resource Library',
  },
  {
    title: 'Spanish Open Source (/es/open-source.md)',
    url: `${SITE_URL}/es/open-source.md`,
    desc: 'Spanish mirror of the Open Source Evidence Ledger',
  },
  {
    title: 'Spanish Agent Toolkit (/es/agent-toolkit.md)',
    url: `${SITE_URL}/es/agent-toolkit.md`,
    desc: 'Spanish mirror of the Agent Toolkit portal',
  },
  {
    title: 'Spanish About (/es/about.md)',
    url: `${SITE_URL}/es/about.md`,
    desc: 'Spanish mirror of the About page',
  },
  {
    title: 'GitHub',
    url: 'https://github.com/ulises-jeremias',
    desc: 'Source repositories, releases, and open-source activity',
  },
  {
    title: 'X (@ulisesjcf)',
    url: 'https://x.com/ulisesjcf',
    desc: 'Engineering notes and release updates',
  },
  {
    title: 'LinkedIn',
    url: 'https://www.linkedin.com/in/ulises-jeremias-cornejo-fandos',
    desc: 'Professional profile and career history',
  },
  {
    title: 'RSS Feed',
    url: `${SITE_URL}/rss.xml`,
    desc: 'Syndication feed for new field notes and technical blueprints',
  },
  {
    title: 'XML Sitemap',
    url: `${SITE_URL}/sitemap.xml`,
    desc: 'Complete XML sitemap for search crawlers',
  },
];

export function routeToMarkdownPath(route) {
  const clean = (route.split(/[?#]/, 1)[0] || '/').replace(/\/{2,}/g, '/');
  if (clean === '/' || clean === '') return 'index.md';
  if (clean === '/es' || clean === '/es/') return 'es/index.md';
  if (clean.endsWith('/index.html')) {
    const dir = clean.slice(0, -'/index.html'.length).replace(/^\/+/, '');
    return dir ? `${dir}.md` : 'index.md';
  }
  if (clean.endsWith('.html')) {
    return `${clean.slice(0, -'.html'.length).replace(/^\/+/, '')}.md`;
  }
  const trimmed = clean.replace(/^\/+|\/+$/g, '');
  return `${trimmed}.md`;
}

export function decodeEntities(input) {
  return input
    .replace(/&nbsp;/g, ' ')
    .replace(/&(?:mdash|ndash);/g, '-')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/[\u2013\u2014]/g, '-');
}

function normalizeDashes(input) {
  return input.replace(/[\u2013\u2014]/g, '-');
}

function stripTags(input) {
  return decodeEntities(input.replace(/<[^>]+>/g, ''))
    .replace(/\s+/g, ' ')
    .trim();
}

function inlineToMd(html) {
  let s = html;
  s = s.replace(/<span\b[^>]*class="[^"]*(?:sr-only|visually-hidden)[^"]*"[^>]*>[\s\S]*?<\/span>/gi, '');
  s = s.replace(/<a\b[^>]*class="[^"]*anchor-link[^"]*"[^>]*>[\s\S]*?<\/a>/gi, '');
  s = s.replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_, inner) => {
    const code = decodeEntities(inner.replace(/<[^>]+>/g, '')).trim();
    return code ? ` \`${code}\` ` : '';
  });
  s = s.replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, inner) => {
    const txt = stripTags(inner);
    return txt ? ` **${txt}** ` : '';
  });
  s = s.replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, inner) => {
    const txt = stripTags(inner);
    return txt ? ` *${txt}* ` : '';
  });
  s = s.replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, inner) => {
    const label = stripTags(inner);
    if (!label) return '';
    if (href.startsWith('#')) return ` ${label} `;
    const url = href.startsWith('/') ? `${SITE_URL}${href}` : href;
    return ` [${label}](${url}) `;
  });
  s = s.replace(/<[^>]+>/g, ' ');
  return decodeEntities(s)
    .replace(/[ \t]+/g, ' ')
    .trim();
}

function tableToMarkdown(tableHtml) {
  const rows = [];
  for (const trMatch of tableHtml.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const cells = [];
    for (const cMatch of trMatch[1].matchAll(/<(th|td)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
      const cell = inlineToMd(cMatch[2]).replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim();
      cells.push(cell);
    }
    if (cells.length > 0) rows.push(cells);
  }
  if (rows.length === 0) return '';
  const cols = Math.max(...rows.map((r) => r.length));
  const padRow = (r) => {
    const out = [...r];
    while (out.length < cols) out.push('');
    return `| ${out.join(' | ')} |`;
  };
  const lines = [padRow(rows[0]), `| ${Array(cols).fill('---').join(' | ')} |`];
  for (let i = 1; i < rows.length; i += 1) {
    lines.push(padRow(rows[i]));
  }
  return `\n\n${lines.join('\n')}\n\n`;
}

function stripElementByMarker(html, markerPattern) {
  let out = html;
  const startRegex = new RegExp(`<([a-z0-9]+)\\b[^>]*${markerPattern}[^>]*>`, 'i');
  while (true) {
    const match = startRegex.exec(out);
    if (!match) break;
    const tagName = match[1].toLowerCase();
    const openEnd = match.index + match[0].length;
    const tokenRegex = new RegExp(`<(\\/)?${tagName}\\b[^>]*>`, 'gi');
    tokenRegex.lastIndex = openEnd;
    let depth = 1;
    let closeEnd = out.length;
    while (depth > 0) {
      const next = tokenRegex.exec(out);
      if (!next) {
        closeEnd = out.length;
        break;
      }
      if (next[1] === '/') {
        depth -= 1;
        if (depth === 0) closeEnd = next.index + next[0].length;
      } else if (!next[0].endsWith('/>')) {
        depth += 1;
      }
    }
    out = out.slice(0, match.index) + out.slice(closeEnd);
  }
  return out;
}

function extractTitle(fullHtml) {
  const h1 = fullHtml.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  if (h1) {
    const text = stripTags(h1[1]);
    if (text) return text;
  }
  const titleTag = fullHtml.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  if (titleTag) return stripTags(titleTag[1]);
  return '';
}

function extractDescription(fullHtml) {
  const match = fullHtml.match(/<meta\b[^>]*name=["']description["'][^>]*content=["']([^"']+)["'][^>]*>/i);
  if (match) return decodeEntities(match[1]).trim();
  const reverse = fullHtml.match(/<meta\b[^>]*content=["']([^"']+)["'][^>]*name=["']description["'][^>]*>/i);
  return reverse ? decodeEntities(reverse[1]).trim() : '';
}

function extractHeroMarkdown(fullHtml) {
  const heroMatch = fullHtml.match(/<section\b[^>]*class="[^"]*section-hero[^"]*"[^>]*>([\s\S]*?)<\/section>/i);
  if (!heroMatch) return '';
  let hero = heroMatch[1];
  hero = hero.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  hero = hero.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
  hero = hero.replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, '');
  return hero;
}

export function htmlToMarkdown(fullHtml, pageMeta) {
  const mainMatch = fullHtml.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const heroHtml = mainMatch && !/<h1\b/i.test(mainMatch[1]) ? extractHeroMarkdown(fullHtml) : '';
  let body = mainMatch ? `${heroHtml}\n${mainMatch[1]}` : fullHtml;

  // Strip chrome, interactive widgets, and non-content elements
  body = body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  body = body.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
  body = body.replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, '');
  body = body.replace(/<canvas\b[^>]*>[\s\S]*?<\/canvas>/gi, '');
  body = body.replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, '');
  body = stripElementByMarker(body, 'data-agent-docs-bar');
  body = stripElementByMarker(body, 'data-testid="site-header"');
  body = stripElementByMarker(body, 'data-testid="site-footer"');
  body = body.replace(/<header\b[^>]*class="[^"]*site-header[^"]*"[^>]*>[\s\S]*?<\/header>/gi, '');
  body = body.replace(/<footer\b[^>]*class="[^"]*site-footer[^"]*"[^>]*>[\s\S]*?<\/footer>/gi, '');
  body = body.replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/gi, '');
  body = stripElementByMarker(body, 'class="[^"]*(?:sr-only|visually-hidden)[^"]*"');
  body = body.replace(/<button\b[^>]*>[\s\S]*?<\/button>/gi, '');
  body = body.replace(/<select\b[^>]*>[\s\S]*?<\/select>/gi, '');
  body = body.replace(/<input\b[^>]*>/gi, '');
  body = body.replace(/<label\b[^>]*>[\s\S]*?<\/label>/gi, '');

  // Protect <pre><code> blocks with language detection
  const codeBlocks = [];
  body = body.replace(/<pre\b[^>]*>\s*<code\b([^>]*)>([\s\S]*?)<\/code>\s*<\/pre>/gi, (_, attrs, inner) => {
    const langMatch = attrs.match(/(?:language-|data-language=")([a-z0-9_+-]+)/i);
    const lang = langMatch ? langMatch[1] : '';
    const code = decodeEntities(inner.replace(/<[^>]+>/g, '')).replace(/\n$/, '');
    if (!code.trim()) return '';
    const idx = codeBlocks.length;
    codeBlocks.push(`\n\n\`\`\`${lang}\n${code}\n\`\`\`\n\n`);
    return `@@CODEBLOCK_${idx}@@`;
  });

  // Protect tables
  body = body.replace(/<table\b[^>]*>[\s\S]*?<\/table>/gi, (tbl) => {
    const mdTbl = tableToMarkdown(tbl);
    if (!mdTbl) return '';
    const idx = codeBlocks.length;
    codeBlocks.push(mdTbl);
    return `@@CODEBLOCK_${idx}@@`;
  });

  // Headings
  for (const level of [1, 2, 3, 4, 5, 6]) {
    const re = new RegExp(`<h${level}\\b[^>]*>([\\s\\S]*?)<\\/h${level}>`, 'gi');
    const hashes = '#'.repeat(level);
    body = body.replace(re, (_, inner) => {
      const txt = stripTags(inner);
      return txt ? `\n\n${hashes} ${txt}\n\n` : '';
    });
  }

  // Block quotes, lists, paragraphs, definition lists
  body = body.replace(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/gi, (_, inner) => {
    const md = inlineToMd(inner);
    if (!md) return '';
    return `\n\n${md
      .split('\n')
      .map((l) => `> ${l}`)
      .join('\n')}\n\n`;
  });
  body = body.replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (_, inner) => {
    const md = inlineToMd(inner);
    return md ? `\n- ${md}` : '';
  });
  body = body.replace(/<\/(?:ul|ol)>/gi, '\n\n');
  body = body.replace(/<p\b[^>]*>([\s\S]*?)<\/p>/gi, (_, inner) => {
    const md = inlineToMd(inner);
    return md ? `\n\n${md}\n\n` : '';
  });
  body = body.replace(/<dt\b[^>]*>([\s\S]*?)<\/dt>/gi, (_, inner) => {
    const md = inlineToMd(inner);
    return md ? `\n\n**${md}**` : '';
  });
  body = body.replace(/<dd\b[^>]*>([\s\S]*?)<\/dd>/gi, (_, inner) => {
    const md = inlineToMd(inner);
    return md ? `\n${md}\n` : '';
  });
  body = body.replace(/<br\s*\/?>/gi, '\n');

  // Preserve standalone links outside <p>/<li>
  body = body.replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, inner) => {
    const label = stripTags(inner);
    if (!label || href.startsWith('#')) return label ? ` ${label} ` : '';
    const url = href.startsWith('/') ? `${SITE_URL}${href}` : href;
    return ` [${label}](${url}) `;
  });

  // Strip remaining HTML tags
  body = body.replace(/<[^>]+>/g, '\n');
  body = decodeEntities(body);

  // Restore code blocks and tables
  body = body.replace(/@@CODEBLOCK_(\d+)@@/g, (_, idx) => codeBlocks[Number(idx)] || '');

  const cleanedLines = body
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/g, '').replace(/^ {2,}(?=[-#|>])/g, ''))
    .filter((line, i, arr) => !(line === '' && arr[i - 1] === ''));

  const normalized = normalizeDashes(
    cleanedLines
      .join('\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim(),
  );

  const mdRel = pageMeta.md ?? routeToMarkdownPath(pageMeta.route);
  const headerLines = [
    `Source: ${SITE_URL}${pageMeta.route}`,
    `Markdown: ${SITE_URL}/${mdRel}`,
    `Index: ${SITE_URL}/llms.txt`,
  ];

  return `${headerLines.join('\n')}\n\n${normalized}\n`;
}

function walkHtmlFiles(dir, baseDir = dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtmlFiles(full, baseDir));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      const rel = path.relative(baseDir, full).replace(/\\/g, '/');
      if (rel === '404.html') continue;
      results.push({ rel, full });
    }
  }
  return results.sort((a, b) => a.rel.localeCompare(b.rel));
}

function htmlRelToRoute(rel) {
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'index.html'.length)}`;
  return `/${rel}`;
}

export function buildLlmsTxt(dynamicEntriesByPrefix = {}) {
  const lines = [
    '# Ulises Jeremias Cornejo Fandos',
    '',
    '> Personal engineering portfolio (Digital Nest) of Ulises Jeremias Cornejo Fandos: Solutions Architect and Architecture Practice Leader at NaNLABS, V Core Team member, and creator of Veasel Code, HorneroOS, Vulpi, Vlang Science, Agent Toolkit, and Create Awesome.',
    '',
    'Every page on ulises-jeremias.dev is available for humans (HTML) and AI agents (clean Markdown `.md` mirrors without navigation or UI chrome). Start with the curated index below, or load the consolidated English context file when your context window allows it.',
    '',
    `- Full single-file English context: [llms-full.txt](${SITE_URL}/llms-full.txt)`,
    `- Free technical blueprints: [Resources](${SITE_URL}/resources.md)`,
    '',
  ];

  for (const section of LLMS_SECTIONS) {
    lines.push(`## ${section.heading}`);
    lines.push('');
    const entries = [...section.pages];
    if (section.dynamicPrefix && dynamicEntriesByPrefix[section.dynamicPrefix]) {
      entries.push(...dynamicEntriesByPrefix[section.dynamicPrefix]);
    }
    for (const page of entries) {
      const mdPath = routeToMarkdownPath(page.route);
      lines.push(`- [${normalizeDashes(page.title)}](${SITE_URL}/${mdPath}): ${normalizeDashes(page.desc)}`);
    }
    lines.push('');
  }

  lines.push('## Optional');
  lines.push('');
  for (const opt of OPTIONAL_LINKS) {
    lines.push(`- [${normalizeDashes(opt.title)}](${opt.url}): ${normalizeDashes(opt.desc)}`);
  }
  lines.push('');

  return normalizeDashes(lines.join('\n'));
}

export function generateLlmsArtifacts(distDir) {
  if (!fs.existsSync(distDir)) {
    throw new Error(`dist directory not found: ${distDir}`);
  }

  const htmlFiles = walkHtmlFiles(distDir);
  const mirrorsByRoute = new Map();
  const dynamicEntriesByPrefix = {
    '/resources/': [],
    '/blog/': [],
  };

  let count = 0;
  for (const file of htmlFiles) {
    const route = htmlRelToRoute(file.rel);
    const mdRel = routeToMarkdownPath(route);
    const html = fs.readFileSync(file.full, 'utf8');
    const md = htmlToMarkdown(html, { route, md: mdRel });
    const outPath = path.join(distDir, mdRel);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, md, 'utf8');
    mirrorsByRoute.set(route, { md, mdRel, html });
    count += 1;

    if (route.startsWith('/resources/') && route !== '/resources/') {
      dynamicEntriesByPrefix['/resources/'].push({
        route,
        title: extractTitle(html) || route,
        desc: extractDescription(html) || 'Standalone technical blueprint',
      });
    } else if (route.startsWith('/blog/') && route !== '/blog/') {
      dynamicEntriesByPrefix['/blog/'].push({
        route,
        title: extractTitle(html) || route,
        desc: extractDescription(html) || 'Technical field note',
      });
    }
  }

  const fullParts = [
    '# Ulises Jeremias Cornejo Fandos (Full Documentation Context)',
    '',
    '> Consolidated English Markdown context for ulises-jeremias.dev covering portfolio worlds, open-source evidence, Agent Toolkit, and standalone technical blueprints.',
    '',
    `Canonical index: ${SITE_URL}/llms.txt`,
    '',
  ];

  for (const section of LLMS_SECTIONS) {
    const entries = [...section.pages];
    if (section.dynamicPrefix && dynamicEntriesByPrefix[section.dynamicPrefix]) {
      entries.push(...dynamicEntriesByPrefix[section.dynamicPrefix]);
    }
    for (const page of entries) {
      const mirror = mirrorsByRoute.get(page.route);
      if (!mirror) continue;
      fullParts.push('---\n');
      fullParts.push(mirror.md);
    }
  }

  const llmsTxt = buildLlmsTxt(dynamicEntriesByPrefix);
  const llmsFullTxt = normalizeDashes(fullParts.join('\n'));
  fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsTxt, 'utf8');
  fs.writeFileSync(path.join(distDir, 'llms-full.txt'), llmsFullTxt, 'utf8');

  return { count, llmsTxtBytes: Buffer.byteLength(llmsTxt, 'utf8') };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const distDir = path.resolve(REPO_ROOT, process.argv[2] || 'dist');
  const { count } = generateLlmsArtifacts(distDir);
  console.log(
    `Generated llms.txt, llms-full.txt, and ${count} clean Markdown mirrors in ${path.relative(REPO_ROOT, distDir)}/`,
  );
}
