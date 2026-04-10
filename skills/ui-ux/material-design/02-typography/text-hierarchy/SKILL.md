---
name: "Text Hierarchy"
description: "Governs when and how to use each type scale role, heading nesting rules, and visual weight distribution through typography."
---

# Text Hierarchy — Material Design 3

## Role

Define the rules for establishing clear text hierarchy using the M3 type scale, ensuring content is scannable, structured, and semantically correct.

## Scope

**Applies to:**
- Heading structure and nesting
- Type role assignment to content elements
- Visual weight distribution through text styling

**Does not apply to:**
- Exact font sizes (see `type-scale`)
- Color contrast (see `readability-and-contrast`)

## Source of Truth

- Material Design 3 — Typography: `https://m3.material.io/styles/typography/overview`
- Material Design 3 — Applying Type: `https://m3.material.io/styles/typography/applying-type`

## Rules

### Heading Structure

1. Every page MUST have exactly **one `<h1>`** element, using Display Large, Display Medium, or Headline Large.
2. Heading levels MUST NOT skip (e.g., `<h1>` → `<h3>` without `<h2>` is non-compliant).
3. Maximum recommended heading depth: **4 levels** (`<h1>` through `<h4>`).
4. Heading-to-type-role mapping:
   | HTML Element | Recommended M3 Role |
   |-------------|-------------------|
   | `<h1>` | Display Large / Display Medium / Headline Large |
   | `<h2>` | Headline Medium / Headline Small |
   | `<h3>` | Title Large |
   | `<h4>` | Title Medium |
   | `<h5>`, `<h6>` | Title Small / Label Large |

### Visual Weight Rules

5. **Maximum 3 levels of visual emphasis** on any single screen view:
   - **High emphasis**: primary content, calls to action → larger type, bolder weight
   - **Medium emphasis**: supporting content → standard body type
   - **Low emphasis**: metadata, timestamps, captions → smaller type, lighter color

6. **Contrast through size, not just weight**: prefer using a larger type scale role over making text bold for emphasis.

7. **Body text consistency**: within a single content section, all body text should use the same type role (Body Large OR Body Medium, not mixed).

### Semantic vs. Visual

8. HTML heading elements (`<h1>`–`<h6>`) define **document structure**.
9. M3 type styles define **visual presentation**.
10. Both must be used together — visual style must be appropriate for the semantic level.
11. Never use a heading element for visual styling alone. Use CSS classes instead.

## Capabilities

- Analyze and fix heading structure issues
- Assign correct type roles to content elements
- Identify hierarchy violations (skipped levels, multiple h1s, wrong role for semantic level)
- Recommend type role based on content purpose
- Generate semantic HTML with correct heading nesting

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Multiple `<h1>` elements on one page | ❌ **Failure** |
| Skipped heading level (h1 → h3) | ❌ **Failure** |
| Display style used for non-hero content | ⚠️ **Warning** |
| More than 3 emphasis levels visible simultaneously | ⚠️ **Warning** |
| Heading element used only for visual styling | ❌ **Failure** |
| Clear, consistent hierarchy with correct nesting | ✅ **Pass** |
