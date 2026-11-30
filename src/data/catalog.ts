export type ProductCategory =
  | "eBooks"
  | "Video Courses"
  | "Web Design"
  | "Audio Courses"
  | "Music";

export interface DigitalProduct {
  id: string;
  slug: string;
  title: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  license: "Resell Rights" | "Personal Use" | "Commercial Use";
  format: string;
  fileSize: string;
  rating: number;
  salesCount: number;
  shortDescription: string;
  highlights: string[];
  badge?: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  category: "Social Media" | "SEO & Traffic" | "Email & Funnels" | "Personal Growth";
  level: "Beginner" | "Intermediate";
  price: number;
  originalPrice?: number;
  lessons: number;
  duration: string;
  rating: number;
  studentsCount: number;
  instructor: string;
  shortDescription: string;
  modules: {
    title: string;
    lessons: string[];
  }[];
  certificateIncluded: boolean;
}

export interface MembershipTier {
  id: string;
  name: string;
  price: number;
  billing: string;
  badge?: string;
  description: string;
  features: string[];
  ctaText: string;
  highlighted?: boolean;
}

export interface FreeAcademy {
  id: string;
  title: string;
  duration: string;
  lessons: number;
  topic: string;
  description: string;
}

export const DIGITAL_PRODUCTS: DigitalProduct[] = [
  {
    id: "dp-1",
    slug: "ai-for-entrepreneurs",
    title: "AI for Entrepreneurs",
    category: "eBooks",
    price: 4.95,
    originalPrice: 19.0,
    license: "Resell Rights",
    format: "PDF & EPUB (142 pages)",
    fileSize: "18.4 MB",
    rating: 4.9,
    salesCount: 640,
    badge: "Bestseller",
    shortDescription:
      "Practical frameworks for integrating AI workflows, automation, and content systems into modern solo and small-team businesses.",
    highlights: [
      "Full Master Resell Rights included",
      "Ready-to-use prompt templates & checklists",
      "Editable sales page copy included",
    ],
  },
  {
    id: "dp-2",
    slug: "300-ways-to-make-money-with-chatgpt",
    title: "300+ Ways to Make Money with ChatGPT",
    category: "eBooks",
    price: 4.95,
    license: "Resell Rights",
    format: "PDF & DOCX (190 pages)",
    fileSize: "24.1 MB",
    rating: 4.8,
    salesCount: 520,
    shortDescription:
      "A structured playbook of freelance services, digital products, and micro-agency offers powered by generative AI.",
    highlights: [
      "300+ categorized monetization ideas",
      "Client outreach scripts included",
      "Resell Rights license certificate",
    ],
  },
  {
    id: "dp-3",
    slug: "1-percent-better-every-day",
    title: "1 Percent Better Every Day",
    category: "eBooks",
    price: 4.95,
    license: "Resell Rights",
    format: "PDF & EPUB (112 pages)",
    fileSize: "12.0 MB",
    rating: 4.9,
    salesCount: 410,
    shortDescription:
      "Habit-stacking and compounding productivity principles designed for founders, creators, and lifelong learners.",
    highlights: [
      "90-day habit tracker workbook",
      "Full Resell Rights included",
      "Clean, print-ready layout",
    ],
  },
  {
    id: "dp-4",
    slug: "affiliate-marketing-mastery",
    title: "Affiliate Marketing Mastery",
    category: "eBooks",
    price: 4.95,
    originalPrice: 27.0,
    license: "Resell Rights",
    format: "PDF (164 pages)",
    fileSize: "15.8 MB",
    rating: 4.7,
    salesCount: 385,
    badge: "Sale",
    shortDescription:
      "Step-by-step guide to selecting high-converting offers, building review funnels, and driving organic & paid traffic.",
    highlights: [
      "Funnel blueprints & email swipes",
      "Traffic source comparison matrix",
      "Resell Rights included",
    ],
  },
  {
    id: "dp-5",
    slug: "amazon-fba-success-blueprint",
    title: "Amazon FBA Success Blueprint",
    category: "eBooks",
    price: 4.95,
    license: "Resell Rights",
    format: "PDF (128 pages)",
    fileSize: "14.2 MB",
    rating: 4.6,
    salesCount: 290,
    shortDescription:
      "Product research criteria, supplier sourcing, listing optimization, and launch strategies for private-label sellers.",
    highlights: [
      "Supplier vetting checklist",
      "PPC launch campaign guide",
      "Resell Rights included",
    ],
  },
  {
    id: "dp-6",
    slug: "150-childrens-ebook-bundle",
    title: "150 Children's eBook Bundle",
    category: "eBooks",
    price: 7.95,
    originalPrice: 27.0,
    license: "Resell Rights",
    format: "PDF & Illustrated Pack",
    fileSize: "340 MB",
    rating: 4.9,
    salesCount: 475,
    badge: "Bundle",
    shortDescription:
      "A curated collection of 150 illustrated children's stories and activity books ready for personal libraries or digital storefronts.",
    highlights: [
      "150 complete illustrated titles",
      "Ideal for KDP & digital bundles",
      "Full Resell Rights included",
    ],
  },
  {
    id: "dp-7",
    slug: "ai-profit-masterclass-video-kit",
    title: "AI Profit Masterclass Video Kit",
    category: "Video Courses",
    price: 7.95,
    originalPrice: 27.0,
    license: "Resell Rights",
    format: "18 HD MP4 Videos + Slides",
    fileSize: "1.4 GB",
    rating: 4.8,
    salesCount: 310,
    badge: "Popular",
    shortDescription:
      "Over-the-shoulder video training showing how to package AI tools into profitable digital services and micro-products.",
    highlights: [
      "18 HD 1080p video lessons",
      "Ready-made sales funnel assets",
      "Master Resell Rights included",
    ],
  },
  {
    id: "dp-8",
    slug: "short-form-video-growth-system",
    title: "Short-Form Video Growth System",
    category: "Video Courses",
    price: 6.95,
    license: "Resell Rights",
    format: "14 HD MP4 Videos",
    fileSize: "980 MB",
    rating: 4.7,
    salesCount: 245,
    shortDescription:
      "Hook formulas, retention editing, and multi-platform distribution for Reels, Shorts, and TikTok.",
    highlights: [
      "50 viral hook templates",
      "Content calendar spreadsheet",
      "Resell Rights included",
    ],
  },
  {
    id: "dp-9",
    slug: "executive-saas-wordpress-theme",
    title: "Executive SaaS WordPress Theme",
    category: "Web Design",
    price: 7.95,
    originalPrice: 29.0,
    license: "Personal Use",
    format: "WP Theme ZIP + Demo XML",
    fileSize: "42 MB",
    rating: 4.8,
    salesCount: 195,
    shortDescription:
      "Clean, responsive WordPress theme built for SaaS startups, consultancies, and digital agencies with fast Core Web Vitals.",
    highlights: [
      "12 pre-built landing page layouts",
      "Gutenberg & Elementor compatible",
      "Personal & client project use",
    ],
  },
  {
    id: "dp-10",
    slug: "modern-agency-html-template-pack",
    title: "Modern Agency HTML Template Pack",
    category: "Web Design",
    price: 5.95,
    license: "Personal Use",
    format: "HTML5 / CSS3 / JS",
    fileSize: "28 MB",
    rating: 4.7,
    salesCount: 170,
    shortDescription:
      "Lightweight, semantic HTML5 templates for portfolios, product launches, and lead-capture landing pages.",
    highlights: [
      "8 responsive page templates",
      "Clean, well-commented code",
      "Zero external framework bloat",
    ],
  },
  {
    id: "dp-11",
    slug: "mindset-of-high-achievers-audio",
    title: "Mindset of High Achievers",
    category: "Audio Courses",
    price: 4.95,
    license: "Resell Rights",
    format: "10 MP3 Audio Modules",
    fileSize: "210 MB",
    rating: 4.8,
    salesCount: 230,
    shortDescription:
      "Listen-anywhere audio coaching on focus, resilience, decision-making, and executive habits.",
    highlights: [
      "3.5 hours of studio audio",
      "PDF transcript summary included",
      "Resell Rights included",
    ],
  },
  {
    id: "dp-12",
    slug: "ambient-focus-royalty-free-pack",
    title: "Ambient Focus Royalty-Free Pack",
    category: "Music",
    price: 5.95,
    license: "Commercial Use",
    format: "25 WAV & MP3 Tracks",
    fileSize: "460 MB",
    rating: 4.9,
    salesCount: 280,
    shortDescription:
      "Calm, minimal background instrumentals cleared for YouTube videos, online courses, podcasts, and client presentations.",
    highlights: [
      "25 seamless loopable tracks",
      "100% royalty-free commercial license",
      "48kHz / 24-bit WAV + MP3",
    ],
  },
];

