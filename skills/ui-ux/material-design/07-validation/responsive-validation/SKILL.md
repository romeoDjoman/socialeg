---
name: "Responsive Validation"
description: "Validates layouts across all M3 window size classes, verifying navigation transitions, grid correctness, touch targets, and content accessibility at each breakpoint."
---

# Responsive Validation — Material Design 3

## Role

Validate that web interfaces correctly adapt across all M3 window size classes, with appropriate navigation, layout, and interaction changes at each breakpoint.

## Scope

**Applies to:** All responsive layouts built using the M3 skill stack.
**Does not apply to:** Fixed-width or print layouts.

## Source of Truth

- See `01-layout/responsive-breakpoints` for breakpoint definitions
- See `01-layout/adaptive-layouts` for canonical layout rules
- See `04-components/navigation` for navigation transition rules

## Rules

### Test Viewports

1. Test at these minimum viewport widths:
   | Viewport | Width | Window Size Class |
   |----------|-------|-------------------|
   | Mobile portrait | 360px | Compact |
   | Mobile landscape | 640px | Medium |
   | Tablet portrait | 768px | Medium |
   | Tablet landscape | 1024px | Expanded |
   | Desktop | 1280px | Large |
   | Desktop wide | 1920px | Extra-large |

### Validation Checks per Viewport

**V1: Grid Structure**
- Correct column count (4 at compact, 12 at medium+)
- Margins present and correct (16dp compact, 24dp medium+)
- Gutters consistent
- Content centered with max-width at large viewports

**V2: Navigation**
- Compact: navigation bar (bottom) present, ≤ 5 items
- Medium: navigation rail (side) present
- Expanded: navigation drawer (side) present
- Active state indicated at current location
- Navigation transition smooth between breakpoints

**V3: Layout Adaptation**
- No horizontal scroll at any viewport
- Content accessible at every viewport (nothing hidden/unreachable)
- Multi-pane layouts collapse correctly at smaller viewports
- No excessive empty space at large viewports
- Content max-width applied (≤ 1440dp recommended)

**V4: Touch Targets (Mobile)**
- At compact/medium: all targets ≥ 48×48px
- Adequate spacing between adjacent targets
- No overlapping click areas

**V5: Typography Scaling**
- Text remains readable at all viewports
- Line length stays within 45–80 characters for body text
- No text overflow or truncation of essential content

**V6: Component Adaptation**
- Dialogs: full-screen at compact, overlay at expanded
- Cards: single-column at compact, multi-column at expanded
- Tables: horizontal scroll or reflow at compact
- Forms: single-column at compact

### Test Procedure

2. For each viewport (V1–V6):
   - Resize browser to target width
   - Verify all V-checks
   - Document any failures with screenshot/description
   - Test both portrait and landscape where applicable

3. Test breakpoint transitions by slowly resizing — no layout jumps or flashes during resize.

## Capabilities

- Validate layouts at all 6 test viewports
- Check navigation component transitions
- Verify grid structure per breakpoint
- Identify horizontal scroll issues
- Generate per-viewport compliance report

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Horizontal scroll on primary content | ❌ **Failure** |
| Navigation doesn't change at breakpoints | ❌ **Failure** |
| Content unreachable at any viewport | ❌ **Failure** |
| Layout jump during resize transition | ⚠️ **Warning** |
| Wrong column count for viewport | ⚠️ **Warning** |
| All viewports pass all checks | ✅ **Pass** |
