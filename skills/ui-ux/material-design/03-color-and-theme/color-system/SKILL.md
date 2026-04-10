---
name: "Color System"
description: "Defines the M3 HCT color space, tonal palette generation, and all 29 standard color roles with their semantic purpose and CSS token names."
---

# Color System — Material Design 3

## Role

Define the complete Material Design 3 color system, including the HCT color space, tonal palette architecture, and all standard color roles used across the UI.

## Scope

**Applies to:**
- Color token definitions and naming
- Tonal palette generation from source colors
- Color role assignments to UI elements

**Does not apply to:**
- State-specific color modifications (see `state-colors`)
- Light/dark theme switching logic (see `light-dark-themes`)
- Dynamic color extraction from images (see `dynamic-theming`)

## Source of Truth

- Material Design 3 — Color Overview: `https://m3.material.io/styles/color/overview`
- Material Design 3 — Color Roles: `https://m3.material.io/styles/color/roles`
- Material Design 3 — Choosing a Scheme: `https://m3.material.io/styles/color/choosing-a-scheme`

## Rules

### HCT Color Space

1. M3 uses the **HCT (Hue-Chroma-Tone)** color space for perceptually uniform color manipulation.
2. **Hue**: 0–360° color wheel position.
3. **Chroma**: color intensity/saturation (0 = gray).
4. **Tone**: lightness (0 = black, 100 = white). Used to generate tonal palettes.

### Tonal Palettes

5. Every M3 color scheme is built from **5 tonal palettes** + 1 error palette:
   - **Primary** — brand color, key actions, active states
   - **Secondary** — less prominent components, filters, selections
   - **Tertiary** — accent, contrast, complementary elements
   - **Neutral** — surfaces, backgrounds, text
   - **Neutral Variant** — outlines, surface variants, secondary text
   - **Error** — error states, destructive actions

6. Each tonal palette contains tones at: **0, 4, 6, 10, 12, 17, 20, 22, 24, 25, 30, 35, 40, 50, 60, 70, 80, 87, 90, 92, 94, 95, 96, 98, 99, 100**.

### Standard Color Roles (29 roles)

7. All apps MUST define these CSS custom properties:

```css
:root {
  /* Primary */
  --md-sys-color-primary: ;
  --md-sys-color-on-primary: ;
  --md-sys-color-primary-container: ;
  --md-sys-color-on-primary-container: ;
  
  /* Secondary */
  --md-sys-color-secondary: ;
  --md-sys-color-on-secondary: ;
  --md-sys-color-secondary-container: ;
  --md-sys-color-on-secondary-container: ;
  
  /* Tertiary */
  --md-sys-color-tertiary: ;
  --md-sys-color-on-tertiary: ;
  --md-sys-color-tertiary-container: ;
  --md-sys-color-on-tertiary-container: ;
  
  /* Error */
  --md-sys-color-error: ;
  --md-sys-color-on-error: ;
  --md-sys-color-error-container: ;
  --md-sys-color-on-error-container: ;
  
  /* Surface */
  --md-sys-color-surface: ;
  --md-sys-color-on-surface: ;
  --md-sys-color-surface-variant: ;
  --md-sys-color-on-surface-variant: ;
  --md-sys-color-surface-container-lowest: ;
  --md-sys-color-surface-container-low: ;
  --md-sys-color-surface-container: ;
  --md-sys-color-surface-container-high: ;
  --md-sys-color-surface-container-highest: ;
  
  /* Utility */
  --md-sys-color-outline: ;
  --md-sys-color-outline-variant: ;
  --md-sys-color-inverse-surface: ;
  --md-sys-color-inverse-on-surface: ;
  --md-sys-color-inverse-primary: ;
  --md-sys-color-scrim: ;
  --md-sys-color-shadow: ;
}
```

### Color Role Usage

8. **Primary**: FABs, prominent buttons, active navigation, key emphasis.
9. **Secondary**: chips, filter buttons, less-prominent selections.
10. **Tertiary**: contrast accents, complementary highlights. Use sparingly.
11. **Surface + containers**: backgrounds, cards, sheets, dialogs.
12. **On-[role]**: text/icon color that sits ON TOP of the corresponding role color.
13. **Outline**: borders and dividers. **Outline-variant**: subtle borders, less emphasis.

14. **RULE: Every colored surface must use its corresponding `on-` color for content.** Example: text on `primary` background MUST use `on-primary`.

## Capabilities

- Generate a complete tonal palette from a source color
- Assign all 29 color roles from tonal palettes
- Output CSS custom properties for light and dark schemes
- Validate color role usage in existing interfaces
- Explain why a specific color role was chosen

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Text color doesn't match `on-` role for its background | ❌ **Failure** |
| Missing color role tokens in CSS | ❌ **Failure** |
| Using hex values directly instead of tokens | ⚠️ **Warning** — use CSS custom properties |
| Primary color used for error states | ❌ **Failure** — use error role |
| All roles correctly defined and applied | ✅ **Pass** |
