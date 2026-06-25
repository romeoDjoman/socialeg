---
name: "Material Philosophy"
description: "Establishes Material Design 3 as a normative design system — not a stylistic inspiration — defining its foundational metaphors, adaptive nature, and system boundaries."
---

# Material Philosophy — Material Design 3

## Role

Define the philosophical foundation of Material Design 3 as the governing design system for all UI generation, auditing, and decision-making within Antigravity. This skill establishes the **why** behind every rule in the stack.

## Scope

**Applies to:**
- All web UI generation governed by this skill stack
- Design decision justification and explanation
- Conflict resolution between aesthetic preferences and system rules

**Does not apply to:**
- Implementation details of specific components (see `04-components/`)
- Framework-specific code generation (see `99-orchestration/`)
- Non-web platforms (native mobile, desktop apps)

## Source of Truth

- Material Design 3 — Get Started: `https://m3.material.io/get-started`
- Material Design 3 — Foundations: `https://m3.material.io/foundations`
- Material Design 3 — Design System Overview: `https://m3.material.io`

## Rules

### Foundational Principles

1. **Material Design is a normative specification**, not an example gallery or style guide.
2. Every UI decision MUST be traceable to a Material Design rule.
3. Material Design 3 is the **current canonical version**. M2 and M1 rules are superseded.

### Core Metaphors

4. **Material is the metaphor** — UI surfaces behave as physical material with depth, shadow, and motion.
5. **Design is adaptive** — The system scales across devices, screen sizes, and input modalities.
6. **Design is personal** — Theming, dynamic color, and customization are first-class citizens.
7. **Design is expressive** — Motion, color, and shape communicate meaning, not just decoration.

### System Boundaries

8. **PROHIBITION: No direct copying of any existing Google product UI.** This includes but is not limited to: Gmail, Google Drive, Google Maps, Google Search, YouTube, Android Settings, Google Calendar.
9. Material Design defines **patterns and tokens**, not pixel-perfect layouts. Implementations must follow the system, not screenshot any specific product.
10. When a design request conflicts with Material Design rules, **Material Design rules take precedence** over aesthetic preferences.
11. Any deviation from Material Design MUST be explicitly flagged, justified, and documented.

### Decision Hierarchy

12. When rules conflict, apply this priority order:
    1. **Accessibility** (always highest priority)
    2. **Usability** (functional correctness)
    3. **Consistency** (system coherence)
    4. **Aesthetics** (visual refinement)

## Capabilities

- Explain the philosophical reasoning behind any Material Design rule
- Justify UI decisions using Material Design principles
- Identify when a design request violates Material Design norms
- Recommend Material-compliant alternatives to non-compliant designs
- Flag and document any approved deviations from the system

## Validation Criteria

| Condition | Result |
|-----------|--------|
| UI decision cannot be traced to a Material Design rule | ⚠️ **Warning** — requires justification |
| Design directly replicates a Google product UI | ❌ **Failure** — must be redesigned |
| Aesthetic preference overrides an accessibility rule | ❌ **Failure** — accessibility always wins |
| All decisions are traceable and compliant | ✅ **Pass** |
