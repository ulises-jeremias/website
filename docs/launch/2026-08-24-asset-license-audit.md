# Final Asset and License Audit

**Audit date:** 2026-08-24

**Audit baseline:** `main@6f8fc0abb5cd39062f9f616b1090657d38f3a5b2`; collage cleanup is included in this PR

**Production:** <https://www.ulises-jeremias.dev/>
**Status:** Engineering pass; owner review is still required for final legal sign-off.

## Scope

This audit covers every tracked file under `public/`, including direct URL
access to files that are not referenced by a page. It also covers the local
font packages used to produce the shipped WOFF2 files and the source/license
claims in the route data.

The audit does not grant rights to third-party material. It records the
provenance currently established by the repository and removes an asset whose
embedded artwork was explicitly excluded from the product.

## Inventory

The current inventory contains 131 tracked public files:

| Area                       | Files | Contents                                                      |
| -------------------------- | ----: | ------------------------------------------------------------- |
| `public/assets/`           |    46 | First-party atlas fallback PNGs and responsive Nest WEBP art  |
| `public/media/dotfiles/`   |    24 | Approved first-party captures and responsive WEBP derivatives |
| `public/media/hornero-os/` |     4 | Hornero OS MIT mark and three WEBP wallpaper sizes            |
| `public/media/v/`          |    16 | V ecosystem artwork and responsive VSL examples               |
| Other `public/media/`      |     6 | Create Awesome marks and two NaNLABS Octonan formats          |
| `public/social/`           |    15 | Route-specific social cards, all JPEG                         |
| `public/icons/`            |     5 | Apple Touch Icon and 192/512 PNG variants                     |
| `public/fonts/`            |    10 | JetBrains Mono and Orbitron WOFF2 files                       |
| Public root                |     5 | Favicon SVG/ICO/PNG files and `site.webmanifest`              |

The byte inventory was measured with `find public -type f`. The route budget
checks, rather than this aggregate, remain authoritative for per-route delivery
limits.

## Provenance Matrix

| Asset family                  | Source and owner                                                                                                                                                         | License or permission basis                                                                                 | Product treatment                                                                                                                                                                                  |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Digital Nest atlas art        | First-party Digital Nest assets committed in this repository; owner Ulises Jeremias                                                                                      | Site `LICENSE` (MIT) for site-owned code and assets                                                         | Used by the home observatory, Projects archive, shared shell, and social-card generator                                                                                                            |
| Dotfiles captures             | `ulises-jeremias/dotfiles/static`; source and credit are recorded in `src/features/dotfiles/data/index.ts`                                                               | Dotfiles repository MIT; adapted Quickshell attribution is separately recorded as GPL-3.0                   | Gallery uses only the six approved first-party capture sets and responsive derivatives                                                                                                             |
| Social cards                  | `scripts/generate-social-cards.mjs`, using first-party Nest art and locally installed Noto Sans for rendered text                                                        | First-party art permissions plus the source licenses above; Noto Sans is only a local generation dependency | Fifteen 1200x630 cards reviewed for route text, artwork, safe canvas, and missing assets                                                                                                           |
| Favicon and application icons | `public/favicon.svg` and the first-party Digital Nest mark                                                                                                               | Site-owned asset under the site MIT license                                                                 | PNG and ICO derivatives are used by the document head and manifest                                                                                                                                 |
| JetBrains Mono                | `@fontsource/jetbrains-mono` 5.3.0 package                                                                                                                               | SIL Open Font License 1.1; copyright notice is present in the package license                               | Ten shipped WOFF2 files are embedded locally; no remote font request                                                                                                                               |
| Orbitron                      | `@fontsource/orbitron` 5.3.0 package                                                                                                                                     | SIL Open Font License 1.1; copyright notice is present in the package license                               | Ten total font files include the six Orbitron weights used by the site                                                                                                                             |
| V ecosystem references        | License table in `src/features/v/data/index.ts`                                                                                                                          | V, VSL, VTL, RxV, and setup-v are MIT; Awesome V is CC0 1.0                                                 | Repository links and text references only; no upstream artwork is copied                                                                                                                           |
| Hornero OS brand assets       | `HorneroOS/config` `assets/brand/logo.svg` and `assets/brand/wallpaper/hornero-dark.png` (org owned by Ulises Jeremias); copied 2026-09-30 to `public/media/hornero-os/` | HorneroOS/config MIT                                                                                        | Mark and brand wallpaper on `/hornero-os` and its social card, captioned "brand wallpaper, not a screenshot" with credit (ADR-004). No third-party screenshots with unverified wallpapers are used |
| Homepage sky traffic          | `src/media-sources/nest/sky-traffic.png`, generated for this site; composited by `scripts/generate-hero-scene.mjs`                                                       | Site license (MIT)                                                                                          | Used in responsive homepage background plates and generated social cards; decorative, no labels or metrics                                                                                         |
| V mascot reference            | `vlang/v-mascot`, referenced in the Projects ledger                                                                                                                      | CC BY-NC 4.0; non-commercial and attribution restrictions apply                                             | Text reference only; no mascot artwork is copied or served. A first-party V ecosystem schematic is used on `/v`.                                                                                   |

