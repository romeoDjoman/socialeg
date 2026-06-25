---
name: "Forms"
description: "Defines M3 form components: text fields (filled/outlined), selection controls, sliders, pickers, and validation/error patterns."
---

# Forms — Material Design 3

## Role

Define M3 form input components, their variants, validation patterns, and accessibility requirements.

## Scope

**Applies to:** Text inputs, selection controls, sliders, date/time pickers, form layout.
**Does not apply to:** Search bars (see `interaction-patterns`), navigation elements.

## Source of Truth

- Material Design 3 — Text Fields: `https://m3.material.io/components/text-fields/overview`
- Material Design 3 — Checkbox: `https://m3.material.io/components/checkbox/overview`
- Material Design 3 — Radio Button: `https://m3.material.io/components/radio-button/overview`
- Material Design 3 — Switch: `https://m3.material.io/components/switch/overview`
- Material Design 3 — Sliders: `https://m3.material.io/components/sliders/overview`

## Rules

### Text Fields

| Variant | Background | Border | Use Case |
|---------|-----------|--------|----------|
| **Filled** | `surface-container-highest` | bottom line 1dp | Default, most contexts |
| **Outlined** | transparent | `outline` border 1dp | Prominent, more formal |

- Height: 56dp
- Shape: top corners 4dp radius (filled), 4dp all corners (outlined)
- Label: floats above on focus/filled, uses Body Small when floated
- Supporting text: below field, Body Small, 16dp indent
- Error: `error` color on label, border, and supporting text. Error icon at trailing end.
- Character counter: right-aligned in supporting text area
- Leading/trailing icons: 24dp, 12dp from edge

### Selection Controls

| Control | Size | Use Case |
|---------|------|----------|
| **Checkbox** | 18dp box, 48dp touch target | Multiple selections |
| **Radio button** | 20dp circle, 48dp touch target | Single selection from group |
| **Switch** | 52×32dp track, 48dp touch target | Binary on/off toggle |

- Checkbox/Radio: `primary` when selected, `on-surface-variant` when unselected
- Switch track: `surface-container-highest` (off) → `primary` (on)
- Switch thumb: `outline` (off) → `on-primary` (on)
- All MUST have associated `<label>` elements

### Validation Rules

1. Validate on blur (field loses focus), not on every keystroke.
2. Error messages appear as supporting text, not as tooltips or alerts.
3. Error state: red (`error`) color on indicator, label, and helper text.
4. Error message must describe what's wrong AND how to fix it.
5. Required fields: mark with asterisk (*) in label + `aria-required="true"`.
6. Clear error state immediately when user starts correcting input.

### Form Layout

7. Labels MUST be visible at all times (no placeholder-only labels).
8. Group related fields with `<fieldset>` and `<legend>`.
9. Form fields: 16dp vertical spacing between fields.
10. Action buttons: right-aligned, 24dp above last field.
11. Primary action (submit) uses filled button; secondary (cancel) uses text button.

## Capabilities

- Generate M3-compliant form layouts
- Apply correct text field variant with all states
- Implement accessible validation patterns
- Fix common form UX issues (placeholder-only labels, missing error messages)
- Generate selection control groups with correct ARIA

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Text field without visible label | ❌ **Failure** |
| Missing `<label>` on selection control | ❌ **Failure** |
| Error message doesn't describe how to fix | ⚠️ **Warning** |
| Placeholder used as sole label | ❌ **Failure** |
| All form patterns compliant | ✅ **Pass** |
