---
name: "Motion Principles"
description: "Defines M3 motion philosophy (informative, focused, expressive), easing curves, and duration token system."
---

# Motion Principles — Material Design 3

## Role

Establish the foundational motion system for M3: principles, easing curves, and duration tokens that govern all animations and transitions.

## Scope

**Applies to:** All CSS animations, transitions, and JavaScript-driven motion.
**Does not apply to:** Video/media playback, scroll behavior (partially in `micro-interactions`).

## Source of Truth

- Material Design 3 — Motion Overview: `https://m3.material.io/styles/motion/overview`
- Material Design 3 — Easing and Duration: `https://m3.material.io/styles/motion/easing-and-duration/overview`

## Rules

### Motion Principles

1. **Informative** — Motion tells the user what happened, where things came from, and where they went.
2. **Focused** — Motion draws attention to what matters without distracting from the task.
3. **Expressive** — Motion celebrates moments and reinforces brand personality.

### Easing Curves

| Token | CSS Value | Use Case |
|-------|-----------|----------|
| `emphasized` | `cubic-bezier(0.2, 0, 0, 1)` | Most transitions (default) |
| `emphasized-decelerate` | `cubic-bezier(0.05, 0.7, 0.1, 1)` | Enter/appear animations |
| `emphasized-accelerate` | `cubic-bezier(0.3, 0, 0.8, 0.15)` | Exit/disappear animations |
| `standard` | `cubic-bezier(0.2, 0, 0, 1)` | Small utility animations |
| `standard-decelerate` | `cubic-bezier(0, 0, 0, 1)` | Enter for small components |
| `standard-accelerate` | `cubic-bezier(0.3, 0, 1, 1)` | Exit for small components |

### Duration Tokens

| Token | Values | Use Case |
|-------|--------|----------|
| `short-1` | 50ms | Micro-interactions, ripple start |
| `short-2` | 100ms | Selection toggle, color change |
| `short-3` | 150ms | Icon morph, small state change |
| `short-4` | 200ms | Component state transition |
| `medium-1` | 250ms | Small component enter/exit |
| `medium-2` | 300ms | Standard component transition |
| `medium-3` | 350ms | Medium component enter/exit |
| `medium-4` | 400ms | Standard page element transition |
| `long-1` | 450ms | Complex component transition |
| `long-2` | 500ms | Page-level transition |
| `long-3` | 550ms | Complex layout change |
| `long-4` | 700ms | Full-page transition |
| `extra-long-1` | 800ms | Multi-element orchestration |
| `extra-long-2` | 1000ms | Extended orchestrated sequences |

### CSS Implementation

4. Declare motion tokens as CSS custom properties:
   ```css
   :root {
     --md-sys-motion-easing-emphasized: cubic-bezier(0.2, 0, 0, 1);
     --md-sys-motion-easing-emphasized-decelerate: cubic-bezier(0.05, 0.7, 0.1, 1);
     --md-sys-motion-easing-emphasized-accelerate: cubic-bezier(0.3, 0, 0.8, 0.15);
     --md-sys-motion-easing-standard: cubic-bezier(0.2, 0, 0, 1);
     --md-sys-motion-easing-standard-decelerate: cubic-bezier(0, 0, 0, 1);
     --md-sys-motion-easing-standard-accelerate: cubic-bezier(0.3, 0, 1, 1);
     --md-sys-motion-duration-short-1: 50ms;
     --md-sys-motion-duration-short-2: 100ms;
     /* ... etc ... */
   }
   ```

5. **ALWAYS respect `prefers-reduced-motion`**:
   ```css
   @media (prefers-reduced-motion: reduce) {
     *, *::before, *::after {
       animation-duration: 0.01ms !important;
       transition-duration: 0.01ms !important;
     }
   }
   ```

6. Enter animations use **decelerate** easing. Exit animations use **accelerate** easing.
7. No animation should exceed **1000ms**. Longer feels sluggish.
8. No animation should block user interaction.

## Capabilities

- Generate CSS custom properties for all motion tokens
- Select correct easing/duration pair for any transition type
- Implement `prefers-reduced-motion` support
- Validate motion timing against M3 standards

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Animation exceeds 1000ms | ⚠️ **Warning** |
| `prefers-reduced-motion` not handled | ❌ **Failure** |
| Linear easing used for UI transitions | ⚠️ **Warning** — use M3 curves |
| Enter animation uses accelerate easing | ⚠️ **Warning** — should decelerate |
| All motion uses M3 tokens | ✅ **Pass** |
