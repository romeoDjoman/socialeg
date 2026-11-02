export interface ScreenItem {
  id: string;
  appName: string;
  appSlug: string;
  appLogo: string;
  screenTitle: string;
  platform: 'ios' | 'android' | 'web';
  category: string;
  screenType: string;
  screenTypeSlug: string;
  elements: string[];
  flows: string[];
  imageUrl: string;
  publishedAt: string;
  isPro?: boolean;
}

export interface CustomerStory {
  slug: string;
  title: string;
  category: string;
  company: string;
  summary: string;
  quote: string;
  author: string;
  role: string;
  coverImage: string;
}

export const SCREEN_DATA: ScreenItem[] = [
  {
    id: "c54ba5f0-0a6e-467d-9a36-6967b8b4c34f",
    appName: "Viator",
    appSlug: "viator",
    appLogo: "https://bytescale.mobbin.com/FW25bBB/image/mobbin.com/prod/content/app_logos/a6210a90-d8d3-4155-8957-304a038ca328.webp?f=png&w=400&q=85&fit=shrink-cover",
    screenTitle: "Viator iOS Signup Screen",
    platform: "ios",
    category: "Travel",
    screenType: "Signup",
    screenTypeSlug: "signup",
    elements: ["Top Navigation Bar", "Button", "Text Input", "Divider"],
    flows: ["Creating Account", "Logging In"],
    imageUrl: "https://bytescale.mobbin.com/FW25bBB/image/mobbin.com/prod/file.webp?enc=1.BQnbdJK6.QOPQktyn-D0PXGKs",
    publishedAt: "Oct 2026",
    isPro: false
  },
  {
    id: "699fb932-5385-4dcf-b214-896781ca7ca4",
    appName: "Tabby",
    appSlug: "tabby",
    appLogo: "https://bytescale.mobbin.com/FW25bBB/image/mobbin.com/prod/file.webp?enc=1.BQnbdJK6.1UgsuoVdk49szzXE",
    screenTitle: "Tabby iOS Login Screen",
    platform: "ios",
    category: "Finance",
    screenType: "Login",
    screenTypeSlug: "login",
    elements: ["Top Navigation Bar", "Status Dot", "Text Input", "Button"],
    flows: ["Logging In"],
    imageUrl: "https://bytescale.mobbin.com/FW25bBB/image/mobbin.com/prod/file.webp?enc=1.BQnbdJK6.VH9Tih0KZwKFOsn9",
    publishedAt: "Sep 2026",
    isPro: false
  },
  {
    id: "fba27ddb-fd90-4b1e-8270-77f286001914",
    appName: "Netflix",
    appSlug: "netflix",
    appLogo: "https://bytescale.mobbin.com/FW25bBB/image/mobbin.com/prod/file.webp?enc=1.BQnbdJK6.hOtxxbcWfR-EKi7Y",
    screenTitle: "Netflix iOS Login screen",
    platform: "ios",
    category: "Entertainment",
    screenType: "Login",
    screenTypeSlug: "login",
    elements: ["Top Navigation Bar", "Button", "Text Input", "Link"],
    flows: ["Logging In", "Resetting Password"],
    imageUrl: "https://bytescale.mobbin.com/FW25bBB/image/mobbin.com/prod/file.webp?enc=1.BQnbdJK6._swQ2rN3BpA1Nhdx",
    publishedAt: "Oct 2026",
    isPro: false
  },
  {
    id: "04517e3b-abac-4250-8af0-433d2c26d7de",
    appName: "KakaoBank",
    appSlug: "kakaobank",
    appLogo: "https://bytescale.mobbin.com/FW25bBB/image/mobbin.com/prod/file.webp?enc=1.BQnbdJK6.tiip-4j2ecXQC4LX",
    screenTitle: "KakaoBank iOS Home & Balance",
    platform: "ios",
    category: "Finance",
    screenType: "Wallet & Balance",
    screenTypeSlug: "wallet-balance",
    elements: ["Tab Bar", "Top Navigation Bar", "Divider", "Status Dot"],
    flows: ["Editing & Updating", "Logging In"],
    imageUrl: "https://bytescale.mobbin.com/FW25bBB/image/mobbin.com/prod/file.webp?enc=1.BQnbdJK6.i7hB2FBFJpfq7NMH",
    publishedAt: "Sep 2026",
    isPro: true
  },
  {
    id: "2aeb4bc9-a474-4696-92b6-5f1b3994a0a9",
    appName: "TheFork",
    appSlug: "thefork",
    appLogo: "https://bytescale.mobbin.com/FW25bBB/image/mobbin.com/prod/file.webp?enc=1.BQnbdJK6.tiip-4j2ecXQC4LX",
    screenTitle: "TheFork iOS Restaurant Discovery",
    platform: "ios",
    category: "Food & Drink",
    screenType: "Home",
    screenTypeSlug: "home",
    elements: ["Tab Bar", "Top Navigation Bar", "Floating Action Button", "Carousel"],
    flows: ["Publishing", "Selecting & Choosing", "Listing"],
    imageUrl: "https://bytescale.mobbin.com/FW25bBB/image/mobbin.com/prod/file.webp?enc=1.BQnbdJK6.G8-Ys0P1-fpAqbpk",
    publishedAt: "Aug 2026",
    isPro: false
  },
  {
    id: "8c771b92-7489-40c2-9e28-18e47bfbeee4",
    appName: "Revolut",
    appSlug: "revolut",
    appLogo: "https://bytescale.mobbin.com/FW25bBB/image/mobbin.com/prod/file.webp?enc=1.BQnbdJK6.e_ckLNnKN1MvkJKO",
    screenTitle: "Revolut Business Analytics",
    platform: "ios",
    category: "Finance",
    screenType: "Analytics",
    screenTypeSlug: "analytics",
    elements: ["Segmented Control", "Top Navigation Bar", "Chart", "Card"],
    flows: ["Viewing Insights", "Filtering"],
    imageUrl: "https://bytescale.mobbin.com/FW25bBB/image/mobbin.com/prod/file.webp?enc=1.BQnbdJK6.GI5TSQJ0f6sEZC4b",
    publishedAt: "Aug 2026",
    isPro: true
  },
  {
    id: "e43b6791-c913-4318-8f81-5d97f26f2129",
    appName: "Linear",
    appSlug: "linear",
    appLogo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=80",
    screenTitle: "Linear Web Issue Tracker & Board",
    platform: "web",
    category: "Productivity",
    screenType: "Dashboard",
    screenTypeSlug: "dashboard",
    elements: ["Sidebar", "Command Menu", "Kanban Column", "Badge"],
    flows: ["Creating Issue", "Filtering"],
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&auto=format&fit=crop&q=80",
    publishedAt: "Oct 2026",
    isPro: false
  },
  {
    id: "19d45389-9e8c-4f81-9b1b-b413bb9376aa",
    appName: "Airbnb",
    appSlug: "airbnb",
    appLogo: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=100&auto=format&fit=crop&q=80",
    screenTitle: "Airbnb Explore Stay Detail",
    platform: "ios",
    category: "Travel",
    screenType: "Detail",
    screenTypeSlug: "detail",
    elements: ["Carousel", "Rating Badge", "Sticky Footer", "Map View"],
    flows: ["Booking", "Selecting Dates"],
    imageUrl: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=900&auto=format&fit=crop&q=80",
    publishedAt: "Sep 2026",
    isPro: false
  }
];

