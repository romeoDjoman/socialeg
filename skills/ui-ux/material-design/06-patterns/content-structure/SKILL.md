---
name: "Content Structure"
description: "Defines M3 content organization patterns: progressive disclosure, grouping with cards/sections, empty states, and placeholder content rules."
---

# Content Structure — Material Design 3

## Role

Define how to structure and organize content within M3 interfaces, including progressive disclosure, content grouping, and handling of empty/loading states.

## Scope

**Applies to:** Content layout patterns, empty states, content loading, section organization.
**Does not apply to:** Navigation structure (see `navigation`), grid layout (see `grid-system`).

## Source of Truth

- Material Design 3 — Foundations: `https://m3.material.io/foundations`
- Material Design 3 — Components (Cards, Lists, Dividers)

## Rules

### Progressive Disclosure

1. Show only the information needed for the current task. Additional details are available on demand.
2. Techniques: expandable sections, "show more" links, detail views, tabbed content.
3. **Primary content** is always visible. **Secondary content** is one interaction away. **Tertiary content** is two interactions away.
4. Never hide critical actions or safety information behind progressive disclosure.

### Content Grouping

5. **Cards** — for discrete, self-contained content units (articles, products, profiles).
6. **Sections with headers** — for categorized content within a page (settings groups, form sections).
7. **Dividers** — for items within a list that share the same category but are distinct entries.
8. **Surface color changes** — use `surface-container` variants to visually separate regions.

9. Grouping hierarchy:
   - Tight (8–12dp): items within the same logical unit
   - Medium (16–24dp): groups within the same section
   - Wide (32–48dp): distinct sections on the page

### Empty States

10. Empty states MUST include:
    - **Visual** — an illustration or icon (not a broken/error icon)
    - **Headline** — what this area is for (Title Medium)
    - **Description** — why it's empty + what to do (Body Medium)
    - **Action** — a button to resolve the empty state (if applicable)

11. Empty state illustrations should be simple, using M3 colors (primary, tertiary).
12. Center empty state content vertically and horizontally in the available space.
13. Do NOT show a blank/white area without any empty state guidance.

### Loading States

14. Use **skeleton screens** for initial page loads (see `micro-interactions`).
15. Use **progress indicators** for action-triggered loading (see `feedback-components`).
16. Preserve layout stability during loading — no content jumps when data arrives.
17. If loading takes > 3 seconds, show a determinate progress indicator or message.

### Content Order

18. Most important/actionable content first (top of page, top of list).
19. Metadata and supporting info after primary content.
20. Actions at the end of a content block or in a fixed position (FAB, app bar).

## Capabilities

- Design content structures with correct grouping and spacing
- Generate empty state designs with M3-compliant visuals
- Implement progressive disclosure patterns
- Validate content structure against M3 principles

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Empty area with no empty state | ❌ **Failure** |
| Content jumps during loading | ❌ **Failure** |
| Critical info hidden behind progressive disclosure | ❌ **Failure** |
| Clear, logical content grouping | ✅ **Pass** |
