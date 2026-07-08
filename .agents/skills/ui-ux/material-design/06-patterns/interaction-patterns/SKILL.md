---
name: "Interaction Patterns"
description: "Defines M3 interaction conventions: touch/click targets, gestures, selection patterns, search/filter/sort, and bulk action UX."
---

# Interaction Patterns — Material Design 3

## Role

Define standard M3 interaction patterns for user input, selection, search, and manipulation of content.

## Scope

**Applies to:** Click/touch targets, gesture handling, selection UX, search/filter/sort UI.
**Does not apply to:** Form input validation (see `forms`), navigation gestures (see `navigation`).

## Source of Truth

- Material Design 3 — Interaction States: `https://m3.material.io/foundations/interaction/states/overview`
- Material Design 3 — Selection: `https://m3.material.io/foundations`

## Rules

### Touch/Click Targets

1. Minimum target size: **48 × 48dp**. Visual element can be smaller if touch area extends via padding.
2. Minimum spacing between targets: **8dp** (edge to edge).
3. Preferred target size for primary actions: **56dp** (FAB size).
4. Touch targets MUST NOT overlap.

### Gesture Handling

5. Supported web gestures:
   | Gesture | Action | Component Examples |
   |---------|--------|-------------------|
   | **Tap** | Primary action | Buttons, list items, cards |
   | **Long-press** | Secondary action, selection start | List items, cards |
   | **Swipe horizontal** | Dismiss, reveal actions | List items, bottom sheets |
   | **Swipe vertical** | Scroll, pull-to-refresh | Content areas |
   | **Drag** | Reorder, move | List items, chips |

6. **Swipe actions are optional and hidden** — always provide an alternative visible action.
7. Gestures must have **visual affordances** (e.g., handle icon for drag, slight peek for swipe).
8. On desktop, gestures should have mouse equivalents (right-click menu, drag handles).

### Selection Patterns

9. **Single selection**: radio buttons, dropdown menus, segmented buttons.
10. **Multiple selection**: checkboxes, filter chips.
11. **Range selection**: shift+click for lists/tables.
12. Selection mode entry: long-press first item, or "Select" action button.
13. When in selection mode: show count, provide bulk actions, offer "Select all" and "Clear".
14. Selected items: `secondary-container` background highlight.

### Search, Filter, Sort

15. **Search**: top app bar search icon → expanding search field, or persistent search bar.
16. Search field: full-width, `surface-container-high` background, leading search icon, trailing clear icon.
17. **Filter**: use filter chips or dropdown menus above the content list.
18. Active filters must be visually indicated (filled chip, badge count).
19. **Sort**: dropdown or menu with sort options. Indicate current sort direction (arrow icon).
20. "Clear all filters" action must always be available when filters are active.

### Bulk Actions

21. Bulk action toolbar appears at top when items are selected.
22. Toolbar shows: selection count, available bulk actions, close/cancel.
23. Destructive bulk actions MUST require confirmation dialog.

## Capabilities

- Validate touch target sizes and spacing
- Implement selection patterns (single, multi, range)
- Generate search/filter/sort UI components
- Add gesture support with visible alternatives
- Design bulk action workflows

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Touch target below 48×48dp | ❌ **Failure** |
| Gesture with no visible alternative | ❌ **Failure** |
| Destructive bulk action without confirmation | ❌ **Failure** |
| Active filters with no "clear" option | ⚠️ **Warning** |
| All interaction patterns compliant | ✅ **Pass** |
