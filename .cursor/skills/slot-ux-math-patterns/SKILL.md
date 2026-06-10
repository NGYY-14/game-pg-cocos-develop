---
name: slot-ux-math-patterns
description: >-
  Designs and reviews HTML5 slot flows in the PG Soft–class UX band: spin
  cadence, win presentation tiers, free-spin and multiplier UX, turbo/skip,
  and separation of presentation from outcome. Use when implementing HUD,
  state machines, bonus transitions, or auditing client vs server trust
  boundaries—not for cloning proprietary art or math sheets.
---

# Slot UX and math boundaries (PG-class reference)

## Presentation vs outcome

- **Server or authoritative RNG** defines the round outcome; client **animates** and **displays** it.
- Client code may **predict** animation length from outcome payload; it must not **invent** pays that contradict the server.
- Document explicitly where **`spinResult`**, **`roundId`**, or equivalent is consumed.

## State machine (client)

Common top-level modes:

- **Idle** — input enabled, balance visible.
- **Spinning** — reels scroll; inputs may be limited.
- **Settling** — anticipation, near-miss, or feature tease.
- **Win** — line/ways count-up, big-win ladder, feature intro.
- **Feature** — free spins, picks, hold-and-spin style loops as designed.
- **Recovery** — reconnect, resume interrupted round.

Prefer **one authoritative client state** plus **queued events** from server over ad-hoc booleans.

## UX patterns (industry-standard, not asset-specific)

- **Win cadence**: small wins short; large wins escalate music/VFX tiers.
- **Multiplier display**: show **current** and **next** mult clearly during bonus; avoid ambiguous stacked numbers.
- **Skip / turbo**: fast-forward **presentation** only; do not change settled outcome.
- **Free-spin counter**: remaining spins + running total win; consistent placement across base and feature.

## Config-driven UI

- Pays, symbol sets, and copy often live in **`config.*.json`** or similar; UI should **bind** to ids, not hardcode strings scattered in components.

## Testing mindset

- Edge cases: **zero win**, **max win cap**, **last spin of feature**, **interrupted network**, **minimum bet**.
- Format currency and **decimal places** consistently with locale rules from product spec.

---

## References (knowledge sources)

Use these for **terminology**, **UI/UX norms**, **i18n**, and **regulatory context**—not to reproduce third-party game math or assets.

| Topic | Resource |
|--------|-----------|
| **Industry vendor** (product landscape, responsible gaming statements) | [PG SOFT](https://www.pgsoft.com/en/) |
| **Locale-safe currency / number display** (client HUD) | [MDN — Intl.NumberFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat) |
| **State pattern** (clean client mode switching) | [Refactoring Guru — State](https://refactoring.guru/design-patterns/state) |
| **Offline / optimistic UI** pitfalls (trust boundary mental model) | [MDN — Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) + app-level idempotency / `roundId` conventions |
| **Testing labs** (why server authority and audit trails matter in real products) | [Gaming Laboratories International (GLI)](https://gaminglabs.com/) |

**Related repo skills:** [cocos-creator-2-4-15/SKILL.md](../cocos-creator-2-4-15/SKILL.md) (Widget, Canvas, multi-resolution), [slot-client-reverse/SKILL.md](../slot-client-reverse/SKILL.md) (JS/CSS/build shell).