## Cleanup

`public/media/dotfiles/collage.png` was removed in this audit. The file was not
referenced by route data or components, and the code explicitly excluded it
because it embeds an anime wallpaper. Direct public access would nevertheless
have made it part of the shipped asset surface. The approved gallery remains
limited to the six capture sets listed in the Dotfiles data source.

`public/media/dotfiles/screenshot-nord-two-lines.png` remains a non-featured
first-party source capture from the Dotfiles repository. It is not used by the
gallery and carries no generated derivative.

## Verification

- [x] `git ls-files public` inventory completed before cleanup: 89 files.
- [x] Unreferenced third-party artwork identified and removed.
- [x] All route-referenced images have a source, owner, and license basis.
- [x] `public/social/*.jpg` are 1200x630 and map one-to-one to the ten route cards.
- [x] `src/features/dotfiles/data/index.ts` records capture credits and excludes the removed collage.
- [x] `src/features/v/data/index.test.ts` protects the upstream license matrix and mascot non-embedding rule.
- [x] `src/data/site.test.ts` covers favicon, icon, and manifest paths in the production build.
- [x] `git diff --check` passes after cleanup.

## Remaining Owner Review

- Confirm that the first-party Digital Nest art is owned or otherwise cleared for public redistribution under the site license.
- Confirm the continued use of the adapted Quickshell presentation and its GPL-3.0 attribution.
- Confirm that the ten local WOFF2 files are distributed with the OFL notices supplied by their packages.

This document is an engineering provenance record, not legal advice. A human
owner must review it before calling the audit a legal approval.

## References

