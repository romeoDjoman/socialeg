---
name: "Information Hierarchy"
description: "Defines M3 visual weight distribution rules, emphasis levels, and scanning patterns for organizing content by importance."
---

# Information Hierarchy — Material Design 3

## Role

Define how to organize content visually so that users can scan, prioritize, and act on information efficiently.

## Scope

**Applies to:** Content ordering, visual emphasis, section organization.
**Does not apply to:** Typography specifics (see `text-hierarchy`), color usage (see `color-system`).

## Source of Truth

- Material Design 3 — Foundations: `https://m3.material.io/foundations`
- Material Design 3 — Layout: `https://m3.material.io/foundations/layout/understanding-layout/overview`

## Rules

### Emphasis Levels

1. Every screen should have a clear hierarchy using **three emphasis levels**:

| Level | Typography | Color | Components |
|-------|-----------|-------|------------|
| **High** | Display/Headline | `primary`, `on-surface` | Filled buttons, FABs |
| **Medium** | Title/Body Large | `on-surface`, `secondary` | Tonal buttons, outlined elements |
| **Low** | Body/Label | `on-surface-variant` | Text buttons, subtle metadata |

2. **One primary focal point** per screen area. Users should instantly know what's most important.
3. **Size > weight > color** for creating hierarchy. Larger elements draw attention first.

### Scanning Patterns

4. **F-pattern** for text-heavy pages: users scan the top, then down the left edge.
5. **Z-pattern** for visual/marketing pages: top-left → top-right → bottom-left → bottom-right.
6. Place the most important element in the **top-left** (LTR) or **top-right** (RTL).
7. Call-to-action: positioned where the scanning pattern ends (bottom-right for Z).

### Content Grouping

8. Related items are grouped by proximity (less spacing) and visual similarity (same card, same section).
9. Unrelated sections are separated by **large spacing (32–48dp)**, dividers, or background color changes.
10. Group titles should use **Title Large or Headline Small** to establish section boundaries.

### Visual Weight

11. **Elevated elements** appear more important than flat elements.
12. **Colored containers** draw more attention than uncolored ones.
13. **Primary color** is the highest-emphasis color. Use it for the single most important action.
14. Avoid competing emphasis — if everything is emphasized, nothing is.

## Capabilities

- Analyze and improve content hierarchy on any page
- Identify competing emphasis or missing focal points
- Recommend emphasis adjustments using M3 tools
- Generate properly ordered content structures

## Validation Criteria

| Condition | Result |
|-----------|--------|
| No clear primary focal point on screen | ❌ **Failure** |
| Multiple elements competing for highest emphasis | ⚠️ **Warning** |
| Important content placed outside scanning pattern | ⚠️ **Warning** |
| Clear three-level hierarchy present | ✅ **Pass** |
