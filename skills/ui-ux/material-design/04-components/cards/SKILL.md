---
name: "Cards"
description: "Defines M3 card types (elevated, filled, outlined), content structure, interaction patterns, and shape/elevation specifications."
---

# Cards — Material Design 3

## Role

Define M3 card component variants, their content structure, interaction behavior, and visual specifications.

## Scope

**Applies to:** Card components used for content grouping and preview.
**Does not apply to:** Full-page content sections, modal dialogs, or list items.

## Source of Truth

- Material Design 3 — Cards: `https://m3.material.io/components/cards/overview`

## Rules

### Card Types

| Type | Container | Elevation | Border | Use Case |
|------|-----------|-----------|--------|----------|
| **Elevated** | `surface-container-low` | Level 1 | none | Default, needs separation from surface |
| **Filled** | `surface-container-highest` | Level 0 | none | On flat surfaces, visual grouping |
| **Outlined** | `surface` | Level 0 | `outline-variant` 1dp | Distinct boundary, no shadow |

### Card Content Structure

1. Cards follow this content order (all optional):
   - **Media** (image/video) — full-width at top, no padding
   - **Header** — avatar + title + subtitle, 16dp padding
   - **Supporting text** — body content, 16dp padding
   - **Actions** — buttons/icons, 8dp padding, aligned left (buttons) or right (icons)

2. Card shape: **Medium** (12dp border-radius).
3. Card padding: **16dp** internal content padding. Media is flush (no padding).
4. Card min-height: none specified, content-driven.
5. Card max-width: context-dependent, typically spans grid columns.

### Interaction

6. Cards can be **non-interactive** (static content display) or **interactive** (clickable).
7. Interactive cards: entire card surface is the click target. Use `<article>` with a nested `<a>` or `role="button"`.
8. Interactive cards show state layers (hover 8%, pressed 10%).
9. On hover, elevated cards increase to elevation Level 2.
10. Cards MUST NOT contain more than **2 action buttons** and **3 icon buttons**.

### Accessibility

11. Interactive cards need `role="article"` or be wrapped in semantic `<article>` elements.
12. Card title should be a heading element (`<h3>`, `<h4>`) for screen readers.
13. All card images need descriptive `alt` text.

## Capabilities

- Generate any M3 card variant with correct tokens and structure
- Validate card content order and element count
- Apply correct elevation, shape, and interaction states
- Convert non-standard card layouts to M3-compliant structure

## Validation Criteria

| Condition | Result |
|-----------|--------|
| More than 2 action buttons in card | ⚠️ **Warning** |
| Interactive card without semantic markup | ❌ **Failure** |
| Card image without alt text | ❌ **Failure** |
| Wrong border-radius (not 12dp) | ⚠️ **Warning** |
| Compliant card with correct structure | ✅ **Pass** |
