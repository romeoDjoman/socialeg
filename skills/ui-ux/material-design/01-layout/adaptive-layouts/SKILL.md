---
name: "Adaptive Layouts"
description: "Defines M3 canonical layouts (list-detail, supporting panel, feed) and their adaptation rules across window size classes."
---

# Adaptive Layouts — Material Design 3

## Role

Define the Material Design 3 canonical layout patterns and how they adapt across window size classes to provide consistent, scalable user experiences.

## Scope

**Applies to:**
- Page-level layout pattern selection
- Multi-pane layout behavior
- Content area organization across breakpoints

**Does not apply to:**
- Grid column specifics (see `grid-system`)
- Navigation component selection (see `responsive-breakpoints`)

## Source of Truth

- Material Design 3 — Canonical Layouts: `https://m3.material.io/foundations/layout/canonical-layouts/overview`
- Material Design 3 — Applying Layout: `https://m3.material.io/foundations/layout/applying-layout/window-size-classes`

## Rules

### Canonical Layout Patterns

1. M3 defines three canonical layout patterns:

   **List-Detail (Master-Detail)**
   - Compact: list and detail as separate full-screen pages (navigation-based)
   - Medium: list panel (fixed width ~360dp) + detail panel (flexible)
   - Expanded: list panel + detail panel side-by-side

   **Supporting Panel**
   - Compact: main content full-screen, panel accessed via bottom sheet or navigation
   - Medium: main content + narrow supporting panel (collapsed by default)
   - Expanded: main content + visible supporting panel side-by-side

   **Feed**
   - Compact: single-column card feed
   - Medium: two-column card grid
   - Expanded: three or four-column card grid (centered, max-width constrained)

### Layout Adaptation Rules

2. **Content priority** — At compact sizes, only the primary content is visible. Secondary content moves to separate views or dismissible panels.

3. **Progressive disclosure** — As screen width increases, reveal more content simultaneously rather than making existing content larger.

4. **Panel widths**:
   - Fixed panels: 320–400dp recommended
   - Flexible panels: use remaining space with min-width constraints
   - Maximum content width: 1440dp (center content beyond this)

5. **No wasted space** — On expanded layouts, content should meaningfully fill the available width. Large empty gutters are non-compliant.

6. **Consistent structure** — The same content must be accessible at every breakpoint, even if presented differently (separate page vs. side panel).

### Implementation Patterns

7. Use CSS Grid or Flexbox for multi-pane layouts.
8. Panel visibility toggles should use CSS (`display`, `transform`) not DOM insertion/removal.
9. Transition between single-pane and multi-pane must be smooth (no layout shift).

## Capabilities

- Select the correct canonical layout pattern for a given use case
- Generate multi-pane layout CSS that adapts across breakpoints
- Convert single-breakpoint layouts to adaptive multi-breakpoint layouts
- Validate that all content remains accessible at every breakpoint
- Recommend layout patterns based on content type

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Content inaccessible at a specific breakpoint | ❌ **Failure** |
| Large unused whitespace areas on expanded layouts | ⚠️ **Warning** — consider using space |
| Panel width outside recommended range | ⚠️ **Warning** |
| Layout shift during breakpoint transitions | ❌ **Failure** |
| Canonical layout correctly adapts across all sizes | ✅ **Pass** |
