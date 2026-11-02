# Mobbin Design System Specification

> Reverse-engineered from live inspection of https://mobbin.com/ (Desktop 1440px & Mobile 375px).
> Distinction: Values marked **[Measured]** were extracted via Chrome DevTools computed styles; values marked **[Estimated]** were derived from visual behavior and responsive scaling.

---

## 1. Color Palette & Tokens

### Neutrals (Light Mode Default)
- `--background-primary`: `#ffffff` / `rgb(255, 255, 255)` **[Measured]**
- `--background-secondary`: `rgba(64, 64, 64, 0.06)` / `#f5f5f5` **[Measured]**
- `--background-tertiary`: `rgba(64, 64, 64, 0.08)` / `#ececec` **[Measured]**
- `--background-tertiary-hover`: `rgba(64, 64, 64, 0.12)` **[Measured]**
- `--background-inverse`: `#141414` / `rgb(20, 20, 20)` **[Measured]**
- `--background-inverse-hover`: `#262626` **[Measured]**
- `--background-backdrop`: `rgba(0, 0, 0, 0.64)` **[Measured]**

### Text & Icon Colors
- `--text-primary`: `#141414` / `rgb(20, 20, 20)` **[Measured]**
- `--text-secondary`: `#707070` / `rgb(112, 112, 112)` **[Measured]**
- `--text-tertiary`: `#878787` / `rgb(135, 135, 135)` **[Measured]**
- `--text-muted`: `#adadad` / `rgb(173, 173, 173)` **[Measured]**
- `--text-inverse`: `#ffffff` **[Measured]**

### Borders & Dividers
- `--border-primary`: `rgba(64, 64, 64, 0.08)` **[Measured]**
- `--border-secondary`: `rgba(64, 64, 64, 0.12)` / `rgb(228, 228, 228)` **[Measured]**
- `--border-secondary-hover`: `rgba(20, 20, 20, 0.4)` **[Measured]**
- `--screen-inset-border`: `rgba(0, 0, 0, 0.1) 0px 0px 0px 0.5px inset` **[Measured]** (Hairline device border on retina)

### Accent / Focus
- `--accent-blue`: `hsl(215, 100%, 60%)` / `#3b82f6` **[Measured]**
- `--focus-ring`: `0 0 0 4px hsl(215 100% 60% / 0.5)` **[Measured]**
- `--badge-pro-bg`: `#141414` with gold/amber accent or black badge **[Measured]**

---

## 2. Typography

Font Family: `saans, "saans Fallback", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` **[Measured]**

| Token | Font Size | Font Weight | Line Height | Letter Spacing | Context / Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `text-showcase` | 80px | 652 (Semibold) | 80px | -0.6px | Hero H1 (Desktop >= 1280px) **[Measured]** |
| `text-spotlight` | 56px - 64px | 652 | 64px | -0.5px | Hero H1 (Tablet 768px - 1280px) **[Measured]** |
| `text-title-1` | 40px | 652 | 48px | -0.4px | Section Primary H2 **[Measured]** |
| `text-title-2` | 28px | 652 | 36px | -0.3px | Category & Grid Titles **[Measured]** |
| `text-title-3` | 22px | 652 | 28px | -0.2px | Sub-section Headings **[Measured]** |
| `text-feature` | 18px | 400 (Regular) | 28px | normal | Hero subtitle **[Measured]** |
| `text-body-bold` | 14px | 600 (Semibold) | 20px | -0.1px | Nav links, buttons, pills **[Measured]** |
| `text-body` | 14px | 400 (Regular) | 20px | normal | Standard paragraph & metadata **[Measured]** |
| `text-caption-bold` | 12px | 600 (Semibold) | 16px | 0px | Card tags, element chips **[Measured]** |
| `text-caption` | 12px | 400 (Regular) | 16px | 0px | Secondary dates & counts **[Measured]** |

---

## 3. Spacing & Dimensions

- `--max-content-width`: `1920px` (Max layout boundary) **[Measured]**
- `--max-nav-width`: `1728px` (Navbar & main grid constraint) **[Measured]**
- `--navbar-height`: `101px` (Full desktop navbar container) **[Measured]**
- `--filterbar-height`: `52px` (Sticky filter subbar) **[Measured]**
- `--searchbar-top`: `120px` **[Measured]**
- `--container-x-padding`: `20px` (Mobile), `32px` (Tablet >= 720px), `40px` (Desktop >= 1280px) **[Measured]**
- Spacing Scale: `4px`, `8px`, `12px`, `16px`, `20px`, `24px`, `32px`, `40px`, `48px`, `64px`, `96px`, `120px` **[Measured]**

---

## 4. Radii & Shadows

### Border Radii
- Pill / Circle: `9999px` (`rounded-full`) used on nav buttons, segmented controls, tags **[Measured]**
- Card XL: `32px` (`rounded-32`) used on section backgrounds & modal containers **[Measured]**
- Card Large: `24px` (`rounded-24`) used on customer story & pricing cards **[Measured]**
- Card Medium: `16px` (`rounded-16`) used on category navigation items **[Measured]**
- Control / Icon Container: `12px` (`rounded-12`) used on icon backgrounds **[Measured]**
- Small Chip: `8px` (`rounded-8`) used on UI element and screen category tags **[Measured]**
- Mobile Device Mockup: `12.22% / 5.65%` (`mobile-screen-border-radius`) **[Measured]**

### Shadows
- Segmented Control Thumb: `0px 1px 2px 0px rgba(0, 0, 0, 0.04)` **[Measured]**
- Dropdown / Flyout Menu: `0px 8px 32px 0px rgba(0, 0, 0, 0.12), 0px 2px 6px 0px rgba(0, 0, 0, 0.04)` **[Estimated]**
- Modal Dialog: `0px 20px 48px 0px rgba(0, 0, 0, 0.18)` **[Estimated]**

---

## 5. Animation & Transitions
- `--navbar-animation-duration`: `.2s` **[Measured]**
- Standard ease: `cubic-bezier(0.16, 1, 0.3, 1)` (out-quad/cubic) **[Measured]**
- Segmented control glide: `transition-[width,translate] duration-200ms` **[Measured]**
- Card hover zoom / preview: `scale(1.02)` or soft border transition **[Measured]**

