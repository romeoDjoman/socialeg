---
name: "Spacing and Density"
description: "Defines the M3 spatial scale based on 4dp/8dp increments, density levels, and padding/margin token system for consistent component and content spacing."
---

# Spacing and Density — Material Design 3

## Role

Establish the spatial scale system and density controls that govern all spacing within Material Design 3 interfaces. Every margin, padding, and gap must derive from this system.

## Scope

**Applies to:**
- Component internal padding and margins
- Space between components and content sections
- Density adjustments for information-dense interfaces
- Icon sizing and spacing

**Does not apply to:**
- Grid-level columns and gutters (see `grid-system`)
- Typography line-height (see `type-scale`)

## Source of Truth

- Material Design 3 — Layout: `https://m3.material.io/foundations/layout/understanding-layout/overview`
- Material Design 3 — Spacing methods: `https://m3.material.io/foundations/layout/understanding-layout/spacing`

## Rules

### Base Spatial Scale

1. **Base unit: 4dp.** All spacing values MUST be multiples of 4dp.

2. **Primary scale** (most common values):
   | Token | Value |
   |-------|-------|
   | `--md-sys-spacing-0` | 0dp |
   | `--md-sys-spacing-1` | 4dp |
   | `--md-sys-spacing-2` | 8dp |
   | `--md-sys-spacing-3` | 12dp |
   | `--md-sys-spacing-4` | 16dp |
   | `--md-sys-spacing-5` | 24dp |
   | `--md-sys-spacing-6` | 32dp |
   | `--md-sys-spacing-7` | 48dp |
   | `--md-sys-spacing-8` | 64dp |

3. **8dp is the standard increment** for most component spacing. Use 4dp only for tight internal spacing (e.g., icon-to-label gaps).

### Density Levels

4. M3 supports three density levels:
   - **Default** — Standard spacing, optimized for touch (mobile-first)
   - **Comfortable** — Slightly reduced spacing, suitable for desktop with mouse input
   - **Compact** — Minimum spacing, for data-dense interfaces (tables, admin panels)

5. Density adjustments reduce **vertical padding** on components, NOT horizontal padding or font sizes.

6. Density reduction increments: each level removes **4dp** from top and bottom padding.

### Spacing Rules

7. **Consistent axis spacing** — Horizontal and vertical spacing should use the same scale but may use different values appropriate to the axis.

8. **Content grouping** — Related items use tighter spacing (8–12dp); unrelated sections use larger spacing (24–48dp).

9. **Breathing room** — Sections and major content blocks must have at least **24dp** vertical spacing between them.

10. **Icon spacing** — Icons within buttons/labels: **8dp** gap between icon and text. Standalone icon padding: **12dp** minimum.

## Capabilities

- Generate CSS custom properties for the full spacing scale
- Apply correct spacing to any component layout
- Adjust density level for an entire interface or specific sections
- Identify spacing inconsistencies in existing layouts
- Convert arbitrary spacing to the nearest M3 scale value

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Spacing value not a multiple of 4dp | ❌ **Failure** — snap to nearest scale value |
| Adjacent content sections with less than 24dp separation | ⚠️ **Warning** — review grouping intent |
| Density adjustment changes font size instead of padding | ❌ **Failure** |
| Arbitrary "magic number" spacing without token reference | ⚠️ **Warning** — use scale tokens |
| All spacing follows the scale | ✅ **Pass** |
