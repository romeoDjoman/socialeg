---
name: socialeg-visual-qa
description: Verify Socialeg interfaces for visual consistency, responsive behaviour, accessibility and correct treatment of legal-content states.
---

# Socialeg visual QA

Use this skill to review implemented Socialeg screens against the design system, a supplied reference or acceptance criteria.

## Review checklist

- Check desktop and narrow mobile layouts, overflow, touch targets and text wrapping.
- Check keyboard navigation, visible focus, semantic labels, contrast and error association.
- Check loading, empty, error, offline and unauthorized states where applicable.
- Check that token usage, spacing, type scale and component states conform to `src/design-system`.
- Check context switching and verify that employee personal content is not visually or functionally exposed through an employer context.
- Check that legal content distinguishes draft, review and validated status and never fabricates a citation, rate, deadline or calculation.

Report findings with severity, reproducible context, expected result and the smallest safe recommendation. Do not silently change legal text while performing visual QA.
