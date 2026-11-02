# Mobbin Interactive Behaviors & Micro-Interactions Specification

> Technical reverse-engineering of user interactions, keyboard shortcuts, animations, and modal state management.

---

## 1. Global Keyboard Navigation & Search Spotlight (Cmd+K)
- **Keybindings**: `Meta+K` / `Ctrl+K` and `/` (when not typing in an input).
- **Behavior**:
  - Focus is locked inside the dialog.
  - Escape closes the dialog and returns focus to the trigger.
  - Arrow keys (`ArrowUp`, `ArrowDown`) navigate results.
  - `Enter` navigates to the selected screen or category.
- **Search debounce**: `150ms`.
- **Filtering**: Instant query matching against App Names, Screen Names, Categories, UI Elements, and Flows.

---

## 2. Segmented Control Animated Thumb (`SegmentedControlThumb`)
- **Container**: `div[role="radiogroup"]` with `h-44`, padding `4px`.
- **Thumb**:
  - Absolute element positioned behind the text with `z-index: 0`.
  - Background: White (`#ffffff`), `rounded-full`, subtle shadow `0px 1px 2px 0px rgba(0,0,0,0.04)`.
  - Animation: Uses CSS `transition: translate 200ms cubic-bezier(0.16, 1, 0.3, 1), width 200ms cubic-bezier(0.16, 1, 0.3, 1)`.
  - When user switches tab (e.g. Mobile -> Web -> Sites), the thumb smoothly translates and adjusts its width to match the target element's bounding rect.

---

## 3. Screen Card Hover & Action Layer
- **Default State**:
  - Rounded frame `mobile-screen-border-radius` (approx. `rounded-[32px]`).
  - Screen image with `object-cover object-top`.
  - Hairline border via pseudo-element `rgba(0, 0, 0, 0.1) 0px 0px 0px 0.5px inset`.
- **Hover State**:
  - Slight scale transform `scale(1.015)` with `duration-200 ease-out`.
  - Floating top actions appear (`opacity: 1`, `translate-y-0`):
    - `Save` pill button: Saves to user collection, triggers heart or bookmark icon state.
    - `Copy` pill button: Copies image URL or bitmap to clipboard with tooltip "Copied!".
  - Bottom metadata: App name and tag chips highlight.

---

## 4. Filter Bar Pill Carousel
- **Horizontal Scrolling**:
  - `overflow-x: auto` with `scrollbar-none`.
  - Left & Right scroll buttons (`Scroll left`, `Scroll right`) appear when content overflows.
  - Clicking arrow buttons scrolls by `±240px` smoothly with `behavior: 'smooth'`.
- **Active Filter State**:
  - Pill becomes active with `bg-background-inverse text-text-inverse`.
  - Inactive pills: `bg-background-tertiary text-text-primary hover:bg-background-tertiary-hover`.

---

## 5. Screen Detail Inspector & Zoom
- **Device Frame Presentation**:
  - Standard iPhone 16 Pro / Android frame with speaker and dynamic island cutout indicator.
  - Zoom controls: `100%`, `Fit`, `Zoom in (+)` and `Zoom out (-)`.
  - Drag / Pan support when zoomed in.
- **Copy & Export**:
  - "Copy to Clipboard", "Download PNG", "Open in Figma / Design tool".

---

## 6. Pro Upgrade & Save Modals
- **Save Modal**:
  - Lists existing collections with checkbox.
  - "Create new collection" inline form.
- **Pro Modal Trigger**:
  - Displayed when clicking "Export", "Copy high-res", or browsing deep locked content.
  - Clean modal displaying plan comparison, $15/mo value, and "Upgrade to Pro" CTA.

