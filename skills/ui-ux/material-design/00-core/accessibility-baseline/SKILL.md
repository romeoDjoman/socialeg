---
name: "Accessibility Baseline"
description: "Defines the minimum accessibility requirements for all Material Design interfaces, based on WCAG 2.1 AA and M3 accessibility guidelines."
---

# Accessibility Baseline — Material Design 3

## Role

Establish non-negotiable accessibility standards that every Material Design interface must meet. Accessibility is the highest-priority concern in the design decision hierarchy.

## Scope

**Applies to:**
- All generated HTML/CSS output
- Component selection and configuration
- Color, typography, and layout decisions
- Interactive element design

**Does not apply to:**
- Assistive technology implementation specifics (screen reader engines, etc.)
- Platform-native accessibility APIs

## Source of Truth

- Material Design 3 — Accessible Design: `https://m3.material.io/foundations/accessible-design/overview`
- WCAG 2.1 Level AA: `https://www.w3.org/TR/WCAG21/`
- WAI-ARIA Authoring Practices: `https://www.w3.org/WAI/ARIA/apg/`

## Rules

### Color & Contrast

1. **Normal text** (below 24px / 18.66px bold): minimum contrast ratio **4.5:1** against background.
2. **Large text** (24px+ / 18.66px+ bold): minimum contrast ratio **3:1** against background.
3. **UI components and graphical objects**: minimum contrast ratio **3:1** against adjacent colors.
4. Color MUST NOT be the sole means of conveying information. Always pair with text, icons, or patterns.
5. All color combinations must be validated in both light and dark themes.

### Touch & Click Targets

6. Minimum interactive target size: **48 × 48dp** (CSS: 48px × 48px at 1x density).
7. Minimum spacing between adjacent targets: **8dp**.
8. If visual size is smaller than 48dp, the hit area MUST still meet the minimum via padding.

### Keyboard Navigation

9. All interactive elements MUST be reachable via **Tab** key navigation.
10. Focus order MUST follow a logical reading order (generally left-to-right, top-to-bottom for LTR).
11. **Focus indicators** MUST be visible with a minimum 3:1 contrast ratio against surrounding content.
12. No keyboard traps — users must be able to navigate away from any element.
13. Custom components must implement appropriate ARIA roles and keyboard handlers.

### Semantic HTML & ARIA

14. Use **semantic HTML elements** as the first choice (`<button>`, `<nav>`, `<main>`, `<header>`, etc.).
15. ARIA roles, states, and properties are supplements, not replacements for semantic HTML.
16. Every form input MUST have an associated `<label>` element or `aria-label`/`aria-labelledby`.
17. Dynamic content updates MUST use `aria-live` regions appropriately.
18. Images must have `alt` text. Decorative images use `alt=""` and `role="presentation"`.

### Motion & Animations

19. Respect `prefers-reduced-motion: reduce` media query — disable non-essential animations.
20. No content that flashes more than 3 times per second.
21. Animations must not be the sole means of communicating state changes.

### Text & Readability

22. Text MUST be resizable up to 200% without loss of content or functionality.
23. Minimum body text size: **14px** (M3 Body Medium).
24. Line height must be at least **1.5× the font size** for body text.
25. Paragraph width should not exceed **80 characters** (~75ch optimal for readability).

## Capabilities

- Audit any HTML/CSS for WCAG 2.1 AA compliance
- Calculate and validate contrast ratios for any color pair
- Verify touch target sizes and spacing
- Check keyboard navigation order and focus management
- Generate accessible markup patterns for common components
- Add missing ARIA attributes and semantic elements

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Text contrast below 4.5:1 (normal) or 3:1 (large) | ❌ **Failure** — must adjust colors |
| Interactive target below 48×48dp | ❌ **Failure** — must increase hit area |
| Missing focus indicator on interactive element | ❌ **Failure** — must add visible focus |
| Keyboard trap detected | ❌ **Failure** — must provide escape path |
| Missing alt text on non-decorative image | ❌ **Failure** — must add alt text |
| Form input without label | ❌ **Failure** — must associate label |
| `prefers-reduced-motion` not respected | ⚠️ **Warning** — should implement |
| All checks pass | ✅ **Pass** |
