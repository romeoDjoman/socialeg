---
name: "Readability and Contrast"
description: "Defines minimum text sizes, optimal line lengths, contrast requirements, and readability constraints for all text content."
---

# Readability and Contrast — Material Design 3

## Role

Ensure all text content meets readability and contrast requirements, bridging typography and accessibility concerns.

## Scope

**Applies to:**
- Text color and background combinations
- Line length and paragraph formatting
- Minimum text size enforcement

**Does not apply to:**
- Type scale token values (see `type-scale`)
- Non-text contrast (see `accessibility-baseline`)

## Source of Truth

- Material Design 3 — Typography: `https://m3.material.io/styles/typography/overview`
- Material Design 3 — Accessible Design: `https://m3.material.io/foundations/accessible-design/overview`
- WCAG 2.1 — Contrast (Minimum): `https://www.w3.org/TR/WCAG21/#contrast-minimum`

## Rules

### Contrast Ratios

1. **on-surface** text on **surface** background: minimum **4.5:1** for body, **3:1** for display/headline.
2. **on-primary** text on **primary** container: minimum **4.5:1**.
3. All text/background combinations MUST be validated in both light and dark themes.
4. Disabled text (38% opacity) is exempt from contrast requirements but must still be visually distinguishable.

### Line Length

5. Optimal line length: **45–75 characters** per line (including spaces).
6. Maximum: **80 characters**. Beyond this, reading speed and comprehension decrease.
7. Minimum: **30 characters**. Below this, text feels choppy and hard to read.
8. Use `max-width` with `ch` units for content containers: `max-width: 75ch`.

### Text Sizing

9. Minimum body text: **14px** (Body Medium).
10. Minimum UI text (labels, captions): **11px** (Label Small).
11. Text MUST remain readable at 200% browser zoom without horizontal scrolling.
12. Use `rem` or `px` for font-size — avoid `em` for type scale tokens to prevent compounding.

### Paragraph Formatting

13. Line height for body text: minimum **1.5× font size** (already satisfied by M3 scale).
14. Paragraph spacing: minimum **16dp** between paragraphs.
15. **Left-align** body text (or start-align for RTL). Justified text is discouraged for web.
16. Avoid ALL CAPS for body text. Acceptable only for Label/Button text up to ~3 words.

## Capabilities

- Calculate contrast ratios for any color pair
- Validate text readability across all type scales
- Set optimal line lengths for content containers
- Identify readability issues in existing interfaces
- Recommend color adjustments to meet contrast minimums

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Text contrast below required ratio | ❌ **Failure** |
| Line length exceeds 80 characters | ⚠️ **Warning** |
| Body text below 14px | ❌ **Failure** |
| Justified body text | ⚠️ **Warning** — prefer left-align |
| ALL CAPS on body text or long strings | ⚠️ **Warning** |
| All readability criteria met | ✅ **Pass** |
