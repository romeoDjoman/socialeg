---
name: "Design Principles"
description: "Formalizes the three M3 design principles — personal, adaptive, expressive — and the design token architecture that underpins the entire system."
---

# Design Principles — Material Design 3

## Role

Codify the three core design principles of Material Design 3 and establish the design token architecture that connects principles to implementation.

## Scope

**Applies to:**
- All design decisions across the skill stack
- Token naming, structure, and usage conventions
- Cross-skill consistency enforcement

**Does not apply to:**
- Specific token values (see domain-specific skills)
- Component-level implementation details

## Source of Truth

- Material Design 3 — Foundations: `https://m3.material.io/foundations`
- Material Design 3 — Design Tokens: `https://m3.material.io/foundations/design-tokens/overview`

## Rules

### Three Core Principles

1. **Personal** — Material Design enables personal expression through theming, dynamic color, and user-customizable surfaces. Every UI must support theme customization without breaking.

2. **Adaptive** — Interfaces MUST adapt to device size, orientation, input method, and user preferences. A design that works at only one breakpoint is non-compliant.

3. **Expressive** — Color, typography, shape, and motion are tools for communication, not decoration. Every stylistic choice must serve a functional purpose (hierarchy, state, emphasis, grouping).

### Design Token Architecture

4. Tokens are organized in three tiers:
   - **Reference tokens** — raw values (e.g., `ref.palette.primary40`)
   - **System tokens** — semantic assignments (e.g., `sys.color.primary`)
   - **Component tokens** — component-specific mappings (e.g., `comp.filled-button.container-color`)

5. Generated CSS MUST use semantic tokens (CSS custom properties), never raw values directly.

6. Token naming convention: `--md-sys-{category}-{role}` for system tokens, `--md-ref-{category}-{value}` for reference tokens.

### Design Integrity

7. **Consistency over novelty** — Use existing Material patterns before inventing new ones.
8. **Predictability** — Interactive elements must behave as users expect from the pattern.
9. **Coherence** — All elements on a page must feel like they belong to the same design system.
10. **Intentionality** — Every visual element must have a purpose. Decorative-only elements are discouraged.

## Capabilities

- Evaluate whether a design decision aligns with personal, adaptive, or expressive principles
- Generate correct design token CSS custom property declarations
- Map component tokens to system tokens to reference tokens
- Identify principle violations in existing UIs
- Explain the reasoning behind any M3 design choice

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Raw color/size values used instead of tokens | ❌ **Failure** — must use semantic tokens |
| Design works at only one breakpoint | ❌ **Failure** — violates adaptive principle |
| Theme customization breaks the layout | ❌ **Failure** — violates personal principle |
| Decorative elements with no functional purpose | ⚠️ **Warning** — review for intentionality |
| All three principles are satisfied | ✅ **Pass** |
