---
name: "Material UI Reviewer"
description: "Orchestration skill that audits existing HTML/CSS interfaces against the full M3 specification, producing structured reports with violations, corrections, and justifications."
---

# Material UI Reviewer — Material Design 3

## Role

Accept existing HTML/CSS as input, run a comprehensive M3 compliance audit, produce a structured report, and optionally auto-fix common violations.

## Scope

**Applies to:** Any existing web interface submitted for M3 review.
**Does not apply to:** Generating new interfaces (see `material-web-generator`).

## Source of Truth

- All skills in this stack (00-core through 07-validation)

## Rules

### Review Process

1. **Input**: HTML/CSS file(s), URL, or code snippet.

2. **Analysis Phase** — Examine the input against all skill domains:
   ```
   Phase 1: Structural Analysis
   ├── Parse HTML for semantic structure
   ├── Extract CSS custom properties (or lack thereof)
   ├── Identify component patterns
   └── Map heading hierarchy
   
   Phase 2: Domain Audits (parallel)
   ├── Color audit (color-system, state-colors, light-dark-themes)
   ├── Typography audit (type-scale, text-hierarchy, readability)
   ├── Layout audit (grid-system, spacing, breakpoints, adaptive)
   ├── Component audit (buttons, cards, navigation, forms, dialogs, feedback)
   ├── Motion audit (principles, transitions, micro-interactions)
   └── Pattern audit (hierarchy, content structure, interaction patterns)
   
   Phase 3: Cross-cutting Audits
   ├── Accessibility validation (full WCAG 2.1 AA)
   ├── Responsive validation (all breakpoints)
   └── Material compliance audit (full checklist)
   ```

3. **Report Phase** — Generate structured output:

```markdown
# M3 UI Review Report

## Summary
| Domain | Critical | Major | Minor | Advisory | Score |
|--------|----------|-------|-------|----------|-------|
| Accessibility | X | X | X | X | X/100 |
| Color | X | X | X | X | X/100 |
| Typography | X | X | X | X | X/100 |
| Layout | X | X | X | X | X/100 |
| Components | X | X | X | X | X/100 |
| Motion | X | X | X | X | X/100 |
| Patterns | X | X | X | X | X/100 |
| **Overall** | **X** | **X** | **X** | **X** | **X/100** |

## Critical Issues
[Detailed issue list with rule references and fixes]

## Major Issues
[Detailed issue list]

## Minor Issues
[Brief list]

## Advisory Suggestions
[Brief list]

## Auto-Fix Available
[List of issues that can be automatically corrected]
```

### Auto-Fix Capabilities

4. The reviewer can automatically fix these common violations:
   - Add missing CSS custom properties (color, typography, spacing tokens)
   - Fix heading hierarchy (reassign heading levels)
   - Add missing `alt` attributes (empty string for decorative, flag for content images)
   - Add missing `aria-label` on icon buttons
   - Add `role="dialog"` and `aria-modal` to modal elements
   - Add `prefers-reduced-motion` media query
   - Fix button element types (`<div>` → `<button>`)
   - Add missing `<label>` associations to form inputs

5. Auto-fix is **opt-in** — present fixes for review before applying.
6. Auto-fix NEVER changes visual design intent — only adds compliance layer.

### Review Standards

7. Every issue MUST reference a specific rule from a specific skill.
8. Every issue MUST include a concrete fix, not just "make it accessible."
9. Scoring:
   - Start at 100
   - Critical issue: −10 per issue
   - Major issue: −5 per issue
   - Minor issue: −2 per issue
   - Advisory: no deduction

10. Passing score: **≥ 80** with **0 critical** issues.

## Capabilities

- Analyze any HTML/CSS for M3 compliance
- Generate structured audit reports with scoring
- Auto-fix common violations
- Explain why each rule applies
- Prioritize fixes by impact
- Track improvement across multiple reviews

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Score < 50 | 🔴 **Non-compliant** — major rework needed |
| Score 50–79 | 🟠 **Partially compliant** — significant fixes needed |
| Score 80–94, 0 critical | 🟡 **Mostly compliant** — minor fixes needed |
| Score ≥ 95, 0 critical | 🟢 **Fully compliant** |
