import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { pathToFileURL } from 'node:url';

export const FORBIDDEN_RETIRED_URLS = [
  'ulises-jeremias.github.io/dotfiles',
  'create-awesome-rust-app.vercel.app',
  'ulises-jeremias/create-react-webpack-app',
  'github.com/vlang/vsl',
  'github.com/vlang/vtl',
];

const DEFAULT_SELF_HOST_RE = /^https:\/\/(?:www\.)?ulises-jeremias\.dev(?:\/|$)/i;
const DEFAULT_USER_AGENT = 'Mozilla/5.0 (compatible; ulises-jeremias-website-link-check/1.0)';

async function collectHtmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectHtmlFiles(fullPath)));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      files.push(fullPath);
    }
  }

  return files.sort();
}

export async function loadLycheeExcludes(lycheePath = path.join(process.cwd(), 'lychee.toml')) {
  if (!existsSync(lycheePath)) return [];
  const raw = await readFile(lycheePath, 'utf8');
  const match = raw.match(/exclude\s*=\s*\[([\s\S]*?)\]/);
  if (!match) return [];

  const patterns = [];
  const stringRe = /'([^']*)'|"([^"]*)"/g;
  for (const item of match[1].matchAll(stringRe)) {
    const pattern = item[1] ?? item[2];
    if (pattern) patterns.push(new RegExp(pattern, 'i'));
  }
  return patterns;
}

export async function scanDistHtml(distDir = path.join(process.cwd(), 'dist'), options = {}) {
  const { includeSelfHost = false } = options;
  const htmlFiles = await collectHtmlFiles(distDir);
  const retiredMatches = [];
  const outboundUrls = new Map();
  const anchorHrefRe = /<a\b[^>]*\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;

  for (const file of htmlFiles) {
    const relPath = path.relative(distDir, file);
    const html = await readFile(file, 'utf8');

    for (const retired of FORBIDDEN_RETIRED_URLS) {
      if (html.includes(retired)) {
        retiredMatches.push({ file: relPath, pattern: retired });
      }
    }

    for (const match of html.matchAll(anchorHrefRe)) {
      const rawHref = (match[1] ?? match[2] ?? '').trim().replaceAll('&amp;', '&');
      if (!rawHref.startsWith('https://')) continue;

      const cleanUrl = rawHref.split('#')[0];
      if (!includeSelfHost && DEFAULT_SELF_HOST_RE.test(cleanUrl)) continue;

      if (!outboundUrls.has(cleanUrl)) outboundUrls.set(cleanUrl, new Set());
      outboundUrls.get(cleanUrl).add(relPath);
    }
  }

  return { htmlFiles, retiredMatches, outboundUrls };
}

async function probeUrl(url, timeoutMs) {
  const attempt = async (targetUrl, method) => {
    const response = await fetch(targetUrl, {
      method,
      redirect: 'follow',
      signal: AbortSignal.timeout(timeoutMs),
      headers: {
        'user-agent': DEFAULT_USER_AGENT,
        accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      },
    });
    // Drain body on GET to avoid leaking sockets.
    if (method === 'GET') {
      await response.body?.cancel().catch(() => {});
    }
    return { status: response.status, cfMitigated: response.headers.get('cf-mitigated') };
  };

  let res = await attempt(url, 'HEAD');
  if (res.status === 403 || res.status === 405 || res.status === 406 || res.status === 501) {
    res = await attempt(url, 'GET');
  }
  if (res.status === 403 && res.cfMitigated === 'challenge') {
    const npmMatch = url.match(/^https:\/\/(?:www\.)?npmjs\.com\/package\/([^/?#]+(?:\/[^/?#]+)?)/i);
    if (npmMatch) {
      const registryRes = await attempt(`https://registry.npmjs.org/${npmMatch[1]}`, 'HEAD');
      return registryRes.status;
    }
  }
  if (res.status === 429 || res.status >= 500) {
    await new Promise((resolve) => setTimeout(resolve, 750));
    res = await attempt(url, 'GET');
  }
  return res.status;
}

export async function verifyOutboundUrls(outboundUrls, options = {}) {
  const { excludes = [], concurrency = 8, timeoutMs = 15_000 } = options;
  const entries = [...outboundUrls.entries()].filter(([url]) => !excludes.some((re) => re.test(url)));
  const skipped = [...outboundUrls.keys()].filter((url) => excludes.some((re) => re.test(url)));
  const results = [];
  let cursor = 0;

  const workers = Array.from({ length: Math.min(concurrency, entries.length || 1) }, async () => {
    while (cursor < entries.length) {
      const idx = cursor;
      cursor += 1;
      const [url, sources] = entries[idx];
      try {
        const status = await probeUrl(url, timeoutMs);
        results.push({
          url,
          status,
          ok: status >= 200 && status < 400,
          sources: [...sources],
        });
      } catch (error) {
        results.push({
          url,
          status: 0,
          ok: false,
          error: error instanceof Error ? error.message : String(error),
          sources: [...sources],
        });
      }
    }
  });

  await Promise.all(workers);
  return {
    checked: results.length,
    skipped,
    failures: results.filter((item) => !item.ok),
    results,
  };
}

async function main() {
  const root = process.cwd();
  const distDir = path.join(root, 'dist');
  const offline = process.argv.includes('--offline');

  if (!existsSync(distDir)) {
    throw new Error('dist/ directory not found. Run `pnpm build` first.');
  }

  const { htmlFiles, retiredMatches, outboundUrls } = await scanDistHtml(distDir);
  if (retiredMatches.length > 0) {
    console.error('Retired 404 URLs found in built HTML:');
    for (const item of retiredMatches) {
      console.error(`  - ${item.pattern} in ${item.file}`);
    }
    process.exitCode = 1;
    return;
  }

  console.log(
    `Scanned ${htmlFiles.length} built HTML files: 0 retired URLs, ${outboundUrls.size} unique outbound https:// URLs.`,
  );

  if (offline) return;

  const excludes = await loadLycheeExcludes(path.join(root, 'lychee.toml'));
  const verification = await verifyOutboundUrls(outboundUrls, { excludes });
  console.log(
    `Verified ${verification.checked} outbound URLs (${verification.skipped.length} excluded by lychee.toml).`,
  );

  if (verification.failures.length > 0) {
    console.error('Broken outbound URLs:');
    for (const failure of verification.failures) {
      const reason = failure.error ? failure.error : `HTTP ${failure.status}`;
      console.error(`  - ${failure.url} → ${reason} (found in: ${failure.sources.slice(0, 3).join(', ')})`);
    }
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
