---
title: 'The Multi-Agent Coding Setup: Running Claude Code, Codex, Cursor, OpenCode, and Muse Together'
summary: 'A reproducible multi-provider engineering workflow combining Veasel Code, Agent Toolkit, explicit permission modes, manifest-driven project config, and bring-your-own-subscription tooling.'
description: 'How to run Claude Code, OpenAI Codex, Cursor, OpenCode, and Muse side by side using Veasel Code and Agent Toolkit without duplicating prompts, skills, or safety rules.'
category: 'agentic-workflows'
ecosystems:
  - 'Veasel Labs'
  - 'Agent Toolkit'
tags:
  - 'multi-agent'
  - 'veasel'
  - 'agent-toolkit'
  - 'claude-code'
  - 'codex'
  - 'cursor'
  - 'opencode'
pubDate: 2026-12-29
lastVerified: '2026-12-29'
readingTimeMinutes: 11
difficulty: 'intermediate'
order: 1
accent: '#f5a623'
canonicalUtmCampaign: 'multi-agent-coding-setup'
sourceRepos:
  - label: 'veasel-labs/veasel'
    url: 'https://github.com/veasel-labs/veasel'
    ref: 'v0.172.2-next.0'
  - label: 'ulises-jeremias/agent-toolkit'
    url: 'https://github.com/ulises-jeremias/agent-toolkit'
    ref: 'v1.53.0'
  - label: 'Veasel Code Live Try Page'
    url: 'https://www.veasel.dev/try/?utm_source=ulises-jeremias-dev&utm_medium=resource-library&utm_campaign=multi-agent-coding-setup'
    ref: 'public preview'
relatedSlugs:
  - 'production-mcp-and-context-engineering'
  - 'arch-hyprland-quickshell-workstation'
relatedProjectPaths:
  - '/agentic'
  - '/agent-toolkit'
ogImage: '/social/resources.jpg'
ogImageAlt: 'The Multi-Agent Coding Setup technical blueprint'
lang: 'en'
draft: false
---

## Why a two-plane setup beats vendor lock-in

Most teams hit the same ceiling once they run more than one coding agent: rules drift across `.cursorrules`, `CLAUDE.md`, `AGENTS.md`, and ad-hoc MCP configs, while session history stays trapped inside a single vendor app.

The clean fix is to separate two planes:

