---
name: "Micro-interactions"
description: "Defines M3 micro-interaction patterns: ripple effects, state transitions, loading skeletons, icon morphing, and scroll-driven animations."
---

# Micro-interactions — Material Design 3

## Role

Define small, contextual animations that provide feedback for individual user actions and reinforce the material metaphor.

## Scope

**Applies to:** Ripple effects, state visual transitions, loading patterns, icon animations, scroll effects.
**Does not apply to:** Page-level transitions (see `transitions`), progress indicators (see `feedback-components`).

## Source of Truth

- Material Design 3 — Motion Overview: `https://m3.material.io/styles/motion/overview`
- Material Design 3 — States: `https://m3.material.io/foundations/interaction/states/overview`

## Rules

### Ripple Effect

1. Touch/click ripple emanates from the contact point.
2. Ripple color: content color (e.g., `on-surface`) at **10% opacity** (pressed state overlay).
3. Ripple expands to fill the component bounds, then fades out.
4. Expand duration: `short-4` (200ms), `standard-decelerate` easing.
5. Fade-out duration: `short-3` (150ms), `standard` easing.
6. CSS implementation option:
   ```css
   .ripple {
     position: relative;
     overflow: hidden;
   }
   .ripple::after {
     content: '';
     position: absolute;
     border-radius: 50%;
     background: currentColor;
     opacity: 0;
     transform: scale(0);
     transition: transform 200ms cubic-bezier(0, 0, 0, 1),
                 opacity 150ms cubic-bezier(0.2, 0, 0, 1);
   }
   ```

### State Transitions

7. Hover state: opacity change in `short-2` (100ms), `standard` easing.
8. Focus state: outline/ring appears in `short-3` (150ms), `standard-decelerate`.
9. Pressed state: instant opacity change (no delay).
10. Selection state (checkbox, chip): `short-4` (200ms), `emphasized-decelerate`.

### Loading Skeletons

11. Skeleton screens use placeholder shapes matching the expected content layout.
12. Skeleton fill: `surface-container-highest` with a shimmer animation.
13. Shimmer: horizontal gradient sweep, `extra-long-2` (1000ms) duration, infinite loop.
14. Skeleton shapes should match the approximate size of actual content.
15. Replace skeleton with content using fade-in (`medium-1`, 250ms).

### Icon Morphing

16. Icon transitions (e.g., menu → close, play → pause) use `short-4` (200ms).
17. Easing: `emphasized` for most, `standard` for simple toggles.
18. Use SVG `<animate>` or CSS `transform` for smooth morphs.
19. Maintain icon bounding box size during morph — no layout shift.

### Scroll-Driven Effects

20. Top app bar elevation change on scroll: `short-4` (200ms), `standard`.
21. FAB hide on scroll down, show on scroll up: `medium-2` (300ms), `emphasized`.
22. Parallax effects: use sparingly, respect `prefers-reduced-motion`.
23. Sticky header transitions: `short-4` (200ms).

## Capabilities

- Implement M3-compliant ripple effects
- Generate state transition CSS with correct timing
- Create loading skeleton screens
- Implement icon morphing animations
- Add scroll-driven micro-interactions

## Validation Criteria

| Condition | Result |
|-----------|--------|
| No visual feedback on click/tap | ❌ **Failure** — add ripple or state change |
| Skeleton shimmer too fast (<500ms loop) | ⚠️ **Warning** |
| Icon morph causes layout shift | ❌ **Failure** |
| Micro-interaction duration >400ms | ⚠️ **Warning** — too slow |
| All micro-interactions feel responsive | ✅ **Pass** |
