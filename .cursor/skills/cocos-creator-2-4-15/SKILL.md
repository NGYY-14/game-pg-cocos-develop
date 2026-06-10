---
name: cocos-creator-2-4-15
description: >-
  Develops and debugs this repo’s Cocos Creator 2.4.15 projects (cc global,
  cc.Class/properties, .fire scenes, assets/meta, build settings). Use when
  editing treasures-of-aztec or other Creator 2.4.15 trees, scripting gameplay
  or UI, or when API behavior must match the 2.4 line—not Creator 3.x import
  syntax.
---

# Cocos Creator 2.4.15 (this repo)

## Version source of truth

- Check **`project.json`** at the project root (e.g. `treasures-of-aztec/project.json`): field **`version`** should read **`2.4.15`** for the Aztec subproject.
- Match the **Editor** install to **2.4.15** when opening scenes/prefabs to avoid asset format drift.

## Runtime and scripting (2.4)

- Scripts use the global **`cc`** namespace and typically declare components with **`cc.Class`**, **`properties`**, and lifecycle methods such as **`onLoad`**, **`start`**, **`update`**.
- **Spine**: global **`sp`** / component **`sp.Skeleton`** when the engine package enables Spine; align skeleton data format with the Spine version supported by this Creator build.
- **Modules**: prefer patterns already present in the project (`require` / project module layout); do not mix in Creator 3 **`import { … } from 'cc'`** unless migrating.

## Assets and scenes

- Scenes are **`*.fire`**; prefabs **`*.prefab`**; every asset has a sibling **`*.meta`** (uuid, subMetas). Preserve uuids when restructuring folders to keep references valid.
- **Canvas / Widget**: UI resolution and fit mode are core to slot HUD layout; verify on target aspect ratios after changes.

## Editor and build

- Use **Project → Project Settings** and **Build…** per product targets (Web Mobile, etc.). Platform-specific notes belong in the manual’s publish chapters below.
- After structural changes, re-run in editor; avoid hand-editing serialized fire/prefab unless necessary—**json array layout** is easy to break.

## Coordination with other repo skills

- **Built/published output** under root `assets/json/` is not the same as editor `assets/`; see [cocos-built-json-bundle/SKILL.md](../cocos-built-json-bundle/SKILL.md).
- **Spine / plist / particles** authoring: [cocos-2d-asset-pipeline/SKILL.md](../cocos-2d-asset-pipeline/SKILL.md).

---

## Official references (2.4 line)

Use the **2.4** manual and API for this engine line; default language links:

| Resource | URL |
|----------|-----|
| Manual (EN) | [Cocos Creator 2.4 Manual (English)](https://docs.cocos.com/creator/2.4/manual/en/) |
| Manual (ZH) | [Cocos Creator 2.4 用户手册 (中文)](https://docs.cocos.com/creator/2.4/manual/zh/) |
| API reference (EN) | [Cocos Creator 2.4 API (English)](https://docs.cocos.com/creator/2.4/api/en/) |

Additional:

| Resource | URL |
|----------|-----|
| Creator download / versions hub | [Cocos Creator — Download](https://www.cocos.com/en/creator/download) |
| Engine source (2.x branch family) | [cocos-creator/engine (GitHub)](https://github.com/cocos-creator/engine) — use tags/branches matching **2.4.x** when verifying internal behavior. |
| Scripting basics (components, lifecycle) | [Scripting Workflow](https://docs.cocos.com/creator/2.4/manual/en/scripting/) |
| **cc.Class** and custom properties | [Class](https://docs.cocos.com/creator/2.4/manual/en/scripting/class.html) |

When a detail differs between patch levels within 2.4.x, treat **2.4.15** as the shipped patch for this repo and prefer **repro in the project** over assumptions from generic 2.4 docs.
