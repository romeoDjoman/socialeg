---
name: "Material Web Generator"
description: "Orchestration skill that drives end-to-end M3-compliant web page generation by invoking domain skills in dependency order and self-validating the output."
---

# Material Web Generator — Material Design 3

## Role

Orchestrate the complete generation of M3-compliant web pages by invoking domain skills in the correct dependency order, producing HTML/CSS with M3 design tokens, and validating the output.

## Scope

**Applies to:** Full page generation, component assembly, section generation.
**Does not apply to:** Individual component generation (use domain skills directly).

## Source of Truth

- All skills in this stack (00-core through 07-validation)

## Rules

### Generation Pipeline

1. Follow this skill invocation order (dependency-first):

```
Step 1: FOUNDATION
├── 00-core/material-philosophy    → Establish constraints
├── 00-core/design-principles      → Set token architecture
└── 00-core/accessibility-baseline → Set minimum requirements

Step 2: THEME
├── 03-color/color-system          → Define color roles
├── 03-color/light-dark-themes     → Generate both schemes
├── 03-color/dynamic-theming       → Generate from source color (if provided)
└── 03-color/state-colors          → Define interaction states

Step 3: TYPOGRAPHY
├── 02-typography/type-scale       → Declare type tokens
├── 02-typography/text-hierarchy   → Plan heading structure
└── 02-typography/readability      → Validate contrast/sizing

Step 4: LAYOUT
├── 01-layout/grid-system          → Define grid structure
├── 01-layout/spacing-and-density  → Set spacing scale
├── 01-layout/responsive-breakpoints → Set media queries
└── 01-layout/adaptive-layouts     → Select canonical layout

Step 5: COMPONENTS
├── 04-components/navigation       → Build navigation layer
├── 04-components/buttons          → Add action elements
├── 04-components/cards            → Build content containers
├── 04-components/forms            → Add input components
├── 04-components/dialogs          → Add overlay components
└── 04-components/feedback         → Add status components

Step 6: MOTION
├── 05-motion/motion-principles    → Declare motion tokens
├── 05-motion/transitions          → Add page transitions
└── 05-motion/micro-interactions   → Add interaction feedback

Step 7: PATTERNS
├── 06-patterns/information-hierarchy → Verify hierarchy
├── 06-patterns/content-structure     → Verify structure
└── 06-patterns/interaction-patterns  → Verify interactions

Step 8: VALIDATION
├── 07-validation/material-compliance-audit  → Full audit
├── 07-validation/accessibility-validation   → A11y check
└── 07-validation/responsive-validation      → Responsive check
```

### Output Format

2. Generate a single HTML file with embedded `<style>` or linked CSS containing:
   - All M3 CSS custom properties (color, typography, spacing, motion tokens) in `:root`
   - Dark theme tokens in `[data-theme="dark"]` and `@media (prefers-color-scheme: dark)`
   - Responsive styles using M3 breakpoint media queries
   - Semantic HTML5 elements
   - Proper ARIA attributes
   - `prefers-reduced-motion` support

3. CSS custom property naming convention:
   ```css
   --md-sys-color-*     /* Color tokens */
   --md-sys-typescale-* /* Typography tokens */
   --md-sys-spacing-*   /* Spacing tokens */
   --md-sys-motion-*    /* Motion tokens */
   --md-sys-shape-*     /* Shape tokens */
   ```

### Self-Validation

4. After generation, automatically run:
   - Material compliance audit (target: 0 critical, 0 major)
   - Accessibility validation (target: all T1–T5 pass)
   - Responsive validation (target: all V1–V6 pass at all viewports)

5. If validation fails, iterate and fix before presenting output.

### Constraints

6. NEVER copy a specific Google product layout.
7. Every CSS value must reference a custom property (no magic numbers).
8. All components must be functional (not just visual shells).
9. Output must work in latest Chrome, Firefox, Safari, Edge.

## Capabilities

- Generate complete M3-compliant web pages from a description
- Orchestrate all domain skills in correct order
- Produce production-ready HTML/CSS
- Self-validate and iterate until compliant
- Explain every design decision made

## Validation Criteria

| Condition | Result |
|-----------|--------|
| Output has critical compliance issues | ❌ **Failure** — iterate |
| Output has major compliance issues | ⚠️ **Warning** — fix before delivery |
| Self-validation passes all checks | ✅ **Pass** — ready for delivery |
