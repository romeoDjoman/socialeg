---
name: "Accessibility Validation"
description: "Provides automated WCAG 2.1 AA test procedures for validating color contrast, ARIA markup, focus management, keyboard navigation, and screen reader compatibility."
---

# Accessibility Validation — Material Design 3

## Role

Validate web interfaces against WCAG 2.1 AA accessibility requirements with specific, actionable test procedures.

## Scope

**Applies to:** All generated and reviewed web interfaces.
**Does not apply to:** WCAG AAA requirements (higher standard, optional).

## Source of Truth

- WCAG 2.1 Level AA: `https://www.w3.org/TR/WCAG21/`
- Material Design 3 — Accessible Design: `https://m3.material.io/foundations/accessible-design/overview`
- See also: `00-core/accessibility-baseline` for the normative rules.

## Rules

### Test Procedures

**T1: Color Contrast**
- Extract all text-on-background color pairs from computed styles
- Calculate relative luminance contrast ratio using WCAG formula
- Normal text (< 24px, < 18.66px bold): require ≥ 4.5:1
- Large text (≥ 24px, ≥ 18.66px bold): require ≥ 3:1
- UI components and graphical objects: require ≥ 3:1
- Test in BOTH light and dark themes

**T2: Focus Management**
- Tab through all interactive elements — verify all are reachable
- Verify visible focus indicator on each focused element
- Focus indicator contrast: ≥ 3:1 against surrounding content
- Verify no keyboard traps (user can always Tab away)
- Verify focus order follows logical reading order
- After dialog close, verify focus returns to trigger element

**T3: ARIA & Semantics**
- Verify page uses `<main>`, `<nav>`, `<header>`, `<footer>` landmarks
- Verify all `role` attributes are valid WAI-ARIA roles
- Verify `aria-label` or `aria-labelledby` on elements without visible text
- Verify `aria-expanded`, `aria-selected`, `aria-checked` on stateful controls
- Verify `aria-live` regions for dynamic content updates
- Verify no duplicate IDs

**T4: Images & Media**
- All `<img>` elements have `alt` attribute
- Decorative images: `alt=""` and `role="presentation"`
- Informative images: descriptive alt text (no "image of...")
- Video/audio: captions or transcript available

**T5: Touch/Click Targets**
- All interactive elements: computed size ≥ 48×48px (at viewport scale)
- Adjacent targets: ≥ 8px gap between edges
- If visual element < 48px, padding extends the hit area

**T6: Motion**
- `prefers-reduced-motion: reduce` → animations disabled or minimal
- No content flashes > 3 times per second
- State changes are communicated without relying solely on animation

### Automated Test Script

```javascript
// Contrast check pseudo-code
function checkContrast(element) {
  const fg = getComputedColor(element, 'color');
  const bg = getComputedBackgroundColor(element);
  const ratio = calculateContrastRatio(fg, bg);
  const fontSize = parseFloat(getComputedStyle(element).fontSize);
  const isBold = getComputedStyle(element).fontWeight >= 700;
  const isLarge = fontSize >= 24 || (fontSize >= 18.66 && isBold);
  const required = isLarge ? 3.0 : 4.5;
  return { ratio, required, pass: ratio >= required };
}
```

## Capabilities

- Run all 6 test procedures on any HTML/CSS
- Generate detailed accessibility report with pass/fail per test
- Provide specific fix instructions for each failure
- Calculate accessibility compliance percentage
- Prioritize fixes by impact

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Any T1–T5 test failure | ❌ **Failure** — must fix |
| T6 failures | ⚠️ **Warning** — should fix |
| All tests pass | ✅ **WCAG 2.1 AA Compliant** |
