---
name: "Light and Dark Themes"
description: "Defines M3 light and dark color scheme generation, surface tint behavior, elevation overlays in dark mode, and theme switching mechanics."
---

# Light and Dark Themes — Material Design 3

## Role

Define how M3 color schemes adapt between light and dark modes, including tone mapping rules, surface tint behavior, and implementation mechanics.

## Scope

**Applies to:**
- Light/dark theme color mapping
- Surface elevation tinting in dark mode
- CSS `prefers-color-scheme` implementation
- Theme toggle UI patterns

**Does not apply to:**
- Base color role definitions (see `color-system`)
- Dynamic color from images (see `dynamic-theming`)

## Source of Truth

- Material Design 3 — Choosing a Scheme: `https://m3.material.io/styles/color/choosing-a-scheme`
- Material Design 3 — Color Roles: `https://m3.material.io/styles/color/roles`

## Rules

### Tone Mapping

1. Light and dark schemes use **different tone values** from the same tonal palettes:

| Color Role | Light Tone | Dark Tone |
|-----------|-----------|----------|
| Primary | 40 | 80 |
| On Primary | 100 | 20 |
| Primary Container | 90 | 30 |
| On Primary Container | 10 | 90 |
| Surface | 98 | 6 |
| On Surface | 10 | 90 |
| Surface Container | 94 | 12 |
| Surface Container High | 92 | 17 |
| Surface Container Highest | 90 | 22 |
| Outline | 50 | 60 |
| Outline Variant | 80 | 30 |

2. The same pattern applies to secondary, tertiary, and error palettes.

### Dark Theme Rules

3. **Dark is not just inverted light.** Dark mode uses specific tone values, not simply `filter: invert()`.
4. In dark mode, **higher elevation = lighter surface** (opposite of light mode). This is achieved via a surface tint overlay using the primary color.
5. Surface tint overlay values by elevation level:
   | Elevation | Tint Opacity |
   |-----------|-------------|
   | Level 0 | 0% |
   | Level 1 | 5% |
   | Level 2 | 8% |
   | Level 3 | 11% |
   | Level 4 | 12% |
   | Level 5 | 14% |

6. Shadows in dark mode should be **reduced or eliminated** — use surface tint instead.

### CSS Implementation

7. Use `prefers-color-scheme` media query for system-level detection:
   ```css
   @media (prefers-color-scheme: dark) {
     :root {
       --md-sys-color-primary: /* dark tone */;
       --md-sys-color-surface: /* dark tone */;
       /* ... all roles ... */
     }
   }
   ```

8. For manual toggle, use a `data-theme` attribute on the root element:
   ```css
   [data-theme="dark"] {
     --md-sys-color-primary: /* dark tone */;
     /* ... */
   }
   ```

9. Both approaches MUST be supported: system preference as default, manual override as option.

10. Theme transition should use a subtle fade (200ms) to avoid jarring color switches.

### Content Adaptation

11. **Images**: consider reducing brightness/contrast in dark mode, or providing alternate assets.
12. **Shadows**: use lower opacity in dark mode (`0 0 0 / 50%` → `0 0 0 / 80%`).
13. **Illustrations**: may need color adjustment to maintain contrast on dark surfaces.

## Capabilities

- Generate complete light and dark CSS custom property sets
- Map tonal palette tones to color roles for both themes
- Implement system + manual theme switching
- Calculate surface tint overlays for dark mode elevations
- Validate contrast ratios in both themes

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Only light theme provided, no dark scheme | ❌ **Failure** |
| Dark theme uses simple inversion | ❌ **Failure** |
| Contrast ratios fail in either theme | ❌ **Failure** |
| `prefers-color-scheme` not respected | ⚠️ **Warning** |
| Both themes fully functional with correct tones | ✅ **Pass** |