export const COURSES: Course[] = [
  {
    id: "c-1",
    slug: "seo-marketing-hero",
    title: "SEO Marketing Hero",
    category: "SEO & Traffic",
    level: "Beginner",
    price: 27.0,
    originalPrice: 77.0,
    lessons: 24,
    duration: "4h 15m",
    rating: 4.9,
    studentsCount: 1420,
    instructor: "Palabra HCDI Faculty",
    certificateIncluded: true,
    shortDescription:
      "Master technical foundations, keyword intent mapping, on-page optimization, and sustainable link-building from scratch.",
    modules: [
      {
        title: "Module 1: Search Intent & Keyword Architecture",
        lessons: [
          "How modern search engines evaluate relevance",
          "Finding low-competition commercial keywords",
          "Building topical content clusters",
        ],
      },
      {
        title: "Module 2: On-Page & Technical Optimization",
        lessons: [
          "Structuring headings, metadata, and internal links",
          "Core Web Vitals & mobile indexing essentials",
          "Schema markup for rich results",
        ],
      },
    ],
  },
  {
    id: "c-2",
    slug: "facebook-page-marketing-hero",
    title: "Facebook Page Marketing Hero",
    category: "Social Media",
    level: "Beginner",
    price: 7.0,
    originalPrice: 47.0,
    lessons: 18,
    duration: "3h 10m",
    rating: 4.8,
    studentsCount: 980,
    instructor: "Palabra HCDI Faculty",
    certificateIncluded: true,
    shortDescription:
      "Turn a standard business page into an organic lead and community engine with repeatable content frameworks.",
    modules: [
      {
        title: "Module 1: Page Setup & Positioning",
        lessons: [
          "Optimizing bio, CTA buttons, and visual branding",
          "Understanding audience insights",
        ],
      },
      {
        title: "Module 2: Organic Reach & Conversion",
        lessons: [
          "High-engagement post formats",
          "Turning commenters into email subscribers",
        ],
      },
    ],
  },
  {
    id: "c-3",
    slug: "amazing-email-marketing-hero",
    title: "Amazing Email Marketing Hero",
    category: "Email & Funnels",
    level: "Beginner",
    price: 7.0,
    originalPrice: 47.0,
    lessons: 20,
    duration: "3h 40m",
    rating: 4.9,
    studentsCount: 1150,
    instructor: "Palabra HCDI Faculty",
    certificateIncluded: true,
    shortDescription:
      "Build high-deliverability email lists, write welcome sequences that convert, and automate lifecycle campaigns.",
    modules: [
      {
        title: "Module 1: List Building & Lead Magnets",
        lessons: [
          "Designing irresistible opt-in offers",
          "Deliverability, SPF/DKIM, and list hygiene",
        ],
      },
      {
        title: "Module 2: Copywriting & Automation",
        lessons: [
          "5-day welcome sequence blueprint",
          "Segmentation and behavioral triggers",
        ],
      },
    ],
  },
  {
    id: "c-4",
    slug: "instagram-marketing-hero",
    title: "Instagram Marketing Hero",
    category: "Social Media",
    level: "Beginner",
    price: 7.0,
    originalPrice: 47.0,
    lessons: 22,
    duration: "3h 55m",
    rating: 4.8,
    studentsCount: 1310,
    instructor: "Palabra HCDI Faculty",
    certificateIncluded: true,
    shortDescription:
      "Grow an engaged niche following using Reels, carousel storytelling, DM automation, and bio funnel optimization.",
    modules: [
      {
        title: "Module 1: Profile & Content Pillars",
        lessons: [
          "Crafting a high-converting bio",
          "Carousel templates that drive saves",
        ],
      },
      {
        title: "Module 2: Reels & Monetization",
        lessons: [
          "Reels pacing and retention hooks",
          "Converting profile visits into store sales",
        ],
      },
    ],
  },
  {
    id: "c-5",
    slug: "linkedin-marketing-hero",
    title: "LinkedIn Marketing Hero",
    category: "Social Media",
    level: "Beginner",
    price: 7.0,
    originalPrice: 47.0,
    lessons: 16,
    duration: "2h 50m",
    rating: 4.7,
    studentsCount: 840,
    instructor: "Palabra HCDI Faculty",
    certificateIncluded: true,
    shortDescription:
      "Position yourself as an authority, attract B2B clients, and build a consistent inbound pipeline on LinkedIn.",
    modules: [
      {
        title: "Module 1: Executive Profile Optimization",
        lessons: [
          "Headline and Featured section strategy",
          "Building a targeted B2B network",
        ],
      },
    ],
  },
  {
    id: "c-6",
    slug: "youtube-ads-marketing-hero",
    title: "YouTube Ads Marketing Hero",
    category: "SEO & Traffic",
    level: "Intermediate",
    price: 7.0,
    originalPrice: 47.0,
    lessons: 19,
    duration: "3h 30m",
    rating: 4.8,
    studentsCount: 760,
    instructor: "Palabra HCDI Faculty",
    certificateIncluded: true,
    shortDescription:
      "Script, target, and scale profitable YouTube video ad campaigns without wasting budget on cold impressions.",
    modules: [
      {
        title: "Module 1: Ad Scripting & Targeting",
        lessons: [
          "The 5-second hook formula",
          "Custom intent & placement targeting",
        ],
      },
    ],
  },
  {
    id: "c-7",
    slug: "power-of-visualization",
    title: "Power of Visualization",
    category: "Personal Growth",
    level: "Beginner",
    price: 7.0,
    originalPrice: 47.0,
    lessons: 12,
    duration: "2h 05m",
    rating: 4.9,
    studentsCount: 690,
    instructor: "Palabra HCDI Faculty",
    certificateIncluded: true,
    shortDescription:
      "Evidence-informed mental rehearsal, clarity mapping, and daily goal-alignment routines for sustained execution.",
    modules: [
      {
        title: "Module 1: Cognitive Clarity & Goal Architecture",
        lessons: [
          "Mental rehearsal for high-stakes performance",
          "Building a 15-minute daily alignment routine",
        ],
      },
    ],
  },
  {
    id: "c-8",
    slug: "facebook-groups-marketing-hero",
    title: "Facebook Groups Marketing Hero",
    category: "Social Media",
    level: "Intermediate",
    price: 70.0,
    lessons: 26,
    duration: "4h 50m",
    rating: 4.9,
    studentsCount: 540,
    instructor: "Palabra HCDI Faculty",
    certificateIncluded: true,
    shortDescription:
      "Launch, moderate, and monetize private communities that turn members into loyal repeat customers.",
    modules: [
      {
        title: "Module 1: Community Architecture",
        lessons: [
          "Onboarding questions that capture leads",
          "Weekly engagement rituals",
        ],
      },
    ],
  },
];

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: "tier-digital-store",
    name: "Digital Store Lifetime",
    price: 77,
    billing: "One-time payment · Lifetime access",
    description:
      "Full access to our entire library of 750+ digital products (~120 GB) with Resell Rights on eBooks and courses.",
    features: [
      "750+ Digital Products (eBooks, Video & Audio Courses)",
      "Resell Rights on eBooks, Video & Audio Courses",
      "36 WordPress Themes & 93 HTML Templates (Personal Use)",
      "Instant cloud downloads (~120 GB library)",
      "Future digital product additions included",
      "30-day money-back guarantee",
    ],
    ctaText: "Get Digital Store Access",
  },
  {
    id: "tier-all-access",
    name: "Digital Store + e-Learning",
    price: 97,
    billing: "One-time payment · Lifetime access",
    badge: "Best Value",
    highlighted: true,
    description:
      "Our complete all-in-one bundle combining all 750+ digital products with 250+ structured e-Learning video courses.",
    features: [
      "Everything in Digital Store Lifetime (750+ products)",
      "250+ e-Learning Courses (2,800+ structured lessons)",
      "Interactive student progress tracking",
      "Verified Certificates of Completion",
      "Access to all 6 Free Academies in one dashboard",
      "Priority support & 30-day money-back guarantee",
    ],
    ctaText: "Get All-Access Lifetime",
  },
];