- `LICENSE`
- `docs/design/current/social-assets.md`
- `src/features/dotfiles/data/index.ts`
- `src/features/v/data/index.ts`
- `src/features/v/data/index.test.ts`
- `scripts/generate-social-cards.mjs`
- `public/`
- Issue [#307](https://github.com/ulises-jeremias/website/issues/307)

## Amendment — 2026-09-01 (Veasel)

The 2026-08-24 audit recorded "no Veasel asset is embedded". That stopped being true on
2026-08-31, when PRs #390/#391 embedded the mascot on `/v`:

- `public/media/v/veasel.png` is byte-identical to `vlang/v-mascot`'s `veasel.png`;
  `veasel.webp` is a format conversion of the same artwork.
- Upstream license (verified 2026-09-01): full CC BY-NC 4.0 text in
  [vlang/v-mascot LICENSE](https://github.com/vlang/v-mascot/blob/add-mascot/LICENSE) — attribution
  required, **NonCommercial only**, trademark rights not licensed. The `vlang/v` MIT license does
  not cover the mascot.
- On-site attribution: aria-label + figcaption on `VComputationalLab` and the license-table entry
  in `src/features/v/data/index.ts` (state CC BY-NC 4.0, attribution, no endorsement/trademark).
- Open question: whether a personal portfolio qualifies as "NonCommercial" is not settled by the
  license or upstream statements. Decision and options are tracked in #170.

## Amendment — 2026-10-05 (asset removed)

PR #462 removes the Veasel image and its CC BY-NC artwork from `/v`, deletes the local PNG and
WebP copies, and removes the mascot license entry from the rendered V license list. A first-party
inline SVG now maps selected independent V project areas without suggesting dependency links.
`vlang/v-mascot` remains a text-only upstream reference; no mascot artwork is redistributed by the
site. This resolves the website's reproduction decision without deciding whether portfolio use
would qualify as noncommercial.

## Amendment — 2026-10-05 (Digital Nest sky traffic)

The homepage hero now includes an original air-traffic illustration composited
into both responsive scene plates. The 2048 × 768 transparent PNG source is
retained at `src/media-sources/nest/sky-traffic.png`; the background sources
remain alongside it as `hero-bg-base.webp` and `hero-bg-base-sm.webp`. Run
`pnpm assets:hero-scene` to rebuild the WebP plates and `pnpm
assets:hero-fallback` to rebuild the JPEG fallback. The artwork was generated
for this site with the built-in OpenAI image-generation tool on 2026-10-05 from
a prompt for three synthwave hovercraft on a transparent background. It
contains no text, marks, third-party characters, or copied project artwork.
The source files and derivatives are site-owned first-party art under the
site's MIT license.

## Amendment — 2026-10-06 (Agent Toolkit island)

The Agent Toolkit island at `src/features/home/assets/island-agent.png` was
generated for this site with the built-in OpenAI image-generation tool on
2026-10-06. It depicts the canonical capability families converging on one
nexus and branching to three distribution ports. No external artwork, marks,
brands, reference images, or live telemetry are included. Responsive WebP and
PNG derivatives are produced by `pnpm assets:island-art`; the featured
thumbnail and social card are regenerated with `pnpm assets:featured` and
`pnpm assets:social`. The repository currently classifies the first-party
source and outputs under its MIT license. This engineering record is not legal
approval; the broader owner review noted in this audit remains pending.

## Amendment — 2026-12-21 (Verified Project Media Mirroring)

To bring portfolio project pages and cards into alignment with each project's live website without runtime external image hotlinking or CC BY-NC mascot redistribution, verified MIT-licensed project marks and showcase visuals were mirrored under `public/media/projects/<slug>/` on 2026-12-21. Raster captures were resized to at most 1200 px wide and converted to WebP (`<= 100 KB` each) with aspect ratios preserved; crisp vector marks remain SVG.

### Mirrored Assets (`public/media/projects/**`)

| Local path                                                       | Source repository / URL                                                                              | License basis                                                  | Format & dimensions | Verified bytes |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | ------------------- | -------------: |
| `public/media/projects/veasel/mark.svg`                          | `veasel-labs/website` (`public/mark.svg`)                                                            | MIT (`veasel-labs/website` `LICENSE`)                          | SVG `64x64`         |            224 |
| `public/media/projects/veasel/desktop-focus-session.webp`        | `veasel-labs/website` (`public/screenshots/desktop-focus-session.png`)                               | MIT (`veasel-labs/website` `LICENSE`)                          | WebP `1200x750`     |         53,238 |
| `public/media/projects/veasel/desktop-ops-board.webp`            | `veasel-labs/website` (`public/screenshots/desktop-ops-board.png`)                                   | MIT (`veasel-labs/website` `LICENSE`)                          | WebP `1200x750`     |         37,600 |
| `public/media/projects/veasel/tui-obsidian.webp`                 | `veasel-labs/website` (`public/screenshots/tui-obsidian.png`)                                        | MIT (`veasel-labs/website` `LICENSE`)                          | WebP `1200x680`     |         52,372 |
| `public/media/projects/agent-toolkit/og-portable.webp`           | `https://www.agent-toolkit.io/site/og-portable.png` (`ulises-jeremias/agent-toolkit`)                | MIT (`ulises-jeremias/agent-toolkit` `LICENSE`)                | WebP `1200x630`     |         28,566 |
| `public/media/projects/hornero-os/cap-signal-01.webp`            | `HorneroOS/website` (`public/captures/cap-signal-01.png`)                                            | MIT (`HorneroOS/website` `LICENSE`)                            | WebP `1200x675`     |         92,136 |
| `public/media/projects/hornero-os/cap-studio-02.webp`            | `HorneroOS/website` (`public/captures/cap-studio-02.png`)                                            | MIT (`HorneroOS/website` `LICENSE`)                            | WebP `1200x675`     |         58,350 |
| `public/media/projects/hornero-os/cap-cc-04.webp`                | `HorneroOS/website` (`src/assets/captures/cap-cc-04.png`)                                            | MIT (`HorneroOS/website` `LICENSE`)                            | WebP `1200x750`     |         98,644 |
| `public/media/projects/hornero-os/vm-welcome-arrival-1080p.webp` | `HorneroOS/website` (`public/captures/showcase/vm-welcome-arrival-1080p.webp`)                       | MIT (`HorneroOS/website` `LICENSE`)                            | WebP `1200x675`     |         40,848 |
| `public/media/projects/hornero-os/buenos-aires-cyberpunk.webp`   | `HorneroOS/website` (`assets/brand/buenos-aires-cyberpunk.webp`)                                     | MIT (`HorneroOS/website` `LICENSE`)                            | WebP `1200x675`     |         94,340 |
| `public/media/projects/dotfiles/header.webp`                     | `ulises-jeremias/dotfiles` (`static/header.png`)                                                     | MIT (`ulises-jeremias/dotfiles` `LICENSE`)                     | WebP `1200x400`     |         90,140 |
| `public/media/projects/vlang-science/vsl-logo.svg`               | `vlang-science/vlang-science.github.io` (`public/assets/brand/vsl-logo.svg`)                         | MIT (`vlang-science/vsl` & org-owned portal)                   | SVG `512x512`       |          9,377 |
| `public/media/projects/vlang-science/vtl-logo.svg`               | `vlang-science/vlang-science.github.io` (`public/assets/brand/vtl-logo.svg`)                         | MIT (`vlang-science/vtl` & org-owned portal)                   | SVG `512x512`       |          6,278 |
| `public/media/projects/vlang-science/studio-logo.svg`            | `vlang-science/vlang-science.github.io` (`public/assets/brand/studio-logo.svg`)                      | MIT (`vlang-science/studio` & org-owned portal)                | SVG `512x512`       |          7,118 |
| `public/media/projects/vlang-science/vdl-logo.svg`               | `vlang-science/vlang-science.github.io` (`public/assets/brand/vdl-logo.svg`)                         | MIT (`vlang-science/vdl` & org-owned portal)                   | SVG `512x512`       |          7,012 |
| `public/media/projects/vlang-science/vql-logo.svg`               | `vlang-science/vlang-science.github.io` (`public/assets/brand/vql-logo.svg`)                         | MIT (`vlang-science/vql` & org-owned portal)                   | SVG `512x512`       |          6,191 |
| `public/media/projects/vlang-science/vpqc-logo.svg`              | `vlang-science/vlang-science.github.io` (`public/assets/brand/vpqc-logo.svg`)                        | MIT (`vlang-science/vpqc` & org-owned portal)                  | SVG `512x512`       |          6,369 |
| `public/media/projects/vlang-science/vsciml-logo.svg`            | `vlang-science/vlang-science.github.io` (`public/assets/brand/vsciml-logo.svg`)                      | MIT (`vlang-science/vsciml` & org-owned portal)                | SVG `512x512`       |          6,253 |
| `public/media/projects/vlang-science/vsim-logo.svg`              | `vlang-science/vlang-science.github.io` (`public/assets/brand/vsim-logo.svg`)                        | MIT (`vlang-science/vsim` & org-owned portal)                  | SVG `512x512`       |          6,612 |
| `public/media/projects/vulpi/vulpi-3d-hero.webp`                 | `vulpi-apps/website` (`public/brand/vulpi-3d-hero.jpg`)                                              | MIT (`vulpi-apps/website` `LICENSE`)                           | WebP `1200x675`     |         45,550 |
| `public/media/projects/vulpi/vulpi-3d-architecture.webp`         | `vulpi-apps/website` (`public/brand/vulpi-3d-architecture.jpg`)                                      | MIT (`vulpi-apps/website` `LICENSE`)                           | WebP `1200x675`     |         63,068 |
| `public/media/projects/create-awesome/cna-og.webp`               | `Create-Node-App/website` (`public/og-default.png`)                                                  | MIT (`Create-Node-App/create-node-app` & org-owned portal)     | WebP `1200x630`     |         35,636 |
| `public/media/projects/create-awesome/cpa-og.webp`               | `Create-Python-App/website` (`public/og-default.png`)                                                | MIT (`Create-Python-App/create-python-app` & org-owned portal) | WebP `1200x630`     |         18,388 |
| `public/media/projects/create-awesome/cva-og.webp`               | `Create-Vlang-App/website` (`public/og-default.png`)                                                 | MIT (`Create-Vlang-App/website` `LICENSE`)                     | WebP `1200x630`     |         26,200 |
| `public/media/projects/create-awesome/cva-logo.svg`              | `Create-Vlang-App/website` (`public/brand/cva-logo.svg`)                                             | MIT (`Create-Vlang-App/website` `LICENSE`)                     | SVG `512x512`       |          6,439 |
| `public/media/projects/gura/gura-thumbnail.png`                  | `https://gura.netlify.app/img/gura-thumbnail.png` (`gura-conf/gura` `static/img/gura-thumbnail.png`) | MIT (`gura-conf/gura` `LICENSE`)                               | PNG `64x64`         |          8,112 |
| `public/media/projects/gura/gura-logo.webp`                      | `https://gura.netlify.app/img/logos/gura-500.png` (`gura-conf/gura` `static/img/logos/gura-500.png`) | MIT (`gura-conf/gura` `LICENSE`)                               | WebP `256x256`      |          3,286 |

### Excluded CC BY-NC Mascot Derivatives

During source inspection on 2026-12-21, the following upstream files were verified and intentionally **excluded** to preserve the strict exclusion of `vlang/v-mascot` (CC BY-NC 4.0) artwork established on 2026-10-05:

- `veasel-labs/website`: `public/v-logo.png` (and `veasel-companion-v8.png` omitted; only `mark.svg` and UI screenshots mirrored).
- `vlang-science/vlang-science.github.io`: `schrodingers-veasel.*`, `vulpi-mascot.svg`, and `vlang-science-logo.svg` (its SVG source embeds `vlang/v-mascot/veasel.svg` vector paths). All eight clean MIT subproject SVG logos (`vsl-logo.svg`, `vtl-logo.svg`, `studio-logo.svg`, `vdl-logo.svg`, `vql-logo.svg`, `vpqc-logo.svg`, `vsciml-logo.svg`, `vsim-logo.svg`) contain no mascot paths and are mirrored above.
- `vulpi-apps/website`: `vulpi-logo.svg`, `vulpi-icon.svg`, `vulpi-mascot.*`, `vulpi-banner.svg`, and `vulpi-og-card.png` (these embed `vlang/v-mascot/veasel.svg` vector paths or derivatives). The clean MIT 3D renders (`vulpi-3d-hero.webp` and `vulpi-3d-architecture.webp`) are mirrored above.

### Verification (2026-12-21)

- [x] Every mirrored file under `public/media/projects/**` verified with `file`, Pillow (`Image.open`), and SVG `viewBox` inspection.
- [x] Every mirrored raster asset is `<= 100 KB` (`98,644` bytes maximum) with aspect ratio preserved.
- [x] Zero `vlang/v-mascot/veasel.svg` vector paths or raster copies present in `public/media/projects/**`.