1. **Execution and supervision plane ([Veasel Code](https://www.veasel.dev/try/?utm_source=ulises-jeremias-dev&utm_medium=resource-library&utm_campaign=multi-agent-coding-setup))**: A local-first V daemon backed by SQLite WAL state, git worktree isolation, 3-OS fail-closed sandboxes, a Vulpi native desktop app, and an OpenTUI terminal cockpit. It orchestrates providers you already pay for (bring-your-own-subscription or API key) under one permission model.
2. **Portable capability plane ([Agent Toolkit](https://www.agent-toolkit.io/?utm_source=ulises-jeremias-dev&utm_medium=resource-library&utm_campaign=multi-agent-coding-setup))**: One source repository of `SKILL.md` playbooks, agent personas, loop definitions, and MCP templates (`130` skills, `26` agent personas, `11` loops, and `16` MCP templates as of `v1.53.0`) that compiles cleanly into 10 coding harnesses including Claude Code, Codex, Cursor, OpenCode, and Muse.

> **Verification scope (2026-12-29):** Version numbers and counts match `veasel-labs/veasel` (`v0.172.2-next.0`) and `ulises-jeremias/agent-toolkit` (`v1.53.0`). Always run `--help` against your installed CLI version before automating flags in CI.

## Step 1: Install the runtime and portable capability CLI

Install Agent Toolkit first so your skills, hooks, and MCP definitions are versioned independently of whichever model or IDE leads next quarter.

```bash
# 1. Install Agent Toolkit (v1.53.0+) via pipx or uv
uv tool install git+https://github.com/ulises-jeremias/agent-toolkit.git
# Or inspect the repository directly before installing
git clone https://github.com/ulises-jeremias/agent-toolkit.git
cd agent-toolkit && agent-toolkit doctor

# 2. Fetch Veasel Code (native V binary, MIT licensed)
# Follow the OS-specific install steps on https://www.veasel.dev/try/
veasel --version
```

Verify your local provider CLIs and auth state without leaking API keys into project files:

```bash
# Check which provider CLIs are reachable on PATH
for bin in claude codex opencode cursor; do
  command -v "$bin" >/dev/null 2>&1 && echo "found: $bin" || echo "missing: $bin"
done

# Inspect toolkit target detection across installed harnesses
agent-toolkit inventory
```

## Step 2: Standardize permission modes (`plan`, `ask`, `accept-edits`)

Running five agents without consistent approval semantics leads to accidental file edits or stalled automation. Map every session to one of three explicit permission modes:

| Mode           | File reads & search | File writes & patches          | Shell execution                            | Best used for                                  |
| -------------- | ------------------- | ------------------------------ | ------------------------------------------ | ---------------------------------------------- |
| `plan`         | Allowed             | Blocked                        | Read-only inspection only                  | Architecture discovery, PR audits, migrations  |
| `ask`          | Allowed             | Prompt per patch               | Prompt per command                         | Unfamiliar repos, security-sensitive changes   |
| `accept-edits` | Allowed             | Auto-approved inside workspace | Prompt for destructive or network commands | Fast iteration inside an isolated git worktree |

A practical rule of thumb: start every cross-cutting task in `plan` mode, review the diff plan, and only promote to `accept-edits` inside a dedicated git worktree (`git worktree add ../wt-feature -b feat/my-change`).

## Step 3: Use a manifest-driven project config

Instead of scattering per-tool dotfiles across every repository, keep a single declarative manifest at the repo root that documents provider preferences, allowed verification commands, and skill bundles.

```toml
# .veasel/project.toml (example manifest-driven workspace layout)
[project]
name = "service-api"
default_branch = "main"
worktree_isolation = true

[permissions]
default_mode = "plan"
allow_read_commands = [
  "git status",
  "git diff",
  "pnpm test",
  "pnpm type-check",
]
deny_patterns = [
  "rm -rf /",
  "git push --force",
  "curl * | sh",
]

[providers]
# Bring-your-own-subscription routing by task role
planner = "claude-code"
implementer = "codex"
reviewer = "opencode"
fast_triage = "muse"
ide_companion = "cursor"

[capabilities]
# Synced from ulises-jeremias/agent-toolkit
skills = [
  "deep-review",
  "development-workflow",
  "threat-modeling",
]
```

## Step 4: Compile portable skills across all five tools

Once your team maintains skills in one canonical directory, deploy them across Claude Code, Codex, Cursor, OpenCode, and Muse in one repeatable step instead of hand-copying markdown files.

```bash
# Inspect which harnesses will receive symlinks or rendered rules
agent-toolkit deploy --dry-run

# Deploy skills, personas, and MCP templates to installed targets
agent-toolkit deploy

# Audit that deployed files have not drifted from the canonical source
agent-toolkit status
```

Keeping `AGENTS.md` as the repository-local contract ensures every tool reads the same build, lint, test, and guardrail instructions regardless of which provider executes the turn.

## Step 5: Bring-your-own-subscription multi-agent routing

You do not need a single mega-subscription or a proxy billing layer to benefit from model diversity. Use a role-based handoff loop across tools you already subscribe to:

```bash
# 1. Isolate the feature branch in its own worktree
git worktree add ../wt-auth-refactor -b refactor/auth-guards main
cd ../wt-auth-refactor

# 2. Run planning and edge-case discovery in plan mode
# (Claude Code or Veasel Focus Studio in plan mode)

# 3. Implement the scoped change inside the isolated worktree
# (Codex or Cursor in accept-edits mode with deterministic tests)

# 4. Run an independent cross-provider review against the real git diff
git diff main...HEAD > /tmp/review.patch
# Feed /tmp/review.patch to a second provider (for example OpenCode or Muse)
# strictly in read-only plan mode to catch blind spots.
```

### Why cross-provider review matters

The model that writes a patch tends to rationalize its own assumptions. Reviewing the committed diff with a different provider in read-only `plan` mode catches missing edge cases, unverified claims, and accidental scope creep before the pull request ever reaches human reviewers.

## Honest caveats and operational limits

- **Worktree disk overhead:** Multi-agent worktrees duplicate build caches (`node_modules`, `target/`, `.venv`) unless your package manager uses a shared content-addressable store like `pnpm` or `uv`.
- **Context budgets still apply:** Deploying all `130` skills globally bloats prompt discovery. Curate 3 to 8 domain-relevant skills per repository manifest.
- **Sandbox boundaries vary by OS:** Veasel uses Bubblewrap on Linux, Seatbelt on macOS, and AppContainer on Windows. Always test your sandbox policy against real build scripts before running unattended loops.
- **No magic orchestration:** Multi-agent workflows amplify clear specifications and deterministic tests; they also amplify vague prompts if you skip the `plan` gate.

## Next steps

- Inspect the live runtime preview and install guide at [veasel.dev/try](https://www.veasel.dev/try/?utm_source=ulises-jeremias-dev&utm_medium=resource-library&utm_campaign=multi-agent-coding-setup).
- Browse the portable capability catalog at [agent-toolkit.io](https://www.agent-toolkit.io/?utm_source=ulises-jeremias-dev&utm_medium=resource-library&utm_campaign=multi-agent-coding-setup) or read the source in [ulises-jeremias/agent-toolkit](https://github.com/ulises-jeremias/agent-toolkit).
- Continue to the companion guide on [Production-Ready MCP Server & Context Engineering Patterns](/resources/production-mcp-and-context-engineering).
