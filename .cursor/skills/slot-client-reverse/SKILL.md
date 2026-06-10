---
name: slot-client-reverse
description: >-
  Maps web slot client build artifacts: assets/js bundles, assets/css shell,
  assets/images and assets/json together. Use when locating entry points,
  loaders, minified symbols, correlating hashed assets to textures/audio, or
  documenting runtime flow without source maps. Assumes lawful analysis of
  owned or licensed builds only.
---

# Slot client reverse (JS / CSS / images / JSON)

## Scope and ethics

- Use only for **your own** code, **licensed** client deliverables, or **explicitly permitted** analysis.
- Do **not** assist with bypassing DRM, stealing assets, or infringing third-party IP.

## Typical layout in this repo

| Path | Role |
|------|------|
| `assets/json/` | Serialized Cocos bundles + config |
| `assets/js/` | Engine + game boot, chunk loaders, minified game logic |
| `assets/css/` | Shell: canvas host, loading UI, fullscreen/safe-area |
| `assets/images/` | UI icons, atlases, static marketing art (verify per game) |

## JS: practical trace order

1. Find **bootstrap** (single entry script referenced from HTML or main chunk).
2. Search for **`cc.game`**, **`Director`**, **bundle load** APIs, or framework-specific loader strings.
3. Follow **dynamic imports** / **chunk tables** to the module that registers scenes or states.
4. When symbols are mangled, anchor on **string literals** (scene names, event names, API paths) and **numeric constants** (bet levels, enum ordinals).

## Correlating to JSON assets

1. Note **uuid** or **short id** strings emitted in JS (loads `xxxxx.yyyyy.json`).
2. Cross-check `assets/json/resources/` for that filename stem.
3. Use `config.*.json` for **symbol tables**, **pay metadata**, or **copy** that JS reads at runtime.

## CSS shell

- Inspect **canvas sizing** (`width`/`height`/`object-fit`), **wrapper z-index**, and **loading overlay** display toggles.
- Mobile: look for **safe-area** / `env(safe-area-inset-*)` usage; bugs often show as clipped HUD.

## Images

- Match **PNG/JPG** to **plist** or **JSON spriteFrame** via basename and shared directories (e.g. `*.plist` + sheet image).
- Atlases: one texture, many rectangles; single large HUD images may not use plist.

## Output style

When explaining findings, separate **facts observed in files** from **inferred behavior**, and cite paths and brief snippets—not long dumps.

---

## References (knowledge sources)

| Topic | Resource |
|--------|-----------|
| Cocos **2.4** web publish / player shell | [Publish to Web Platforms](https://docs.cocos.com/creator/2.4/manual/en/publish/publish-web.html) |
| **Asset Manager** (how built names map to load paths) | [Asset Manager Overview](https://docs.cocos.com/creator/2.4/manual/en/asset-manager/asset-manager-overview.html) |
| **Canvas** sizing, HiDPI, coordinate space | [MDN — Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API) |
| **Safe area** / `env(safe-area-inset-*)` | [MDN — env()](https://developer.mozilla.org/en-US/docs/Web/CSS/env) |
| **Fullscreen** / viewport patterns | [MDN — Fullscreen API](https://developer.mozilla.org/en-US/docs/Web/API/Fullscreen_API) |
| Debugging minified bundles (console, breakpoints) | [MDN — JavaScript debugging](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Debugging_JavaScript) |
| **Source maps** (when present) | [Source map spec](https://sourcemaps.info/spec.html) |
| Built JSON in this repo | [cocos-built-json-bundle/SKILL.md](../cocos-built-json-bundle/SKILL.md) |
| Slot UX / server–client presentation | [slot-ux-math-patterns/SKILL.md](../slot-ux-math-patterns/SKILL.md) |
| Creator **2.4.15** editor workflow | [cocos-creator-2-4-15/SKILL.md](../cocos-creator-2-4-15/SKILL.md) |
