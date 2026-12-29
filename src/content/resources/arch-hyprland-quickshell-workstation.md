---
title: 'Arch Linux + Hyprland + Quickshell Developer Workstation (HorneroOS Blueprint)'
summary: 'A layered Linux workstation architecture separating base Wayland OS defaults (HorneroOS + horneroctl v0.7.0 + Witty), rootless Podman devboxes, and personal chezmoi dotfiles.'
description: 'Build a reproducible Arch Linux, Hyprland, and Quickshell developer workstation using the HorneroOS layered model, horneroctl v0.7.0, rootless Podman devboxes, Witty terminal, and chezmoi multi-host dotfiles.'
category: 'linux-workstations'
ecosystems:
  - 'HorneroOS'
  - 'Witty'
tags:
  - 'arch-linux'
  - 'hyprland'
  - 'quickshell'
  - 'hornero-os'
  - 'podman'
  - 'chezmoi'
  - 'witty'
pubDate: 2026-12-29
lastVerified: '2026-12-29'
readingTimeMinutes: 11
difficulty: 'intermediate'
order: 4
accent: '#f2ac52'
canonicalUtmCampaign: 'arch-hyprland-quickshell-workstation'
sourceRepos:
  - label: 'HorneroOS/hornero'
    url: 'https://github.com/HorneroOS/hornero/releases/tag/horneroctl-v0.7.0'
    ref: 'horneroctl-v0.7.0'
  - label: 'HorneroOS/shell'
    url: 'https://github.com/HorneroOS/shell'
    ref: 'pkg/hornero-shell-v2.7.0'
  - label: 'ulises-jeremias/dotfiles'
    url: 'https://github.com/ulises-jeremias/dotfiles'
    ref: 'HorneroConfig L1 overlay'
  - label: 'witty-terminal/witty'
    url: 'https://github.com/witty-terminal/witty'
    ref: '0.0.12'
relatedSlugs:
  - 'multi-agent-coding-setup'
  - 'electron-tauri-vulpi-benchmarks'
relatedProjectPaths:
  - '/hornero-os'
  - '/dotfiles'
ogImage: '/social/resources.jpg'
ogImageAlt: 'Arch Linux, Hyprland, and Quickshell developer workstation HorneroOS blueprint'
lang: 'en'
draft: false
---

## Why monolithic dotfiles break down over time

Most Arch Linux + Hyprland setups start as a single dotfiles repo and slowly absorb package lists, systemd units, display-manager tweaks, bar widgets, and machine-specific monitor configs. Six months later, updating one laptop breaks your desktop workstation.

