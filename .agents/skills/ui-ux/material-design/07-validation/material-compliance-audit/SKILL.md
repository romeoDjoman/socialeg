---
name: "Material Compliance Audit"
description: "Provides a systematic checklist-based audit system to evaluate any web interface against the full M3 specification, with severity levels and remediation guidance."
---

# Material Compliance Audit — Material Design 3

## Role

Systematically audit any web interface for Material Design 3 compliance across all domains (color, typography, layout, components, motion, accessibility).

## Scope

**Applies to:** Any HTML/CSS web interface claiming M3 compliance.
**Does not apply to:** Native mobile apps, design mockups (use those respective tools).

## Source of Truth

- All skills in this stack (00-core through 06-patterns)
- Material Design 3 — Full specification: `https://m3.material.io`

## Rules

### Audit Severity Levels

| Level | Icon | Meaning | Action Required |
|-------|------|---------|-----------------|
| **Critical** | 🔴 | Accessibility violation or broken functionality | Must fix immediately |
| **Major** | 🟠 | M3 rule violation affecting usability | Must fix before release |
| **Minor** | 🟡 | M3 guideline deviation, still functional | Should fix |
| **Advisory** | 🔵 | Best practice suggestion, optional improvement | May fix |

### Audit Checklist

The audit covers these domains in order:

**1. Accessibility (Critical)**
- [ ] Color contrast ratios meet WCAG 2.1 AA
- [ ] All interactive elements have 48×48dp minimum target
- [ ] Keyboard navigation works for all interactive elements
- [ ] Focus indicators are visible
- [ ] All images have appropriate alt text
- [ ] All form inputs have associated labels
- [ ] ARIA roles and properties are correct
- [ ] `prefers-reduced-motion` is respected

**2. Color System (Major)**
- [ ] CSS custom properties used for all colors (no hardcoded hex in components)
- [ ] All 29 standard color roles are defined
- [ ] `on-` colors correctly paired with surface colors
- [ ] Both light and dark schemes are functional
- [ ] Error states use `error` role, not custom red

**3. Typography (Major)**
- [ ] All text uses M3 type scale tokens
- [ ] Heading hierarchy is correct (single h1, no skipped levels)
- [ ] Minimum text sizes respected (14px body, 11px labels)
- [ ] Line lengths are within 45–80 characters

**4. Layout (Major)**
- [ ] Grid system is used with correct columns per breakpoint
- [ ] Spacing follows 4dp/8dp scale
- [ ] Layout adapts across all window size classes
- [ ] No horizontal scroll on any breakpoint
- [ ] Navigation changes at breakpoints

**5. Components (Minor)**
- [ ] Button hierarchy is correct (max one filled per group)
- [ ] Cards use correct shape (12dp radius) and structure
- [ ] Dialogs trap focus and have correct ARIA
- [ ] Form fields have visible labels (not placeholder-only)
- [ ] Interactive elements have state layers

**6. Motion (Minor)**
- [ ] Transitions use M3 easing curves
- [ ] Duration is within M3 token ranges
- [ ] Click/tap has visual feedback (ripple or state change)
- [ ] Loading states use skeleton or progress indicator

**7. Patterns (Advisory)**
- [ ] Clear information hierarchy with 3 emphasis levels
- [ ] Empty states are designed (not blank)
- [ ] Content structure follows progressive disclosure
- [ ] Search/filter provides clear active state and clear option

### Audit Output Format

The audit produces a structured report:
```
## M3 Compliance Audit Report
Date: [date]
URL/Component: [target]

### Summary
- Critical: X issues
- Major: X issues
- Minor: X issues
- Advisory: X suggestions
- Score: X/100

### Issues
#### [CRITICAL] [Domain] — [Issue Title]
**Rule**: [Reference to specific M3 rule]
**Found**: [What was detected]
**Expected**: [What should be present]
**Fix**: [Specific remediation steps]

...
```

## Capabilities

- Run full compliance audit on any HTML/CSS
- Generate structured audit reports
- Prioritize issues by severity
- Provide specific fix instructions for each issue
- Calculate compliance score

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Any critical issues found | ❌ **Not compliant** — must fix |
| Major issues found | ⚠️ **Partially compliant** — fix before release |
| Only minor/advisory issues | ✅ **Compliant with improvements available** |
| No issues found | ✅ **Fully compliant** |
