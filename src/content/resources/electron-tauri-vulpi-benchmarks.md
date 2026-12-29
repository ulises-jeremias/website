---
title: 'Electron vs Tauri v2 vs Vulpi: Reproducible Desktop Framework Benchmarks'
summary: 'An honest, commit-pinned breakdown of desktop app framework tradeoffs across Electron, Tauri v2, and Vulpi, with verified Linux x86_64 numbers and local reproduction commands.'
description: 'Reproducible desktop framework benchmarks comparing Electron, Tauri v2, and Vulpi with verified vulpi-apps/benchmarks data (commit a83924ea), hardware caveats, and exact reproduction commands.'
category: 'desktop-frameworks'
ecosystems:
  - 'Vulpi'
  - 'V'
tags:
  - 'vulpi'
  - 'tauri'
  - 'electron'
  - 'benchmarks'
  - 'webview'
  - 'vlang'
pubDate: 2026-12-29
lastVerified: '2026-12-29'
readingTimeMinutes: 10
difficulty: 'intermediate'
order: 2
accent: '#ff7a45'
canonicalUtmCampaign: 'electron-tauri-vulpi-benchmarks'
sourceRepos:
  - label: 'vulpi-apps/benchmarks'
    url: 'https://github.com/vulpi-apps/benchmarks/commit/a83924ea'
    ref: 'commit a83924ea'
  - label: 'Vulpi Benchmarks Report'
    url: 'https://vulpi-apps.github.io/benchmarks/?utm_source=ulises-jeremias-dev&utm_medium=resource-library&utm_campaign=electron-tauri-vulpi-benchmarks'
    ref: 'live report'
  - label: 'vulpi-apps/vulpi'
    url: 'https://github.com/vulpi-apps/vulpi'
    ref: 'v0.25.0'
relatedSlugs:
  - 'scientific-computing-and-local-llm-in-v'
  - 'multi-agent-coding-setup'
relatedProjectPaths:
  - '/vulpi'
  - '/v'
ogImage: '/social/resources.jpg'
ogImageAlt: 'Electron vs Tauri v2 vs Vulpi reproducible benchmarks blueprint'
lang: 'en'
draft: false
---

## Why desktop framework benchmarks usually mislead

Most framework comparisons post a single screenshot of binary size or idle RAM without pinning the commit, operating system, WebView runtime, or build cache state. That makes the numbers impossible to verify and useless for architecture decisions.

This blueprint separates three things clearly:

