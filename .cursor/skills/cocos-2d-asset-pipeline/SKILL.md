---
name: cocos-2d-asset-pipeline
description: >-
  Connects Cocos 2D slot assets: Spine skeletons, TexturePacker-style plist
  sprite sheets, particles, and JPEG/PNG VFX sheets to components seen in
  built JSON (cc.Sprite, SpriteFrame, ParticleSystem). Use when wiring
  treasures-of-aztec or similar source assets to runtime prefabs or when
  interpreting plist + image pairs under assets/effect or assets/images.
---

# Cocos 2D assets (Spine / plist / particles)

## Spine

- Runtime type is commonly **`sp.Skeleton`** (Creator 2.x global `sp`; 3.x may import from `cc/spine`).
- Check **default animation**, **premultiplied alpha**, **mix duration** for snappy slot wins.
- Skins for symbol sets; **slots/attachments** for swap elements tied to game state.

## Plist + sheet image

- **`.plist`** + matching **`.png` / `.jpg`** define frame rects; `SpriteFrame` in JSON references uuid or sub-metadata.
- Watch for **rotated** frames and **trimmed** bounds; wrong settings cause **fringing** or **misaligned** reels.

## Particles and additive VFX

- Blend **additive** VFX against dark backgrounds; verify **dst/src blend** on `cc.Sprite` or particle material matches art intent.
- Heavy particle counts on mobile: prefer **short bursts** and **pooling** over continuous emitters.

## Repo-specific

- Under **`treasures-of-aztec/assets/effect/`**, treat **`mult_vfx_a.jpg`** + **`.plist`** as a **single logical asset**; keep naming stable when regenerating from tools.
- After art changes, re-export **meta-consistent** assets and confirm **built JSON** references still resolve if this repo publishes `assets/json` from the same pipeline.

## Integration order

1. Import texture → sprite frames / atlas.
2. Bind to **`cc.Sprite`** or Spine attachment.
3. Drive animation via **ParticleSystem**, **Animation** clips, or Spine tracks from game state.

---

## References (knowledge sources)

| Topic | Resource |
|--------|-----------|
| **Spine** in Creator **2.4** | [Spine Component](https://docs.cocos.com/creator/2.4/manual/en/components/spine.html) |
| **Particle System** (2.4) | [Particle System Component](https://docs.cocos.com/creator/2.4/manual/en/components/particle-system.html) |
| **Animation** clips / events (2.4) | [Animation](https://docs.cocos.com/creator/2.4/manual/en/animation/) |
| **Sprite** / trim/blend (2.4) | [Sprite Component](https://docs.cocos.com/creator/2.4/manual/en/components/sprite.html) |
| **Spine runtime** concepts (attachments, skins, premultiplied alpha) | [Spine Runtimes Guide](http://en.esotericsoftware.com/spine-runtimes-guide) |
| **Spine** editor authoring | [Spine User Guide](http://en.esotericsoftware.com/spine-user-guide) |
| **TexturePacker → Cocos2d plist** (format family many plists follow) | [TexturePacker — Cocos2d](https://www.codeandweb.com/texturepacker/documentation#cocos2d) |
| **Apple plist** format (XML; Creator often uses same frame keys) | [Property List](https://en.wikipedia.org/wiki/Property_list) |
| Built asset JSON cross-read | [cocos-built-json-bundle/SKILL.md](../cocos-built-json-bundle/SKILL.md) |

Spine–Creator version coupling: match **Spine editor export version** to what **Creator 2.4.15** bundles support (see Spine component docs + project’s `creator.d.ts` if present).

**Related repo skills:** [cocos-creator-2-4-15/SKILL.md](../cocos-creator-2-4-15/SKILL.md), [slot-ux-math-patterns/SKILL.md](../slot-ux-math-patterns/SKILL.md) (HUD / win presentation).
