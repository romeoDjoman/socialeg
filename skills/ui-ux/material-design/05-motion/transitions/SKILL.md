---
name: "Transitions"
description: "Defines M3 transition patterns: container transform, shared-axis, fade-through, and fade, with correct easing/duration pairings."
---

# Transitions — Material Design 3

## Role

Define the four M3 transition patterns for navigating between pages, views, and component states.

## Scope

**Applies to:** Page transitions, view changes, component state swaps.
**Does not apply to:** Micro-interactions within a single state (see `micro-interactions`).

## Source of Truth

- Material Design 3 — Transitions: `https://m3.material.io/styles/motion/transitions/overview`

## Rules

### Four Transition Patterns

1. **Container Transform** — Seamlessly morphs one element into another (e.g., card → detail page). The departing element's container transforms into the arriving element's container.
   - Easing: `emphasized` (300–500ms)
   - Use when there is a clear visual connection between trigger and destination
   - The trigger element visually becomes the new view

2. **Shared Axis** — Elements move together along X, Y, or Z axis. Maintains spatial relationship.
   - **Forward**: outgoing slides out + fades, incoming slides in + fades
   - **Backward**: reverse direction
   - Easing: `emphasized` (300–400ms)
   - Use for sequential navigation (stepper, pagination, tabs)

3. **Fade Through** — Outgoing element fades out, then incoming element fades in. Sequential, not simultaneous.
   - Outgoing: fade out + slight scale down (100–150ms, `standard-accelerate`)
   - Incoming: fade in + slight scale up (200–300ms, `standard-decelerate`)
   - Use for unrelated views (switching between bottom nav destinations)

4. **Fade** — Simple cross-fade. Outgoing and incoming overlap.
   - Duration: 150–300ms
   - Easing: `standard`
   - Use for small content swaps within the same container (tab content)

### Selection Rules

| Scenario | Pattern |
|----------|---------|
| Card → detail view | Container Transform |
| List item → detail | Container Transform |
| Next/previous step | Shared Axis (X or Y) |
| Tab content switch | Fade or Shared Axis |
| Bottom nav destination | Fade Through |
| Dialog open/close | Fade + scale |
| FAB → expanded view | Container Transform |

### Implementation

5. Page transitions should use CSS `@view-transition` API when available, falling back to JS-driven animation.
6. During transitions, disable user input on transitioning surfaces to prevent interaction errors.
7. Coordinate enter/exit timing — outgoing must complete or nearly complete before incoming finishes.
8. All transitions must work with `prefers-reduced-motion: reduce` (instant swap, no animation).

## Capabilities

- Select correct transition pattern for any navigation scenario
- Generate CSS/JS transition implementations
- Coordinate enter/exit timing
- Validate transition patterns against M3 guidelines

## Validation Criteria

| Condition | Result |
|-----------|--------|
| No transition between pages (instant swap) | ⚠️ **Warning** — add appropriate transition |
| Wrong pattern for the navigation type | ⚠️ **Warning** |
| Transition blocks user input for >500ms | ❌ **Failure** |
| `prefers-reduced-motion` causes broken layout | ❌ **Failure** |
| Correct pattern with proper timing | ✅ **Pass** |