export const CATEGORIES = [
  { name: "Finance", count: 1420, slug: "finance" },
  { name: "Travel", count: 890, slug: "travel" },
  { name: "Productivity", count: 1250, slug: "productivity" },
  { name: "Entertainment", count: 670, slug: "entertainment" },
  { name: "Social Networking", count: 980, slug: "social" },
  { name: "E-Commerce", count: 1110, slug: "e-commerce" },
  { name: "Health & Fitness", count: 540, slug: "health-fitness" },
  { name: "Education", count: 430, slug: "education" }
];

export const SCREEN_TYPES = [
  { name: "Login", count: 3240, slug: "login" },
  { name: "Signup", count: 2980, slug: "signup" },
  { name: "Home", count: 4120, slug: "home" },
  { name: "Wallet & Balance", count: 850, slug: "wallet-balance" },
  { name: "Forgot Password", count: 1210, slug: "forgot-password" },
  { name: "My Account & Profile", count: 1940, slug: "my-account-profile" },
  { name: "Settings & Preferences", count: 2150, slug: "settings-preferences" },
  { name: "Checkout", count: 960, slug: "checkout" }
];

export const UI_ELEMENTS = [
  { name: "Tab Bar", count: 4500, slug: "tab-bar" },
  { name: "Top Navigation Bar", count: 6200, slug: "top-navigation-bar" },
  { name: "Divider", count: 8100, slug: "divider" },
  { name: "Status Dot", count: 1400, slug: "status-dot" },
  { name: "Floating Action Button", count: 720, slug: "floating-action-button" },
  { name: "Carousel", count: 1890, slug: "carousel" },
  { name: "Segmented Control", count: 1150, slug: "segmented-control" },
  { name: "Bottom Sheet / Modal", count: 2430, slug: "modal" }
];

export const FLOWS = [
  { name: "Logging In", count: 3100, slug: "logging-in" },
  { name: "Creating Account", count: 2800, slug: "creating-account" },
  { name: "Resetting Password", count: 1190, slug: "resetting-password" },
  { name: "Editing & Updating", count: 1450, slug: "editing-updating" },
  { name: "Publishing", count: 890, slug: "publishing" },
  { name: "Subscribing", count: 1220, slug: "subscribing" },
  { name: "Checkout & Payment", count: 940, slug: "checkout-payment" }
];

export const CUSTOMER_STORIES: CustomerStory[] = [
  {
    slug: "cursor",
    company: "Cursor",
    category: "SaaS / Devtools",
    title: "How Cursor offloads the 20% to Mobbin, so the team can build the 80%",
    summary: "Cursor uses Mobbin to quickly reference interaction patterns across native and web apps without reinventing the wheel.",
    quote: "Mobbin is like having an archive of every great interaction designed in the last ten years right at our fingertips.",
    author: "Aman Sanger",
    role: "Co-Founder",
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80"
  },
  {
    slug: "sanctum",
    company: "Sanctum",
    category: "Fintech",
    title: "How Sanctum's solo designer became a \"1.5x designer team\" without hiring",
    summary: "By leveraging Mobbin's deep search and curated flows, Sanctum shipped their brand-new mobile app in record time.",
    quote: "I can find real UX solutions to complex wallet and staking interactions in seconds.",
    author: "FP Lee",
    role: "Lead Product Designer",
    coverImage: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&auto=format&fit=crop&q=80"
  },
  {
    slug: "okx",
    company: "OKX",
    category: "Fintech",
    title: "How OKX's designers study apps that aren't available in their market",
    summary: "Mobbin enables global design teams to analyze regional UX patterns and localized user behaviors worldwide.",
    quote: "Mobbin gives our international team instant visibility into market-specific design nuances.",
    author: "Elena Rostova",
    role: "Global UX Director",
    coverImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&auto=format&fit=crop&q=80"
  }
];

