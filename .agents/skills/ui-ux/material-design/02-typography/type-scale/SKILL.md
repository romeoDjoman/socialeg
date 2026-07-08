---
name: "Type Scale"
description: "Defines the complete M3 type scale with 15 style tokens (Display, Headline, Title, Body, Label × L/M/S), including exact sizes, weights, line heights, and letter-spacing values."
---

# Type Scale — Material Design 3

## Role

Define and enforce the Material Design 3 typographic scale, providing exact font size, weight, line-height, and letter-spacing values for every text role in the system.

## Scope

**Applies to:**
- All text rendering in generated interfaces
- Font size and weight selection
- Line height and letter-spacing configuration

**Does not apply to:**
- Font family selection (this skill is font-agnostic; any font may be used)
- Text content strategy or copywriting
- Icon fonts or symbol fonts

## Source of Truth

- Material Design 3 — Typography Overview: `https://m3.material.io/styles/typography/overview`
- Material Design 3 — Type Scale Tokens: `https://m3.material.io/styles/typography/type-scale-tokens`
- Extracted from official M3 CSS custom properties on `m3.material.io`

## Rules

### Complete Type Scale

1. The M3 type scale has **5 roles × 3 sizes = 15 styles**:

| Token | Font Size | Line Height | Weight | Letter Spacing |
|-------|-----------|-------------|--------|----------------|
| **Display Large** | 57px | 64px | 400 | 0 |
| **Display Medium** | 45px | 52px | 400 | 0 |
| **Display Small** | 36px | 44px | 400 | 0 |
| **Headline Large** | 32px | 40px | 400 | 0 |
| **Headline Medium** | 28px | 36px | 400 | 0 |
| **Headline Small** | 24px | 32px | 400 | 0 |
| **Title Large** | 22px | 28px | 400 | 0 |
| **Title Medium** | 16px | 24px | 500 | 0.15px |
| **Title Small** | 14px | 20px | 500 | 0.1px |
| **Body Large** | 16px | 24px | 400 | 0.5px |
| **Body Medium** | 14px | 20px | 400 | 0.25px |
| **Body Small** | 12px | 16px | 400 | 0.4px |
| **Label Large** | 14px | 20px | 500 | 0.1px |
| **Label Medium** | 12px | 16px | 500 | 0.5px |
| **Label Small** | 11px | 16px | 500 | 0.5px |

### CSS Custom Properties

2. All type scale values MUST be declared as CSS custom properties:
   ```css
   :root {
     --md-sys-typescale-display-large-size: 57px;
     --md-sys-typescale-display-large-line-height: 64px;
     --md-sys-typescale-display-large-weight: 400;
     --md-sys-typescale-display-large-tracking: 0;
     /* ... repeat for all 15 styles */
   }
   ```

3. Additional custom property for font family (user-configurable):
   ```css
   :root {
     --md-sys-typescale-display-font: 'Your Display Font', sans-serif;
     --md-sys-typescale-body-font: 'Your Body Font', sans-serif;
     --md-sys-typescale-label-font: 'Your Body Font', sans-serif;
   }
   ```

### Usage Rules

4. **Display** — Hero text, splash screens, large feature callouts only. Never for body content.
5. **Headline** — Page titles, section headers. Maximum one Headline Large per page.
6. **Title** — Card titles, dialog titles, list item primary text, subsection headers.
7. **Body** — Paragraph text, descriptions, long-form content.
8. **Label** — Buttons, chips, tabs, form labels, captions, metadata.

9. **Minimum readable size**: 11px (Label Small). Never use smaller text.
10. **Maximum heading per page**: one `<h1>` using Display or Headline Large.
11. Font sizes MUST NOT be set using arbitrary values outside this scale.

## Capabilities

- Generate the complete CSS custom property set for the M3 type scale
- Apply correct type styles to any text element
- Validate text sizing against the official scale
- Identify non-standard font sizes and recommend correct alternatives
- Adapt the type scale for different font families

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Font size used that doesn't match any scale token | ❌ **Failure** — use a scale value |
| Text below 11px | ❌ **Failure** — below minimum |
| Display style used for body content | ❌ **Failure** — wrong role |
| Missing line-height declaration | ⚠️ **Warning** — must specify |
| All text uses type scale tokens | ✅ **Pass** |
