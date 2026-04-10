---
name: "Grid System"
description: "Defines and enforces Material Design 3 column grid systems for responsive web interfaces, including columns, margins, gutters, and body regions."
---

# Grid System — Material Design 3

## Role

Define and apply Material Design 3 grid systems for web interfaces, ensuring all content is placed within a structured, predictable spatial framework.

## Scope

**Applies to:**
- All page-level and section-level layout structures
- Content placement and alignment
- Responsive grid adaptation across breakpoints

**Does not apply to:**
- Internal component layout (component padding/spacing handled by `spacing-and-density`)
- Flexible/freeform art-directed layouts outside the grid (explicitly flagged)

## Source of Truth

- Material Design 3 — Layout: `https://m3.material.io/foundations/layout/understanding-layout/overview`
- Material Design 3 — Applying Layout: `https://m3.material.io/foundations/layout/applying-layout/window-size-classes`

## Rules

### Column Grid Structure

1. The M3 grid uses a **column-based layout** with three components: **columns**, **gutters**, and **margins**.

2. Column counts by window size class:
   - **Compact** (< 600dp): **4 columns**
   - **Medium** (600–839dp): **12 columns** (8 columns also acceptable)
   - **Expanded** (840dp+): **12 columns**

3. **Gutters** (space between columns): minimum **16dp**, recommended **24dp** for expanded layouts.

4. **Margins** (outer padding of the grid):
   - Compact: **16dp**
   - Medium: **24dp**
   - Expanded: **24dp** minimum, content may be centered with max-width

5. **Content max-width**: recommended **1440dp** for expanded layouts to prevent excessive line lengths.

### Grid Usage Rules

6. **All primary content MUST be placed within the column grid.** Arbitrary absolute positioning is forbidden for structural elements.

7. Content sections span a minimum of 1 column and a maximum of all available columns.

8. **Full-bleed elements** (e.g., hero images) may extend beyond margins but must be explicitly justified.

9. Nested grids are permitted for complex layouts but must maintain gutter consistency.

### CSS Implementation

10. Use CSS Grid (`display: grid`) as the primary layout mechanism.

11. Grid template columns should use `repeat()` with fractional units:
    ```css
    /* Compact */
    grid-template-columns: repeat(4, 1fr);
    
    /* Medium / Expanded */
    grid-template-columns: repeat(12, 1fr);
    ```

12. Gutters are implemented via `column-gap` and `row-gap`.

13. Margins are implemented via `padding-inline` on the grid container.

## Capabilities

- Generate compliant grid CSS for any window size class
- Fix incorrect grid implementations (missing gutters, wrong column counts)
- Convert arbitrary layouts to grid-based layouts
- Explain grid structure decisions
- Validate column span calculations

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Content placed outside the column grid without justification | ❌ **Failure** |
| Wrong column count for the window size class | ❌ **Failure** |
| Missing or incorrect gutters | ⚠️ **Warning** — must use standard values |
| Missing margins on grid container | ❌ **Failure** |
| Non-responsive layout (single breakpoint only) | ❌ **Failure** |
| All grid rules satisfied | ✅ **Pass** |
