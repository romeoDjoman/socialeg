---
name: "Dynamic Theming"
description: "Defines M3 dynamic color generation from source colors, brand harmonization rules, and custom color injection constraints."
---

# Dynamic Theming — Material Design 3

## Role

Define how to generate M3 color schemes dynamically from a source color, harmonize brand colors, and safely inject custom colors into the system.

## Scope

**Applies to:**
- Source color → full scheme generation
- Brand color integration
- Custom/extended color roles

**Does not apply to:**
- Static color role definitions (see `color-system`)
- Light/dark switching mechanics (see `light-dark-themes`)

## Source of Truth

- Material Design 3 — Dynamic Color: `https://m3.material.io/styles/color/dynamic-color/overview`
- Material Design 3 — Choosing a Scheme: `https://m3.material.io/styles/color/choosing-a-scheme`

## Rules

### Source Color Generation

1. A complete M3 color scheme can be generated from a **single source color** (the primary key color).
2. The generation algorithm:
   - Extract HCT values from the source color
   - Generate primary tonal palette from the source hue
   - Generate secondary palette (same hue, reduced chroma)
   - Generate tertiary palette (hue shifted +60°, moderate chroma)
   - Generate neutral palette (same hue, minimal chroma ~4)
   - Generate neutral-variant palette (same hue, chroma ~8)
   - Generate error palette (hue 25, fixed)

3. Use the **Material Theme Builder** algorithm or equivalent to generate tonal palettes: `https://material-foundation.github.io/material-theme-builder/`

### Brand Color Integration

4. Brand colors CAN be used as the primary key color.
5. If brand colors don't work well as the primary (too low chroma, poor contrast), use them as:
   - Tertiary accent
   - Custom extended color
   - Logo/illustration only (not as UI color)

6. **Brand color harmonization**: if a brand color clashes with the generated palette, shift its hue slightly toward the primary hue to create harmony while maintaining recognizability.

### Custom Color Extension

7. Custom colors (beyond the standard 29 roles) MUST follow tonal palette rules:
   - Generate a full tonal palette for the custom hue
   - Assign light/dark tones following the same pattern as primary (40/80)
   - Define `on-` counterparts with proper contrast

8. Custom color token naming: `--md-custom-color-[name]` and `--md-custom-color-on-[name]`.

9. Maximum recommended custom colors: **3** beyond the standard scheme to avoid visual chaos.

### Constraints

10. **Generated schemes are not arbitrary** — they follow perceptual uniformity rules from HCT.
11. Never manually pick individual tone values — always generate from the tonal palette algorithm.
12. All generated color combinations MUST pass contrast validation.
13. Dynamic color from user wallpaper/images is a platform feature — on web, provide manual theme customization instead.

## Capabilities

- Generate complete M3 scheme from a single hex color
- Harmonize brand colors with generated palettes
- Create custom extended color roles
- Output CSS custom properties for light and dark variants
- Validate generated scheme for contrast compliance

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Manually picked tones instead of palette generation | ⚠️ **Warning** |
| Custom color without tonal palette or `on-` variant | ❌ **Failure** |
| More than 3 custom colors beyond standard scheme | ⚠️ **Warning** |
| Generated scheme fails contrast in either theme | ❌ **Failure** |
| Complete, harmonious, contrast-validated scheme | ✅ **Pass** |
