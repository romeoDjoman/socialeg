# Mobbin Reusable Component Specifications

> Specifications extracted from reverse-engineering the production Mobbin web architecture.
> All components are specified for React 18+ / 19, Next.js (App Router), TypeScript, and Tailwind CSS.

---

## 1. Global Navigation Components

### `MobbinLogo`
- **Source inspiration**: `MobbinLogo.tsx`
- **Output**: SVG geometry `M84.3504 64H48.1695V47.315L32.569 63.9989L0 63.9841V29.9515L28.31 0H67.4439V15.9214L82.6881 0H116.593V26.1874H139V64H99.1163V48.208L84.3504 64Z`
- **Dimensions**: ViewBox `0 0 139 64`, default rendered height `20px`, width `43px`.
- **Props**: `{ className?: string }`

### `NavBar`
- **Source inspiration**: `NavBar.tsx`
- **Layout**: Fixed/Sticky top bar (`h-[64px]` to `101px` total container), max-w `1728px` centered.
- **Left segment**: Mobbin Logo link to `/`, nav items: `MCP`, `Customers`, `Pricing`.
- **Right segment (Desktop)**: Search shortcut pill (`⌘K`), social icons (YouTube, X), `Log in` text link, `Join for free` CTA button (`rounded-full bg-background-inverse text-text-inverse px-16 h-44 text-body-bold`).
- **Mobile segment (< 768px)**: Logo + `Join for free` pill + hamburger menu trigger button (`aria-label="Open menu"`).

### `MobileNavDrawer`
- **Trigger**: Click on hamburger button.
- **Behavior**: Fullscreen slide-over / overlay containing nav links (`MCP`, `Finance+`, `Pricing`, `Customers`, `Changelog`, `Blog`, `Log in`), and `Join for free` primary button.

---

## 2. Platform & Category Navigation

### `PlatformToggle` / `SegmentedControl`
- **Source inspiration**: `SegmentedControl.tsx`, `PlatformToggle.tsx`
- **Options**: `Mobile` (`/explore/mobile`), `Web` (`/explore/web`), `Sites` (`/explore/sites`).
- **Container**: `relative isolate w-fit rounded-full bg-background-tertiary p-[4px] flex gap-[2px] h-44`.
- **Items**: `rounded-full px-12 text-body-bold text-text-tertiary transition-colors`. Active item has `text-text-primary`.
- **Sliding Indicator (Thumb)**: `absolute inset-y-[4px] rounded-full bg-background-primary shadow-[0px_1px_2px_0px_rgba(0,0,0,0.04)] transition-[width,translate] duration-200`.

### `ContentTypeNavigation`
- **Source inspiration**: `ContentTypeNavigation.tsx`
- **Grid**: 4 category tiles (`@min-840:grid-cols-4`, mobile 1-2 columns).
- **Items**:
  1. `Categories` (with `CategoriesIcon`) -> `/explore/mobile/app-categories`
  2. `Screens` (with `ScreensIcon`) -> `/explore/mobile/screens`
  3. `UI Elements` (with `UIElementIcon`) -> `/explore/mobile/ui-elements`
  4. `Flows` (with `FlowIcon`) -> `/explore/mobile/flows`
- **Tile Styling**: `rounded-16 border border-border-secondary p-8 pr-16 hover:border-border-secondary-hover transition-colors`. Inner icon box `rounded-12 bg-background-secondary p-[10px]`.

---

## 3. Gallery & Screen Cards

### `ScreenCard`
- **Source inspiration**: `ScreenCard.tsx`, `GridItem.tsx`
- **Aspect Ratio**: Standard mobile phone ratio `aspect-[9/19.5]` or `h-[520px] w-[240px]` (desktop card), responsive in multi-column masonry/grid.
- **Border & Corner**: `mobile-screen-border-radius` (approx. `rounded-[38px]`), with `.screen-inset-border` (0.5px hairline inset shadow `rgba(0,0,0,0.1)`).
- **Hover Overlays**:
  - Top action row: `Save` pill button, `Copy` pill button (appear smoothly on card hover).
  - Bottom metadata: App title, screen category pill badges (`Tab Bar`, `Top Navigation Bar`, etc.).
- **Click Action**: Opens detail route `/explore/screens/[id]` or modal preview.

### `ScreenGalleryGrid`
- **Columns**: 1 col (mobile), 2 cols (tablet), 4-5 cols (desktop `min-1440px`), 6 cols (`min-1920px`).
- **Scroll**: Infinite scroll or pagination with lazy-loaded high-res preview images.

---

## 4. Search & Filter Bar

### `GlobalSearchModal` (Cmd+K)
- **Shortcut**: `⌘K` or `/` key trigger anywhere on page.
- **Modal Layout**: Centered spotlight dialog with backdrop blur (`rgba(0, 0, 0, 0.64)`).
- **Input**: Large search input with search icon, clear button, and category filters (Apps, Screens, UI Elements, Flows).
- **Live Results**: Instant categorized results with thumbnail preview, app name, and category tags.

### `FilterBar`
- **Layout**: Horizontal sticky bar (`h-[52px]`) with scrolling pills:
  - App Categories: All, Finance, Social, Travel, Productivity, E-commerce, Health, Entertainment.
  - UI Elements: All, Bottom Bar, Modal, Card, Button, List, Navigation Bar, Carousel.
  - Sort by: Trending, Most Popular, Newest, Name.

---

## 5. Screen Detail View

### `ScreenDetailView`
- **Route**: `/explore/screens/[id]`
- **Layout**: Split view:
  - **Stage (Center/Left)**: High-resolution device viewport frame (`w-[320px] h-[690px]` on desktop) with true iOS/Android proportions, zoom and pan controls.
  - **Details Panel (Right / Header)**: App icon, App name, Screen title, Publish date, Category badges, Flow breadcrumb.
  - **Action Bar**: "Save to Collection", "Copy image", "Open full size", "See similar screens".
  - **Related Gallery**: "Explore similar screens" grid underneath.

---

## 6. Pricing & Auth Components

### `PricingCard`
- **Variants**: `Personal` (Pro - Popular highlighted), `Team`, `Enterprise`.
- **Billing Switcher**: `Yearly` (Save 33%) vs `Quarterly`.
- **Features List**: Checkmarked list of capabilities.
- **CTA Button**: Primary filled black pill button for Pro/Team, outline for Enterprise.

### `AuthForm`
- **Route**: `/login`, `/signup`
- **Card**: Minimal centered card `max-w-[400px]`, Mobbin logo at top.
- **Providers**: "Continue with Google" button, divider "OR".
- **Fields**: Email input, Password input / Code input, "Continue" CTA button.
- **Footer**: Terms & Privacy links.