[HorneroOS](https://www.horneroos.com/?utm_source=ulises-jeremias-dev&utm_medium=resource-library&utm_campaign=arch-hyprland-quickshell-workstation) solves this by enforcing a strict separation of layers:

- **Layer 0 (Base OS & Wayland Shell):** Arch Linux base + Hyprland or Niri compositor + Qt 6 / Quickshell (`HorneroOS/shell` `v2.7.0`) + [Witty Terminal](https://witty-terminal.github.io/?utm_source=ulises-jeremias-dev&utm_medium=resource-library&utm_campaign=arch-hyprland-quickshell-workstation) (`0.0.12`) as the GPU-accelerated V terminal + `horneroctl` (`v0.7.0`) written in V.
- **Layer 1 (Personal Overlay via chezmoi):** User shell aliases, Git identities, editor preferences, and per-host overrides stored cleanly in [`ulises-jeremias/dotfiles`](https://github.com/ulises-jeremias/dotfiles).
- **Layer 2 (Declarative Rootless Podman Devboxes):** Per-project toolchains isolated from the host Arch rolling release so `pacman -Syu` never breaks a client project's Node, Python, or Rust runtime.

## Layer 0: Base Wayland workstation & `horneroctl v0.7.0`

HorneroOS ships three released editions (**Desktop**, **Studio**, and **Gaming**) built around Hyprland and Niri with UEFI Calamares live ISOs, 26 Hornero Signal themes, and 38 extensions.

On an installed HorneroOS system, inspect health, editions, and shell profiles through `horneroctl`:

```bash
# Verify horneroctl version and workstation health
horneroctl --version
horneroctl doctor

# Inspect installed desktop edition, compositor, and shell status
horneroctl status
```

### Why Witty Terminal fits a Wayland-first workstation

[Witty](https://witty-terminal.github.io/?utm_source=ulises-jeremias-dev&utm_medium=resource-library&utm_campaign=arch-hyprland-quickshell-workstation) is a GPU-accelerated terminal emulator written in V whose `witty-vt` engine is shared across HorneroOS and Veasel Desktop. Keeping one consistent terminal engine reduces keybinding drift and Wayland scaling quirks across desktop and IDE sessions.

```bash
# Verify Witty installation and Wayland session environment
command -v witty && witty --version
echo "SESSION=$XDG_SESSION_TYPE WAYLAND=$WAYLAND_DISPLAY"
```

## Layer 1: Multi-host isolation with `chezmoi` (`HorneroConfig`)

Keep your personal repository thin: only store preferences that belong to **you**, never system-wide OS plumbing. Use `chezmoi` templates keyed on hostname and OS traits so one repository cleanly drives a work laptop, a home desktop, and headless servers.

```bash
# Preview changes before applying personal dotfiles on top of HorneroOS
chezmoi init https://github.com/ulises-jeremias/dotfiles.git
chezmoi diff

# Apply only after inspecting the diff
chezmoi apply -v
```

Use a concise `.chezmoi.toml.tmpl` prompt-or-hostname mapping so monitor scales, Git signing keys, and GPU flags stay cleanly isolated per host:

```toml
# ~/.config/chezmoi/chezmoi.toml (rendered from .chezmoi.toml.tmpl)
[data]
  profile = "workstation"
  compositor = "hyprland"
  terminal = "witty"
  hidpi_scale = 1.25
  git_email = "you@example.com"
```

And inside a templated Hyprland override file (`dot_config/hypr/conf.d/90-local.conf.tmpl`), keep personal overrides additive so base OS updates never collide:

```ini
# Additive Layer 1 override loaded after HorneroOS Layer 0 defaults
$terminal = witty
monitor = , preferred, auto, {{ .hidpi_scale }}

input {
  kb_layout = us
  follow_mouse = 1
}
```

## Layer 2: Declarative rootless Podman devboxes

Rolling-release Arch is fast for kernels, Mesa, Wayland, and Hyprland, while client repositories often pin exact Node, Python, Postgres, or LLVM versions. Pair rootless Podman + `distrobox` (or declarative container manifests) so host updates never break project toolchains:

```bash
# Verify rootless Podman user namespaces are active
podman info --format '{{.Host.Security.Rootless}}'
grep "^$(whoami):" /etc/subuid /etc/subgid
```

Create a declarative `devbox.ini` manifest per workspace so any teammate or fresh machine can recreate the exact environment:

```ini
# devbox.ini (declarative rootless Podman container manifest)
[client-platform]
image=docker.io/library/ubuntu:24.04
pull=true
replace=false
root=false
additional_packages="git curl build-essential jq ripgrep"
init_hooks="curl -fsSL https://get.pnpm.io/install.sh | sh -"
```

Assemble and enter the devbox cleanly without polluting `/usr/bin`:

```bash
# Build or update declarative devboxes from the manifest
distrobox assemble create --file ./devbox.ini

# Enter the isolated toolchain while sharing your repo directory
distrobox enter client-platform
```

## Honest scope boundaries and caveats

- **Released vs planned HorneroOS scope:** Desktop, Studio, and Gaming editions with Hyprland and Niri are released (`v0.3.0`, `horneroctl v0.7.0`, `hornero-shell v2.7.0`). Opt-in CachyOS kernels remain preview/experimental, and Server, Agents, `labwc`, and full root rollback are still planned.
- **NVIDIA + Wayland:** While modern NVIDIA open kernel modules work well on Hyprland, always verify explicit sync support and keep a TTY recovery habit (`Ctrl+Alt+F3`) before kernel upgrades.
- **Quickshell QML iterations:** Qt 6 / Quickshell gives native GPU-rendered desktop bars and control centers without Electron overhead, but QML syntax errors can drop the bar until fixed. Test shell edits in a nested compositor or secondary TTY before committing.
- **Rootless container UID mapping:** Bind-mounting host directories into rootless Podman works seamlessly for source code, but avoid running heavy `node_modules` installs over slow network mounts.

## Related references

- Official HorneroOS site & live ISOs: [horneroos.com](https://www.horneroos.com/?utm_source=ulises-jeremias-dev&utm_medium=resource-library&utm_campaign=arch-hyprland-quickshell-workstation)
- HorneroOS builder case study: [ulises-jeremias.dev/hornero-os](https://ulises-jeremias.dev/hornero-os)
- HorneroConfig personal dotfiles case study: [ulises-jeremias.dev/dotfiles](https://ulises-jeremias.dev/dotfiles)
- Witty Terminal homepage: [witty-terminal.github.io](https://witty-terminal.github.io/?utm_source=ulises-jeremias-dev&utm_medium=resource-library&utm_campaign=arch-hyprland-quickshell-workstation)
