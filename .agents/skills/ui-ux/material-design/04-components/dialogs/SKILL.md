---
name: "Dialogs"
description: "Defines M3 dialog types (basic, full-screen), bottom sheets, snackbars, and banners with their usage rules and accessibility patterns."
---

# Dialogs — Material Design 3

## Role

Define M3 modal and non-modal overlay components used for focused interactions, confirmations, and system feedback.

## Scope

**Applies to:** Dialogs, bottom sheets, snackbars, banners.
**Does not apply to:** Tooltips (see `feedback-components`), navigation drawers.

## Source of Truth

- Material Design 3 — Dialogs: `https://m3.material.io/components/dialogs/overview`
- Material Design 3 — Bottom Sheets: `https://m3.material.io/components/bottom-sheets/overview`
- Material Design 3 — Snackbar: `https://m3.material.io/components/snackbar/overview`

## Rules

### Basic Dialog

- Shape: Extra Large (28dp radius)
- Container: `surface-container-high`, elevation Level 3
- Width: 280–560dp (min 280, max 560)
- Padding: 24dp all sides
- Title: Headline Small (24px)
- Body: Body Medium (14px), `on-surface-variant`
- Actions: right-aligned, text buttons. Confirm rightmost, dismiss leftmost.
- Scrim: `scrim` at 32% opacity behind dialog
- MUST trap focus while open. Escape key dismisses.
- Use `role="dialog"` and `aria-modal="true"` and `aria-labelledby`.

### Full-Screen Dialog

- Used at **compact** breakpoint when content is complex (forms, multi-step)
- Fills entire viewport, no scrim
- Top app bar with close (X) and action button
- At medium/expanded: use basic dialog instead

### Bottom Sheet

- **Standard**: non-modal, coexists with main content, partial screen height
- **Modal**: scrim behind, blocks interaction with content below
- Shape: top corners Extra Large (28dp radius)
- Drag handle: centered, 32×4dp pill, `on-surface-variant` at 40% opacity
- Height: content-driven, max ~50% screen for standard, ~90% for modal

### Snackbar

- Position: bottom-center, 16dp from edges, above FAB if present
- Container: `inverse-surface`, text: `inverse-on-surface`
- Shape: Extra Small (4dp radius)
- Duration: 4–10 seconds (default 4s). Indefinite for critical messages.
- Maximum one snackbar at a time
- Optional action button (text, `inverse-primary`)
- Optional dismiss icon (X)
- Must NOT contain critical information (use dialog for that)
- Use `role="status"` and `aria-live="polite"`

### Banner

- Position: top of page, below top app bar
- Full-width, `surface` background
- Contains: supporting text + up to 2 text buttons
- Persistent until dismissed
- Use for non-critical but important messages

### Accessibility

1. Modal dialogs MUST trap keyboard focus.
2. On dismiss, focus returns to the element that triggered the dialog.
3. Scrim click dismisses modal (unless confirmation required).
4. Snackbar content must also be accessible via screen reader (`aria-live`).

## Capabilities

- Generate any M3 dialog/overlay variant
- Implement correct focus trapping and restoration
- Select appropriate overlay type for the use case
- Validate accessibility of dialog implementations

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Modal dialog without focus trap | ❌ **Failure** |
| Missing `role="dialog"` or `aria-modal` | ❌ **Failure** |
| Snackbar used for critical information | ❌ **Failure** — use dialog |
| More than 2 action buttons in dialog | ⚠️ **Warning** |
| All overlay patterns compliant | ✅ **Pass** |
