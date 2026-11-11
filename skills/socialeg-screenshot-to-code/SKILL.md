---
name: socialeg-screenshot-to-code
description: Recreate permitted Socialeg interface references as accessible, reusable frontend components while preserving the product’s security and legal-content boundaries.
---

# Socialeg screenshot to code

Use this skill when a user supplies a Socialeg screenshot, mockup or owned reference and asks for frontend implementation.

## Procedure

1. Inspect the reference for layout, hierarchy, responsive breakpoints and states; do not infer unavailable interactions from pixels alone.
2. Map visual values to `src/design-system` tokens before creating new values.
3. Break the view into semantic, reusable primitives and feature components; retain accessible labels and focus order.
4. Implement responsive behaviour and loading/empty/error states where the reference does not cover them.
5. Compare the rendered result with the reference using `socialeg-visual-qa`.

## Boundaries

- Only reproduce references the user is entitled to use; do not present a third-party interface as Socialeg’s own design.
- Preserve legal disclaimers, validation states and data separation rather than copying a misleading visual shortcut.
- Never invent values for Ivorian social-law calculations or display them merely because a layout reserves space for them.