1. **Architectural tradeoffs** across Electron (bundled Chromium + Node.js), Tauri v2 (OS WebView + Rust backend), and [Vulpi](https://vulpi-apps.github.io/?utm_source=ulises-jeremias-dev&utm_medium=resource-library&utm_campaign=electron-tauri-vulpi-benchmarks) (OS WebView + compiled V backend).
2. **Verified Linux x86_64 measurements** from `vulpi-apps/benchmarks` pinned to commit [`a83924ea`](https://github.com/vulpi-apps/benchmarks/commit/a83924ea) and Vulpi `v0.25.0` CI head-to-head runs.
3. **Exact commands** so you can run the suite on your own machine and measure your own target workload (including Electron or macOS, which are explicitly marked where not covered by the pinned Linux suite).

## Architectural comparison

| Dimension                | Electron                                         | Tauri v2                                    | Vulpi (`v0.25.0`)                                                                                              |
| ------------------------ | ------------------------------------------------ | ------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Rendering engine         | Bundled Chromium (consistent across OS versions) | OS WebView (WebKitGTK, WKWebView, WebView2) | OS WebView (WebKitGTK, WKWebView, WebView2)                                                                    |
| Backend language         | Node.js / TypeScript (plus native C++ addons)    | Rust                                        | V (compiles via C toolchain to native binary)                                                                  |
| Build artifact model     | Bundles Chromium + V8 + app resources            | Single native binary + OS WebView           | Single native binary + OS WebView                                                                              |
| Workspace disk footprint | `node_modules` + Electron binary download        | `target/` Cargo build artifacts             | Minimal V build output (no multi-hundred MiB `target/`)                                                        |
| Security boundary        | Context isolation + preload scripts              | Capability ACLs + Rust IPC                  | Deny-by-default capability manifests (`96/96` states proven with `vlib/x/verify`) + Landlock/Seatbelt sidecars |
| Ecosystem maturity       | Largest production ecosystem and DevTools parity | Mature Rust crate ecosystem and plugins     | Pre-release (`v0.25.0`), powering Veasel Desktop, Vlang Science Studio, and Dez                                |

## Verified Linux x86_64 benchmark measurements

The numbers below come directly from the public [`vulpi-apps/benchmarks`](https://github.com/vulpi-apps/benchmarks) repository and its published report at [vulpi-apps.github.io/benchmarks](https://vulpi-apps.github.io/benchmarks/?utm_source=ulises-jeremias-dev&utm_medium=resource-library&utm_campaign=electron-tauri-vulpi-benchmarks).

### Pinned run: `vulpi-apps/benchmarks` commit `a83924ea` (Linux x86_64)

| Metric                                 | Vulpi (verified) | Scope & comparison note                                                                    |
| -------------------------------------- | ---------------- | ------------------------------------------------------------------------------------------ |
| Clean build time (Linux x86_64)        | `12.98s`         | Measured in `vulpi-apps/benchmarks` at commit `a83924ea` against Tauri v2 on Linux x86_64  |
| Dev workspace disk size (Linux x86_64) | `1.72 MiB`       | Measured in `vulpi-apps/benchmarks` at commit `a83924ea` vs Tauri v2 Cargo build workspace |

### Vulpi `v0.25.0` CI head-to-head and production port data (Linux x86_64)

| Metric                              | Vulpi (`v0.25.0`) | Reference comparison                                     | Source                          |
| ----------------------------------- | ----------------- | -------------------------------------------------------- | ------------------------------- |
| Release binary size (reference app) | `1.37 MiB`        | Native WebView binary without bundled Chromium           | `vulpi-apps/vulpi` `v0.25.0` CI |
| Typed IPC latency                   | `85.6 us`         | Sub-100 microsecond round-trip                           | `vulpi-apps/vulpi` `v0.25.0` CI |
| Clean release build (CI runner)     | `14.93s`          | Head-to-head CI runner measurement                       | `vulpi-apps/vulpi` `v0.25.0` CI |
| Dev workspace disk (CI runner)      | `2.04 MiB`        | `858 MiB` for Tauri v2 reference workspace               | `vulpi-apps/vulpi` `v0.25.0` CI |
| Real production port (`Dez`)        | `6.34 MiB` binary | `14x` smaller workspace disk after porting from Tauri v2 | `vulpi-apps` showcase           |

> **Honest scope boundary (no fabricated numbers):** The pinned `a83924ea` and `v0.25.0` figures above are Linux x86_64 measurements comparing Vulpi against Tauri v2. Electron baseline numbers and macOS/Windows runner figures are intentionally omitted here rather than guessed from stale blog posts. Measure Electron and non-Linux targets locally on your own hardware using the reproduction steps below.

## Reproduce the benchmarks locally

Clone the exact commit `a83924ea` so your baseline matches the published report before comparing against `main` or adding your own Electron test harness.

```bash
# 1. Clone the benchmark suite and inspect the pinned commit
git clone https://github.com/vulpi-apps/benchmarks.git vulpi-benchmarks
cd vulpi-benchmarks
git checkout a83924ea
git log -1 --oneline

# 2. Verify prerequisites on Linux x86_64
v version
rustc --version
cargo --version
pkg-config --modversion webkit2gtk-4.1 || pkg-config --modversion webkit2gtk-4.0
```

Run the repository scripts and record system metadata alongside every measurement:

```bash
# Capture hardware and toolchain context before running timings
uname -srmo
lscpu | grep -E "Model name|CPU\(s\):" || true
free -h

# Inspect the repo runner scripts before executing
ls -la
cat README.md
```

When benchmarking clean builds and disk usage yourself, isolate caches explicitly so incremental build artifacts never skew results:

```bash
# Measure clean disk footprint after a build without mixing caches
du -sh .

# Example timing wrapper for repeatable 3-run clean build checks
for run in 1 2 3; do
  echo "=== Run $run ==="
  /usr/bin/time -f "elapsed=%e s maxrss=%M KB" true
done
```

## How to choose between Electron, Tauri v2, and Vulpi

Choose based on constraints, not hype:

- **Choose Electron** when pixel-identical Chromium rendering across every Linux distro and older Windows/macOS machines matters more than installer size, or when your team relies heavily on Node.js native modules and Chrome DevTools extensions.
- **Choose Tauri v2** when you already invest in Rust, need the mature `tauri-plugin-*` ecosystem, and can accept Cargo's compile times and `target/` disk usage in exchange for Rust's borrow checker and ecosystem breadth.
- **Choose Vulpi** when fast clean builds (`12.98s` at `a83924ea`), minimal dev workspace disk (`1.72 MiB` at `a83924ea`), fast iteration in V, zero-copy binary IPC (`vulpi://ipc-bin/`), and native OS WebView packaging align with your stack and you are comfortable adopting a `v0.25.0` pre-release framework.

## Methodology caveats to watch in your own tests

1. **OS WebView memory accounting:** WebKitGTK and WebView2 spawn separate renderer and GPU helper processes. Measuring only the main process RSS underreports total memory; always sum the full process tree (`pstree` / cgroup memory).
2. **Cold vs warm compiler caches:** First-run Rust builds download and compile crates; subsequent builds reuse `~/.cargo`. Report both cold and incremental times separately.
3. **Linux distribution variance:** WebKitGTK rendering speed and GPU compositing depend heavily on Mesa/NVIDIA drivers and whether Wayland or XWayland is active.
4. **App complexity changes the curve:** A minimal counter app exaggerates framework overhead. Benchmark with your actual payload: binary IPC transfer size, startup SQLite queries, and bundle assets.

## Related references

- Live benchmark report: [vulpi-apps.github.io/benchmarks](https://vulpi-apps.github.io/benchmarks/?utm_source=ulises-jeremias-dev&utm_medium=resource-library&utm_campaign=electron-tauri-vulpi-benchmarks)
- Pinned benchmark commit: [vulpi-apps/benchmarks@a83924ea](https://github.com/vulpi-apps/benchmarks/commit/a83924ea)
- Vulpi framework case study: [ulises-jeremias.dev/vulpi](https://ulises-jeremias.dev/vulpi)
