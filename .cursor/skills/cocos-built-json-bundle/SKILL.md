---
name: cocos-built-json-bundle
description: >-
  Interprets Cocos Creator compiled resource JSON under assets/json (e.g.
  resources/*.json, config bundles): serialization arrays, string pools,
  type tuples (cc.Node, cc.Sprite, sp.Skeleton), and index indirection. Use
  when reading or diffing hashed .json files, tracing uuid/prefab references,
  or explaining how built assets map to editor concepts in this repo.
---

# Cocos built JSON (assets/json)

## Repo signals

- **`assets/json/resources/`** — per-asset or chunked bundles; filenames often **hash + short suffix** (e.g. `08aae3800.c32fc.json`).
- **`config.*.json`** — game/config tables and stringly metadata; cross-reference with resource uuids when needed.

## Serialization shape (typical)

1. Outer structure is often a **compact JSON array**, not hand-authored objects.
2. Early arrays list **stable string keys** (property names, node custom props like `movingHolder`, `multiplierHolder`).
3. **Type blocks** look like `["cc.SpriteFrame", [...]]` or nested `["cc.Node", [field names...], ...]` with **numeric indices** into shared pools for values.
4. **Never assume** a number or boolean in a tuple is the final runtime value until **indices are resolved** against the same file’s pools.

## Tracing workflow

1. Identify the **target type** (`cc.Prefab`, `cc.Node`, component names).
2. Find **string pool** entries that match meaningful names (`_name`, custom holder names).
3. Walk **parent/_children/_components** indices to rebuild an approximate node tree.
4. For visuals, follow **`_spriteFrame`**, **`_texture`**, **`sp.Skeleton`** data references to the **texture uuid / plist** if present in adjacent chunks or config.

## Editing rules

- **Prefer Cocos Creator** for scene/prefab changes; raw edits to built JSON break easily on re-export.
- If patching JSON: make **minimal** diffs, preserve array lengths and index consistency, and validate in engine after load.

## Version hinting

If the repo also contains **`treasures-of-aztec/`** with `.fire` or `.prefab` sources, treat built `assets/json` as **publish output**; use source prefabs to confirm intent when both exist.

---

## References (knowledge sources)

Pair with **Creator 2.4.15** authoring skill: [cocos-creator-2-4-15/SKILL.md](../cocos-creator-2-4-15/SKILL.md).

| Topic | Resource |
|--------|-----------|
| Creator **2.4** manual (asset workflow, prefabs) | [Cocos Creator 2.4 Manual (EN)](https://docs.cocos.com/creator/2.4/manual/en/) |
| **Asset Manager** / loading bundles at runtime | [Asset Manager Overview](https://docs.cocos.com/creator/2.4/manual/en/asset-manager/asset-manager-overview.html) |
| **Subpackage** / remote resources (build output patterns) | [Subpackage Upgrade Guide](https://docs.cocos.com/creator/2.4/manual/en/asset-manager/subpackage-upgrade.html) |
| **Prefab** serialized concept in editor | [Prefab](https://docs.cocos.com/creator/2.4/manual/en/asset-workflow/prefab.html) |
| Publish / **Web** build pipeline context | [Publish to Web Platforms](https://docs.cocos.com/creator/2.4/manual/en/publish/publish-web.html) |
| **Meta** and UUID (links editor assets to serialized refs) | [Import and Asset Management](https://docs.cocos.com/creator/2.4/manual/en/asset-workflow/asset-management.html) |
| Engine internals (deserialize, component defs) | [cocos-creator/engine (GitHub)](https://github.com/cocos-creator/engine) — search **`deserialize`**, **`_deserialize`**, **`CCClass`** for the 2.x line |

Built `resources/*.json` layout is **not always fully documented** as a standalone spec; treat **editor round-trip** + **engine deserialize** as ground truth when docs are silent.
