# Mobbin Routes & Information Architecture Map

> Comprehensive map of public, explore, detail, collection, and transactional routes observed on https://mobbin.com/.

---

## 1. Public Marketing & Brand Routes

| Route | Page Title / Purpose | Key Components |
| :--- | :--- | :--- |
| `/` | Landing / Homepage | Hero showcase, customer logos, MCP showcase, curated collections, FAQ, FooterReveal |
| `/pricing` | Pricing Plans & Feature Matrix | Billing toggle (Yearly/Quarterly), Pro/Team/Enterprise cards, full feature comparison table, FAQs |
| `/customers` | Customer Stories & Case Studies | Story cards (Cursor, Sanctum, OKX, Cognition, Design+Code), quote testimonials |
| `/customers/[slug]` | Individual Case Study Detail | In-depth customer story, problem/solution, metrics, related quotes |
| `/mcp` | Mobbin MCP Server for AI Agents | Technical value proposition, integration terminal commands, prompt examples, FAQ |

---

## 2. Exploration & Gallery Routes

| Route | Page Title / Purpose | Key Components |
| :--- | :--- | :--- |
| `/explore` | Redirects to `/explore/mobile` | Automatic platform default redirect |
| `/explore/mobile` | Mobile App Designs Hub | Hero heading, PlatformToggle (Mobile/Web/Sites), ContentTypeNavigation, Popular Collections, Trending screens grid |
| `/explore/web` | Web App Designs Hub | Web desktop screen gallery, web filter presets, web collections |
| `/explore/sites` | Landing & Marketing Sites Hub | Full-page website design inspiration, scroll captures |
| `/explore/mobile/app-categories` | App Category Taxonomy Directory | Grid of app industries (Fintech, Travel, Social, Crypto, AI, E-Commerce, etc.) |
| `/explore/mobile/screens` | Screen Types Taxonomy Directory | Categorized list of screen types (Login, Home, Onboarding, Checkout, Settings, etc.) |
| `/explore/mobile/screens/[slug]` | Specific Screen Type Gallery | E.g. `/explore/mobile/screens/login` - Full gallery of screens tagged with that type, filter bar |
| `/explore/mobile/ui-elements` | UI Elements Taxonomy Directory | UI components taxonomy (Buttons, Modals, Tab Bars, Carousels, Floating Action Buttons) |
| `/explore/mobile/ui-elements/[slug]` | Specific UI Element Gallery | Gallery of screens featuring that specific UI element |
| `/explore/mobile/flows` | User Flows Taxonomy Directory | Multi-step user journeys (Creating Account, Onboarding, Checkout, Subscribing) |
| `/explore/mobile/flows/[slug]` | Specific Flow Gallery & Steps | Multi-screen sequence viewer for the selected flow |

---

## 3. Detail & Collection Routes

| Route | Page Title / Purpose | Key Components |
| :--- | :--- | :--- |
| `/explore/screens/[id]` | Screen Detail View & Modal | High-res device mockup frame, metadata sidebar, zoom controls, tags, similar screens |
| `/collections` | User Saved Collections | My collections grid, create collection dialog, public/private toggles |
| `/collections/[id]` | Collection Detail View | Collection title, description, creator avatar, screen cards in collection |

---

## 4. Authentication & Account Routes

| Route | Page Title / Purpose | Key Components |
| :--- | :--- | :--- |
| `/login` | User Login | OAuth button (Google), Email magic link/password input, continue CTA |
| `/signup` | User Registration | Signup flow, plan onboarding selection |
| `/settings` | User Account & Preferences | Profile details, subscription management, theme preference |

