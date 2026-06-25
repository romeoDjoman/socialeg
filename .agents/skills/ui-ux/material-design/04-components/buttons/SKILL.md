---
name: "Buttons"
description: "Defines all M3 button types (filled, outlined, text, elevated, tonal), FABs, icon buttons, and segmented buttons with states, sizing, and shape tokens."
---

# Buttons — Material Design 3

## Role

Define the complete set of M3 button components, their variants, usage rules, states, and implementation specifications.

## Scope

**Applies to:** All clickable action elements: common buttons, FABs, icon buttons, segmented buttons.
**Does not apply to:** Navigation links styled as text, toggle switches, chips.

## Source of Truth

- Material Design 3 — Buttons: `https://m3.material.io/components/buttons/overview`
- Material Design 3 — FABs: `https://m3.material.io/components/floating-action-button/overview`
- Material Design 3 — Icon Buttons: `https://m3.material.io/components/icon-buttons/overview`
- Material Design 3 — Segmented Buttons: `https://m3.material.io/components/segmented-buttons/overview`

## Rules

### Common Button Types (by emphasis, high → low)

| Type | Container | Text Color | Use Case | Shape |
|------|-----------|-----------|----------|-------|
| **Filled** | `primary` | `on-primary` | Primary action (1 per screen area) | Full (20dp radius) |
| **Filled Tonal** | `secondary-container` | `on-secondary-container` | Secondary action, lower emphasis | Full (20dp radius) |
| **Elevated** | `surface-container-low` + shadow | `primary` | Needs separation from background | Full (20dp radius) |
| **Outlined** | transparent + `outline` border | `primary` | Medium emphasis, alternative action | Full (20dp radius) |
| **Text** | transparent | `primary` | Lowest emphasis, inline actions | Full (20dp radius) |

### Button Sizing

| Property | Value |
|----------|-------|
| Height | 40dp |
| Min width | 48dp |
| Horizontal padding | 24dp (16dp with icon) |
| Icon size | 18dp |
| Icon-label gap | 8dp |
| Font | Label Large (14px, 500 weight) |

### FAB (Floating Action Button)

| Variant | Size | Icon | Shape |
|---------|------|------|-------|
| Standard FAB | 56dp | 24dp | Large (16dp radius) |
| Small FAB | 40dp | 24dp | Medium (12dp radius) |
| Large FAB | 96dp | 36dp | Extra Large (28dp radius) |
| Extended FAB | 56dp height | 24dp + text | Large (16dp radius) |

- FAB color: `primary-container` / `on-primary-container`
- Position: bottom-right, 16dp from edges
- Maximum **one primary FAB** per screen

### Icon Buttons

- Standard: 48dp touch target, 24dp icon, transparent background
- Filled: 40dp container, `primary` fill
- Outlined: 40dp container, `outline` border
- All require `aria-label` (no visible text)

### Usage Rules

1. **One filled button per group** — don't place multiple filled buttons side-by-side.
2. Button text: **sentence case** ("Save changes", not "SAVE CHANGES" or "Save Changes").
3. Maximum button label length: **~4 words**.
4. Buttons MUST use `<button>` element (not `<div>` or `<a>` for actions).
5. Icon-only buttons MUST have `aria-label`.
6. Disabled buttons: 38% content opacity, 12% container opacity, no state layers.

## Capabilities

- Generate any M3 button variant with correct tokens
- Select appropriate button type based on emphasis level
- Validate button hierarchy within a page section
- Fix incorrect button implementations
- Apply correct states (hover, focus, pressed, disabled)

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Multiple filled buttons in same group | ⚠️ **Warning** |
| Button uses `<div>` instead of `<button>` | ❌ **Failure** |
| Icon button missing `aria-label` | ❌ **Failure** |
| ALL CAPS button text | ⚠️ **Warning** — use sentence case |
| All button rules satisfied | ✅ **Pass** |
