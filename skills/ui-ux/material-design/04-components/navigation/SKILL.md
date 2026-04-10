---
name: "Navigation"
description: "Defines all M3 navigation components: navigation bar, rail, drawer, top app bar, tabs, and breadcrumbs with breakpoint-appropriate selection rules."
---

# Navigation — Material Design 3

## Role

Define all M3 navigation components, their specifications, and the rules governing which navigation pattern to use at each breakpoint.

## Scope

**Applies to:** Primary and secondary navigation patterns, app bars, tabs.
**Does not apply to:** In-content links, pagination, action menus.

## Source of Truth

- Material Design 3 — Navigation Bar: `https://m3.material.io/components/navigation-bar/overview`
- Material Design 3 — Navigation Rail: `https://m3.material.io/components/navigation-rail/overview`
- Material Design 3 — Navigation Drawer: `https://m3.material.io/components/navigation-drawer/overview`
- Material Design 3 — Top App Bar: `https://m3.material.io/components/top-app-bar/overview`
- Material Design 3 — Tabs: `https://m3.material.io/components/tabs/overview`

## Rules

### Navigation Bar (Bottom)

- **Used at**: Compact breakpoint (< 600dp)
- Height: 80dp
- 3–5 destinations (never more than 5)
- Items: icon (24dp) + label (Label Medium)
- Active indicator: pill shape, `secondary-container`
- Must use `<nav>` with `role="navigation"`

### Navigation Rail (Side)

- **Used at**: Medium breakpoint (600–839dp)
- Width: 80dp
- Vertically aligned icons + optional labels
- Can include a FAB at top
- Same 3–5 destination limit
- Active indicator: pill, `secondary-container`

### Navigation Drawer

- **Used at**: Expanded breakpoint (840dp+)
- Standard (persistent) width: 360dp
- Modal (overlay) width: 360dp
- Items: icon (24dp) + label (Label Large) + optional badge
- Active item: `secondary-container` fill
- Sections separated by dividers
- Maximum recommended: 8–12 destinations with grouping

### Top App Bar

| Variant | Height | Title | Actions |
|---------|--------|-------|---------|
| **Center-aligned** | 64dp | Centered, Title Large | 1 trailing |
| **Small** | 64dp | Left-aligned, Title Large | Up to 3 trailing |
| **Medium** | 112dp (expanded) | Below bar, Headline Small | Up to 3 trailing |
| **Large** | 152dp (expanded) | Below bar, Headline Medium | Up to 3 trailing |

- Background: `surface`, scrolls to `surface-container`
- Leading element: navigation icon or menu icon
- Trailing elements: action icons (24dp each)
- On scroll: medium/large variants collapse to small height

### Tabs

- **Primary tabs**: full-width, for top-level content division
- **Secondary tabs**: inline, for sub-content within a section
- Tab count: 2–7 recommended
- Active indicator: primary color, 3dp underline
- Font: Title Small (14px, 500 weight)
- Tabs MUST NOT be used for navigation between unrelated pages

### Rules

1. Navigation type MUST change at breakpoints (see `responsive-breakpoints`).
2. Current location MUST be visually indicated in all navigation components.
3. Navigation labels MUST be clear, concise (1–2 words).
4. Icons MUST be Material Symbols or equivalent system icons.
5. Semantic `<nav>` element required for all navigation regions.
6. `aria-current="page"` on the active navigation item.

## Capabilities

- Select correct navigation component for any breakpoint
- Generate compliant navigation HTML/CSS
- Validate navigation destination count and labeling
- Implement scroll-responsive app bar behavior
- Fix non-compliant navigation patterns

## Validation Criteria

| Condition | Result |
|-----------|--------|
| More than 5 destinations in nav bar/rail | ❌ **Failure** |
| No visual indicator for current location | ❌ **Failure** |
| Navigation bar used on desktop (expanded) | ❌ **Failure** — use drawer/rail |
| Missing `<nav>` semantic element | ❌ **Failure** |
| All navigation rules satisfied | ✅ **Pass** |
