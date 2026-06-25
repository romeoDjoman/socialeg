---
name: "Responsive Breakpoints"
description: "Defines M3 window size classes and the navigation/layout component transitions required at each breakpoint boundary."
---

# Responsive Breakpoints — Material Design 3

## Role

Define the Material Design 3 window size classes and govern how layouts and navigation components must adapt at each breakpoint boundary.

## Scope

**Applies to:**
- Media query breakpoint definitions
- Navigation component selection per breakpoint
- Layout structure changes across screen sizes

**Does not apply to:**
- Content reflow within a single breakpoint (see `grid-system`)
- Component density adjustments (see `spacing-and-density`)

## Source of Truth

- Material Design 3 — Window Size Classes: `https://m3.material.io/foundations/layout/applying-layout/window-size-classes`
- Material Design 3 — Canonical Layouts: `https://m3.material.io/foundations/layout/canonical-layouts/overview`

## Rules

### Window Size Classes

1. M3 defines three primary window size classes:

   | Class | Width Range | Typical Devices | Columns |
   |-------|-------------|-----------------|---------|
   | **Compact** | < 600dp | Phone portrait | 4 |
   | **Medium** | 600–839dp | Tablet portrait, foldable inner | 12 |
   | **Expanded** | 840dp+ | Tablet landscape, desktop | 12 |

2. Additional expanded sub-classes for large screens:

   | Class | Width Range | Use Case |
   |-------|-------------|----------|
   | **Large** | 1200–1599dp | Desktop widescreen |
   | **Extra-large** | 1600dp+ | Ultra-wide monitors |

3. CSS media queries MUST use these breakpoints:
   ```css
   /* Compact (default — mobile-first) */
   /* No media query needed */
   
   /* Medium */
   @media (min-width: 600px) { }
   
   /* Expanded */
   @media (min-width: 840px) { }
   
   /* Large */
   @media (min-width: 1200px) { }
   
   /* Extra-large */
   @media (min-width: 1600px) { }
   ```

### Navigation Component Transitions

4. Navigation MUST change form factor across breakpoints:

   | Window Size | Primary Navigation | Secondary |
   |-------------|--------------------|-----------|
   | **Compact** | Navigation bar (bottom) | — |
   | **Medium** | Navigation rail (side) | Top app bar |
   | **Expanded** | Navigation drawer (side, persistent or modal) | Top app bar |

5. The transition between navigation types must be seamless — no content jump or flash.

### Layout Adaptation Rules

6. **Mobile-first** — Base styles target compact; larger breakpoints add complexity.
7. **No horizontal scroll** at any breakpoint for primary content.
8. **Single-column** layout at compact; **multi-column** at medium and above.
9. Side panels and detail views appear **alongside** content at expanded, **overlaid** or **navigated to** at compact.

## Capabilities

- Generate correct media query sets for M3 breakpoints
- Select appropriate navigation components per breakpoint
- Adapt layout structures across window size classes
- Validate that layouts respond correctly at all breakpoints
- Convert fixed-width designs to responsive M3 layouts

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Non-standard breakpoint values used | ⚠️ **Warning** — should use M3 values |
| Navigation doesn't change across breakpoints | ❌ **Failure** — must adapt |
| Horizontal scroll on primary content | ❌ **Failure** |
| Desktop-first CSS (large is base, mobile is override) | ⚠️ **Warning** — prefer mobile-first |
| All breakpoints tested and functional | ✅ **Pass** |
