#!/usr/bin/env node
/**
 * Build-time / scheduled living portfolio ecosystem snapshot refresher.
 *
 * Fetches verified public GitHub repository metadata and latest release tags
 * across all featured ecosystems, validates the output shape, and writes
 * `src/data/generated/ecosystem-snapshots.json`.
 *
 * Graceful fallback: if GITHUB_TOKEN / GH_TOKEN is absent or GitHub is
 * unreachable, existing committed snapshot data is preserved and exit code is 0.
 *
 * Usage: pnpm data:ecosystems:refresh
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const snapshotPath = resolve(root, 'src/data/generated/ecosystem-snapshots.json');

const GITHUB_API = 'https://api.github.com';
const USER_AGENT = 'digital-nest-ecosystem-refresh/1.0 (+https://www.ulises-jeremias.dev)';

const TRACKED_REPOS = [
  { id: 'veasel', repo: 'veasel-labs/veasel', ecosystem: 'veasel-agentic' },
  { id: 'agent-toolkit', repo: 'ulises-jeremias/agent-toolkit', ecosystem: 'veasel-agentic' },
  { id: 'hornero-os', repo: 'HorneroOS/hornero', ecosystem: 'hornero' },
  { id: 'hornero-shell', repo: 'HorneroOS/shell', ecosystem: 'hornero' },
  { id: 'hornero-config', repo: 'ulises-jeremias/dotfiles', ecosystem: 'hornero' },
  { id: 'vulpi', repo: 'vulpi-apps/vulpi', ecosystem: 'vulpi' },
  { id: 'vsl', repo: 'vlang-science/vsl', ecosystem: 'v-science' },
  { id: 'vtl', repo: 'vlang-science/vtl', ecosystem: 'v-science' },
  { id: 'vlang-science-studio', repo: 'vlang-science/studio', ecosystem: 'v-science' },
  { id: 'langchainv', repo: 'vlang-science/langchainv', ecosystem: 'v-science' },
  { id: 'vql', repo: 'vlang-science/vql', ecosystem: 'v-science' },
  { id: 'vpqc', repo: 'vlang-science/vpqc', ecosystem: 'v-science' },
  { id: 'vdl', repo: 'vlang-science/vdl', ecosystem: 'v-science' },
  { id: 'vsciml', repo: 'vlang-science/vsciml', ecosystem: 'v-science' },
  { id: 'vsim', repo: 'vlang-science/vsim', ecosystem: 'v-science' },
  { id: 'science-mcp', repo: 'vlang-science/science-mcp', ecosystem: 'v-science' },
  { id: 'llama-v', repo: 'vlang-science/llama.v', ecosystem: 'v-science' },
  { id: 'rxv', repo: 'ulises-jeremias/rxv', ecosystem: 'v-science' },
  { id: 'setup-v', repo: 'vlang/setup-v', ecosystem: 'v-science' },
  { id: 'create-node-app', repo: 'Create-Node-App/create-node-app', ecosystem: 'create-awesome' },
  { id: 'create-python-app', repo: 'Create-Python-App/create-python-app', ecosystem: 'create-awesome' },
  { id: 'create-vlang-app', repo: 'Create-Vlang-App/create-vlang-app', ecosystem: 'create-awesome' },
  { id: 'create-rust-app', repo: 'Create-Rust-App/create-rust-app', ecosystem: 'create-awesome' },
  { id: 'nanlabs-awesome-nan', repo: 'nanlabs/awesome-nan', ecosystem: 'nanlabs' },
  { id: 'nanlabs-devops-reference', repo: 'nanlabs/devops-reference', ecosystem: 'nanlabs' },
  { id: 'nanlabs-terraform-aws-starter', repo: 'nanlabs/terraform-aws-starter', ecosystem: 'nanlabs' },
  { id: 'nanlabs-terraform-aws-modules', repo: 'nanlabs/terraform-aws-modules', ecosystem: 'nanlabs' },
  { id: 'nanlabs-agent-toolkit', repo: 'nanlabs/agent-toolkit', ecosystem: 'nanlabs' },
  { id: 'nanlabs-data-ai-reference', repo: 'nanlabs/data-ai-reference', ecosystem: 'nanlabs' },
  { id: 'nanlabs-glue-etl', repo: 'nanlabs/aws-glue-etl-boilerplate', ecosystem: 'nanlabs' },
  { id: 'nanlabs-frontend-reference', repo: 'nanlabs/frontend-reference', ecosystem: 'nanlabs' },
  { id: 'nanlabs-backend-reference', repo: 'nanlabs/backend-reference', ecosystem: 'nanlabs' },
  { id: 'kestrel', repo: 'ulises-jeremias/kestrel', ecosystem: 'emerging' },
  { id: 'witty', repo: 'witty-terminal/witty', ecosystem: 'emerging' },
  { id: 'recoil-devtools', repo: 'ulises-jeremias/recoil-devtools', ecosystem: 'emerging' },
  { id: 'vgura', repo: 'gura-conf/vgura', ecosystem: 'emerging' },
  { id: 'unlp-accesible', repo: 'UNLP-Accesible/unlp-accesible', ecosystem: 'emerging' },
];

const RETIRED_HOMEPAGES = new Set(['https://ulises-jeremias.github.io/dotfiles']);

function sanitizeHomepage(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed || RETIRED_HOMEPAGES.has(trimmed)) return null;
  return raw.trim();
}

function loadExisting() {
  if (!existsSync(snapshotPath)) return null;
  try {
    return JSON.parse(readFileSync(snapshotPath, 'utf8'));
  } catch {
    return null;
  }
}

async function ghJson(url, token) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': USER_AGENT,
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(url, { headers });
  if (!res.ok) return null;
  return res.json();
}

async function fetchRepoSnapshot(entry, token) {
  const repoData = await ghJson(`${GITHUB_API}/repos/${entry.repo}`, token);
  if (!repoData || repoData.private) return null;

  let latestRelease = null;
  let releaseDate = null;
  let releaseUrl = null;
  let isPrerelease = false;

  const releases = await ghJson(`${GITHUB_API}/repos/${entry.repo}/releases?per_page=15`, token);
  const published = Array.isArray(releases)
    ? releases.find((r) => r && !r.draft && r.tag_name && !String(r.html_url || '').includes('untagged-'))
    : null;
  if (published) {
    latestRelease = published.tag_name;
    releaseDate = (published.published_at || published.created_at || '').slice(0, 10) || null;
    releaseUrl = published.html_url || null;
    isPrerelease = Boolean(published.prerelease);
  } else {
    const tags = await ghJson(`${GITHUB_API}/repos/${entry.repo}/tags?per_page=1`, token);
    if (Array.isArray(tags) && tags.length > 0 && tags[0]?.name) {
      latestRelease = tags[0].name;
      releaseUrl = `https://github.com/${repoData.full_name}/releases/tag/${encodeURIComponent(tags[0].name)}`;
    }
  }

  return {
    id: entry.id,
    repo: repoData.full_name,
    ecosystem: entry.ecosystem,
    language: repoData.language || null,
    license: repoData.license?.spdx_id || null,
    stars: typeof repoData.stargazers_count === 'number' ? repoData.stargazers_count : 0,
    archived: Boolean(repoData.archived),
    pushedAt: typeof repoData.pushed_at === 'string' ? repoData.pushed_at.slice(0, 10) : null,
    homepage: sanitizeHomepage(repoData.homepage),
    latestRelease,
    releaseDate,
    releaseUrl,
    isPrerelease,
    verifiedAt: new Date().toISOString().slice(0, 10),
  };
}

async function main() {
  const existing = loadExisting();
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';

  if (!token && existing) {
    console.warn('[data:ecosystems:refresh] No GITHUB_TOKEN/GH_TOKEN; preserving existing committed snapshot.');
    process.exit(0);
  }

  const prevById = new Map((existing?.repos || []).map((r) => [r.id, r]));
  const repos = [];
  let refreshedCount = 0;
  let failedCount = 0;

  for (const entry of TRACKED_REPOS) {
    try {
      const snap = await fetchRepoSnapshot(entry, token);
      if (snap) {
        repos.push(snap);
        refreshedCount += 1;
      } else if (prevById.has(entry.id)) {
        repos.push(prevById.get(entry.id));
        failedCount += 1;
      } else {
        failedCount += 1;
      }
    } catch {
      if (prevById.has(entry.id)) repos.push(prevById.get(entry.id));
      failedCount += 1;
    }
  }

  if (repos.length === 0 && existing) {
    console.warn('[data:ecosystems:refresh] API unavailable; keeping previous snapshot.');
    process.exit(0);
  }

  const payload = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    generator: 'scripts/refresh-ecosystems.mjs',
    mode: failedCount === 0 ? 'live-refresh' : 'partial-refresh',
    refreshedCount,
    totalTracked: TRACKED_REPOS.length,
    repos,
  };

  mkdirSync(dirname(snapshotPath), { recursive: true });
  writeFileSync(snapshotPath, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  console.log(
    `[data:ecosystems:refresh] Wrote ${snapshotPath} (${refreshedCount}/${TRACKED_REPOS.length} repos refreshed)`,
  );
}

main().catch((err) => {
  if (existsSync(snapshotPath)) {
    console.warn(`[data:ecosystems:refresh] Error (${err.message}); preserving existing snapshot.`);
    process.exit(0);
  }
  console.error(`[data:ecosystems:refresh] CRITICAL: ${err.message}`);
  process.exit(1);
});
