---
name: "Feedback Components"
description: "Defines M3 progress indicators, tooltips, badges, chips, and dividers — components that communicate status, metadata, and supplementary information."
---

# Feedback Components — Material Design 3

## Role

Define M3 components that communicate system status, provide supplementary information, or display metadata: progress indicators, tooltips, badges, chips, and dividers.

## Scope

**Applies to:** Status indicators, informational overlays, metadata tags, content separators.
**Does not apply to:** Dialogs, snackbars (see `dialogs`), navigation (see `navigation`).

## Source of Truth

- Material Design 3 — Progress Indicators: `https://m3.material.io/components/progress-indicators/overview`
- Material Design 3 — Tooltips: `https://m3.material.io/components/tooltips/overview`
- Material Design 3 — Badges: `https://m3.material.io/components/badges/overview`
- Material Design 3 — Chips: `https://m3.material.io/components/chips/overview`
- Material Design 3 — Dividers: `https://m3.material.io/components/dividers/overview`

## Rules

### Progress Indicators

| Type | Variant | Dimensions | Color |
|------|---------|-----------|-------|
| **Linear** | Determinate | 4dp height, full width | Track: `surface-container-highest`, Indicator: `primary` |
| **Linear** | Indeterminate | 4dp height, full width | Same, animated |
| **Circular** | Determinate | 48dp diameter, 4dp stroke | `primary` |
| **Circular** | Indeterminate | 48dp diameter, 4dp stroke | `primary`, rotating |

- Use determinate when progress is measurable, indeterminate when it's not.
- Always use `role="progressbar"` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax` for determinate.
- Indeterminate: `aria-busy="true"` on the loading region.

### Tooltips

- **Plain**: simple text, `inverse-surface` background, Body Small text, 4dp radius
- **Rich**: multi-line with optional title and action, `surface-container` background, 12dp radius
- Appear after ~500ms hover delay, dismiss on mouse leave
- Touch: appear on long-press, dismiss on release
- Position: above element preferred, auto-flip if edge collision
- Max width: 200dp (plain), 320dp (rich)
- MUST NOT contain essential information (use visible text instead)

### Badges

- **Small dot**: 6dp circle, `error` color, no text
- **Large**: min 16dp, `error` background, `on-error` text, Label Small font
- Position: top-right corner of the parent icon/element
- Max characters: 4 digits (show "999+" for larger)
- Use `aria-label` or `aria-describedby` to announce badge count

### Chips

| Type | Interaction | Use Case |
|------|------------|----------|
| **Assist** | Tappable | Smart suggestions, quick actions |
| **Filter** | Toggleable | Filtering content sets |
| **Input** | Removable | User-entered data (tags, recipients) |
| **Suggestion** | Tappable | Contextual recommendations |

- Height: 32dp
- Shape: Small (8dp radius)
- Font: Label Large (14px, 500 weight)
- Optional leading icon (18dp) and trailing remove icon (18dp)
- Filter chips show checkmark when selected

### Dividers

- **Full-width**: 1dp, `outline-variant` color, full container width
- **Inset**: 16dp indent from leading edge
- **Middle inset**: 16dp indent from both edges
- Use `<hr>` or `role="separator"`
- Dividers indicate content grouping boundaries, not decoration

## Capabilities

- Generate any feedback component with correct tokens
- Select appropriate component for the communication need
- Implement accessible progress indicators with ARIA
- Validate tooltip and badge usage patterns

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Essential info only in tooltip | ❌ **Failure** — make visible |
| Progress bar without ARIA role | ❌ **Failure** |
| Badge without accessible announcement | ⚠️ **Warning** |
| Chip exceeds recommended content length | ⚠️ **Warning** |
| All feedback components compliant | ✅ **Pass** |