export const FREE_ACADEMIES: FreeAcademy[] = [
  {
    id: "fa-1",
    title: "Faceless Social Media Profiles Academy",
    duration: "7h 20m",
    lessons: 18,
    topic: "Content & Branding",
    description:
      "Learn how to build, automate, and monetize high-growth social media channels without ever appearing on camera.",
  },
  {
    id: "fa-2",
    title: "Paid Advertising Campaigns Academy",
    duration: "8h 10m",
    lessons: 22,
    topic: "Paid Acquisition",
    description:
      "Understand campaign structure, audience testing, creative iteration, and ROAS tracking across major ad platforms.",
  },
  {
    id: "fa-3",
    title: "10x Facebook Post Engagement Academy",
    duration: "7h 05m",
    lessons: 16,
    topic: "Community Growth",
    description:
      "Proven copywriting hooks, visual formats, and posting cadences to revive organic reach and spark real conversations.",
  },
  {
    id: "fa-4",
    title: "Digital Product Launchpad Academy",
    duration: "7h 45m",
    lessons: 20,
    topic: "Digital Commerce",
    description:
      "Package, price, and launch your first eBook, template pack, or mini-course using Resell Rights assets.",
  },
  {
    id: "fa-5",
    title: "Email Funnel Foundations Academy",
    duration: "7h 15m",
    lessons: 17,
    topic: "Email Marketing",
    description:
      "Set up lead magnets, automated welcome sequences, and weekly newsletters that convert subscribers into buyers.",
  },
  {
    id: "fa-6",
    title: "Freelance & Remote Consulting Academy",
    duration: "7h 30m",
    lessons: 19,
    topic: "Career & Business",
    description:
      "Turn digital marketing skills into high-value client retainers with clear proposals and delivery systems.",
  },
];
