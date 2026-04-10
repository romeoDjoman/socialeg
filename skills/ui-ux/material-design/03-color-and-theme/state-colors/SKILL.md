---
name: "State Colors"
description: "Defines M3 interactive state layer opacities, disabled state styling, and semantic status color mappings (error, success, warning, info)."
---

# State Colors — Material Design 3

## Role

Define how colors change in response to user interaction states and system status, using M3's state layer system and semantic status colors.

## Scope

**Applies to:**
- Interactive element state visuals (hover, focus, pressed, dragged, disabled)
- Semantic status indicators (error, success, warning, info)
- State layer overlay implementation

**Does not apply to:**
- Base color role definitions (see `color-system`)
- Theme switching (see `light-dark-themes`)

## Source of Truth

- Material Design 3 — States: `https://m3.material.io/foundations/interaction/states/overview`
- Material Design 3 — Color Roles: `https://m3.material.io/styles/color/roles`

## Rules

### State Layer System

1. M3 uses a **state layer** — a semi-transparent overlay on the component's surface — to indicate interaction state. The layer color matches the component's content color (typically `on-surface` or `primary`).

2. State layer opacity values:

| State | Opacity | Description |
|-------|---------|-------------|
| **Enabled** | 0% | Default, no overlay |
| **Hovered** | 8% | Mouse pointer over element |
| **Focused** | 10% | Keyboard focus on element |
| **Pressed** | 10% | Active press/click |
| **Dragged** | 16% | Element being dragged |

3. CSS implementation using pseudo-elements or background blending:
   ```css
   .interactive-element:hover::before {
     content: '';
     position: absolute;
     inset: 0;
     background: currentColor;
     opacity: 0.08;
     border-radius: inherit;
     pointer-events: none;
   }
   ```

### Disabled State

4. Disabled elements use:
   - **Content** (text/icon): `on-surface` at **38% opacity**
   - **Container** (background): `on-surface` at **12% opacity**
   
5. Disabled elements MUST NOT show hover, focus, or pressed states.
6. Disabled elements should convey their disabled nature through both opacity AND cursor (`cursor: not-allowed` or `cursor: default`).

### Semantic Status Colors

7. Status color mapping:

| Status | Color Role | Usage |
|--------|-----------|-------|
| **Error** | `--md-sys-color-error` | Validation errors, destructive actions |
| **Success** | Custom: green-toned | Completion, approval (not in M3 default scheme) |
| **Warning** | Custom: yellow/amber-toned | Caution, non-blocking issues |
| **Info** | `--md-sys-color-tertiary` or custom | Neutral information, tips |

8. Success, warning, and info are **not part of the M3 default scheme** — they must be defined as custom colors following M3 tonal palette rules and meeting contrast requirements.

### State Priority

9. When multiple states apply simultaneously, use this priority (highest first):
   1. Dragged
   2. Pressed
   3. Focused
   4. Hovered
   5. Enabled

10. Focus state is ALWAYS visible when focused, even if also hovered.

## Capabilities

- Apply correct state layer overlays to any interactive component
- Generate CSS for all interaction states
- Validate disabled state styling
- Create compliant custom status colors
- Identify incorrect state styling in existing UIs

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Interactive element with no hover/focus feedback | ❌ **Failure** |
| Wrong opacity values for state layers | ⚠️ **Warning** |
| Disabled element still shows interaction states | ❌ **Failure** |
| Custom status color fails contrast requirements | ❌ **Failure** |
| All states correctly implemented | ✅ **Pass** |
