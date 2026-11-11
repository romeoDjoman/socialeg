---
name: socialeg-design-system
description: Apply the Socialeg visual system when creating or refining interface foundations, primitives, or layouts for the Socialeg Web product.
---

# Socialeg design system

Use this skill for Socialeg UI foundations and reusable components. Start from `src/design-system/tokens.css` and `src/design-system/tokens.json`; use semantic tokens rather than literal colour values.

Socialeg serves employer/RH and employee/insured contexts in Ivorian social-law workflows. The interface must communicate clarity and care without representing a legal conclusion.

## Required decisions

- Keep a single visual language across both contexts; change navigation and permissions, not the basic interaction patterns.
- Design every form, table and card for loading, empty, error, disabled and permission-denied states when relevant.
- Meet keyboard access and visible focus requirements; colour cannot be the only status signal.
- Surface validation state, source and verification date for any legal content when those data exist.
- Prefer clear, reversible actions and plain French labels.

## Boundaries

- Do not add rates, legal deadlines, legal claims or calculated outcomes to examples or components.
- Do not turn an informative status into a legal validation statement.
- Do not introduce a UI dependency or change global styling conventions without checking the host project first.
