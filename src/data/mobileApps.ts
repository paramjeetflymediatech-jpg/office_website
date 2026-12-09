export type MobileAppCategory =
  | "E-Commerce"
  | "Books"
  | "Astrology"
  | "Healthcare"
  | "Food & Delivery"
  | "Education"
  | "Travel & Booking"
  | "Fitness & Wellness";

export interface MobileAppFeature {
  title: string;
  description: string;
  iconName:
    | "shopping"
    | "book"
    | "shield"
    | "zap"
    | "bell"
    | "search"
    | "creditCard"
    | "mapPin"
    | "sparkles"
    | "layers"
    | "headphones"
    | "heart"
    | "calendar"
    | "video"
    | "award"
    | "barChart";
}

export interface MobileAppScreenPreview {
  title: string;
  subtitle: string;
  highlights: string[];
}

export interface MobileAppProcessStep {
  title: string;
  description: string;
}

export interface MobileAppPillar {
  title: string;
  description: string;
}

export interface MobileAppFAQ {
  question: string;
  answer: string;
}

export interface MobileAppServiceItem {
  title: string;
  paragraphs: string[];
}

export interface MobileAppItem {
  slug: string;
  name: string;
  category: MobileAppCategory;
  tagline: string;
  shortDescription: string;
  overview: string;
  seoTitle?: string;
  seoKeywords?: string[];
  h1Heading?: string;
  introParagraphs?: string[];
  aimSection?: {
    heading: string;
    paragraphs: string[];
  };
  servicesSection?: {
    heading: string;
    items: MobileAppServiceItem[];
  };
  partnerSection?: {
    heading: string;
    paragraphs: string[];
  };
  processSection?: {
    heading: string;
    steps: MobileAppProcessStep[];
  };
  upscaleSection?: {
    heading: string;
    bullets: string[];
  };
  relySection?: {
    heading: string;
    subheading?: string;
    pillars: MobileAppPillar[];
  };
  faqs?: MobileAppFAQ[];
  platforms: string[];
  techStack: string[];
  deliveryTimeline: string;
  accentGradient: string;
  badgeColor: string;
  metrics: { label: string; value: string }[];
  features: MobileAppFeature[];
  screens: MobileAppScreenPreview[];
  deliverables: string[];
}

export const MOBILE_APP_CATEGORIES: readonly MobileAppCategory[] = [
  "E-Commerce",
  "Books",
  "Astrology",
  "Healthcare",
  "Food & Delivery",
  "Education",
  "Travel & Booking",
  "Fitness & Wellness",
] as const;

export const MOBILE_APPS_CATALOG: MobileAppItem[] = [
  {
    slug: "shopsphere-ecommerce-app",
    name: "ShopSphere Commerce",
    category: "E-Commerce",
    tagline: "Multi-vendor & D2C shopping app built for high conversion",
    shortDescription:
      "Full-featured mobile storefront with instant search, smart filters, one-tap UPI/Stripe checkout, and live order tracking.",
    overview:
      "ShopSphere Commerce empowers retail brands and multi-vendor marketplaces to launch fast, native-feeling shopping experiences on iOS and Android. Designed to minimize cart abandonment, it combines personalized product discovery, lightning-fast checkout flows, and automated push notifications for flash sales and order updates.",
    platforms: ["iOS", "Android", "Admin Web Panel"],
    techStack: ["React Native", "TypeScript", "Node.js", "PostgreSQL", "Stripe & Razorpay", "Firebase"],
    deliveryTimeline: "6 – 8 Weeks",
    accentGradient: "from-amber-500 via-orange-500 to-rose-500",
    badgeColor: "bg-orange-100 text-orange-800 border-orange-200",
    metrics: [
      { label: "Checkout Speed", value: "< 15 sec" },
      { label: "Platform Support", value: "iOS & Android" },
      { label: "Payment Gateways", value: "UPI / Cards / Wallets" },
    ],
    features: [
      {
        title: "Smart Catalog & Faceted Search",
        description:
          "Instant keyword suggestions, category filters, size/color variants, and high-resolution product zoom galleries.",
        iconName: "search",
      },
      {
        title: "One-Tap Checkout & Payments",
        description:
          "Seamless integration with UPI, Apple Pay, Google Pay, Razorpay, and Stripe with saved addresses and coupon codes.",
        iconName: "creditCard",
      },
      {
        title: "Real-Time Order Tracking",
        description:
          "Live shipment milestones, courier tracking links, digital invoices, and hassle-free in-app returns.",
        iconName: "mapPin",
      },
      {
        title: "Wishlist & Cart Sync",
        description:
          "Cloud-synced shopping carts and wishlists across devices with back-in-stock and price-drop alerts.",
        iconName: "heart",
      },
      {
        title: "Targeted Push Notifications",
        description:
          "Automated abandoned-cart nudges, flash-sale announcements, and personalized promo triggers.",
        iconName: "bell",
      },
      {
        title: "Vendor & Inventory Dashboard",
        description:
          "Manage SKUs, stock thresholds, payouts, and sales analytics from an intuitive real-time admin portal.",
        iconName: "barChart",
      },
    ],
    screens: [
      {
        title: "Home & Discovery Feed",
        subtitle: "Personalized banners & trending collections",
        highlights: ["Dynamic flash-sale timer", "Category quick-pills", "AI-curated picks"],
      },
      {
        title: "Product Detail & Quick Add",
        subtitle: "Rich media & variant selector",
        highlights: ["360° image carousel", "Verified buyer reviews", "Instant size guide"],
      },
      {
        title: "Express Checkout",
        subtitle: "Frictionless 2-step order completion",
        highlights: ["Auto-applied coupons", "UPI & card vault", "Live delivery ETA"],
      },
    ],
    deliverables: [
      "Custom UI/UX Figma design system",
      "iOS & Android mobile app builds",
      "REST/GraphQL backend & admin dashboard",
      "Payment gateway & shipping API integration",
      "App Store & Google Play deployment",
      "100% source code ownership",
    ],
  },
  {
    slug: "luxefashion-boutique-app",
    name: "LuxeFashion Boutique",
    category: "E-Commerce",
    tagline: "Luxury apparel & lifestyle shopping app with loyalty rewards",
    shortDescription:
      "Editorial-grade mobile retail app featuring lookbooks, loyalty tiers, instant size recommendations, and express delivery.",
    overview:
      "Built for fashion labels, jewelry houses, and lifestyle boutiques, LuxeFashion Boutique pairs editorial visual storytelling with seamless commerce. Shoppers can browse seasonal lookbooks, earn VIP tier points on every purchase, and check out effortlessly.",
    platforms: ["iOS", "Android", "Shopify / Custom Backend"],
    techStack: ["Flutter", "Dart", "Node.js", "GraphQL", "Stripe", "AWS S3"],
    deliveryTimeline: "5 – 7 Weeks",
    accentGradient: "from-rose-500 via-pink-600 to-purple-600",
    badgeColor: "bg-pink-100 text-pink-800 border-pink-200",
    metrics: [
      { label: "UI Frame Rate", value: "60 FPS" },
      { label: "Repeat Purchase Lift", value: "+38%" },
      { label: "Loyalty Engine", value: "Built-In" },
    ],
    features: [
      {
        title: "Shoppable Lookbooks",
        description:
          "Interactive editorial collections where users tap any outfit piece to view pricing and add straight to bag.",
        iconName: "sparkles",
      },
      {
        title: "VIP Loyalty & Referral Rewards",
        description:
          "Tiered reward points, birthday perks, and shareable referral codes that drive organic customer acquisition.",
        iconName: "award",
      },
      {
        title: "Smart Size & Fit Assistant",
        description:
          "Interactive measurement guides and fit feedback to reduce sizing uncertainty and product returns.",
        iconName: "layers",
      },
      {
        title: "Secure Global Payments",
        description:
          "Multi-currency pricing, express checkout, gift wrapping notes, and split-payment support.",
        iconName: "shield",
      },
    ],
    screens: [
      {
        title: "Editorial Lookbook",
        subtitle: "Tap-to-shop seasonal collections",
        highlights: ["Full-bleed imagery", "Tag hotspots", "Instant bag drawer"],
      },
      {
        title: "Rewards Wallet",
        subtitle: "Points balance & tier milestones",
        highlights: ["Redeemable vouchers", "Referral link sharing", "Order history"],
      },
      {
        title: "Boutique Bag",
        subtitle: "Curated cart with gift options",
        highlights: ["Gift wrap toggle", "Saved promo codes", "Same-day pickup"],
      },
    ],
    deliverables: [
      "Bespoke luxury UI/UX prototypes",
      "Cross-platform iOS & Android builds",
      "Loyalty & coupon backend engine",
      "Store listing assets & launch support",
      "Complete source code handover",
    ],
  },
  {
    slug: "pageturn-ebook-audiobook-app",
    name: "PageTurn Books & Audio",
    category: "Books",
    tagline: "Digital bookstore, EPUB/PDF reader & synced audiobook platform",
    shortDescription:
      "Immersive reading and listening app with offline book downloads, customizable typography, bookmarks, and subscription tiers.",
    overview:
      "PageTurn Books & Audio delivers a distraction-free, bookstore-grade reading and listening experience for publishers, independent authors, and digital libraries. Users can discover new titles, purchase single books or monthly subscriptions, and switch smoothly between reading and audio narration.",
    platforms: ["iOS", "Android", "Tablet"],
    techStack: ["Flutter", "Kotlin / Swift Native Modules", "Node.js", "PostgreSQL", "CloudFront CDN"],
    deliveryTimeline: "7 – 9 Weeks",
    accentGradient: "from-indigo-600 via-blue-600 to-cyan-500",
    badgeColor: "bg-indigo-100 text-indigo-800 border-indigo-200",
    metrics: [
      { label: "Formats Supported", value: "EPUB, PDF, MP3" },
      { label: "Offline Reading", value: "Encrypted Cache" },
      { label: "Reader Themes", value: "Day / Sepia / Dark" },
    ],
    features: [
      {
        title: "Customizable EPUB & PDF Reader",
        description:
          "Adjustable font families, line spacing, margins, brightness controls, and Day, Sepia, and Night reading themes.",
        iconName: "book",
      },
      {
        title: "Synced Audiobook Player",
        description:
          "Variable playback speed, sleep timer, chapter scrubbing, and lock-screen media controls with background audio.",
        iconName: "headphones",
      },
      {
        title: "Offline Library & Cloud Sync",
        description:
          "Encrypted offline downloads so readers can enjoy books anywhere, with reading progress synced across devices.",
        iconName: "zap",
      },
      {
        title: "Highlights, Notes & Bookmarks",
        description:
          "Color-coded text highlights, margin notes, instant dictionary lookup, and searchable bookmark lists.",
        iconName: "layers",
      },
      {
        title: "In-App Bookstore & Subscriptions",
        description:
          "Category browsing, sample chapter previews, wishlist management, and Apple/Google in-app subscriptions.",
        iconName: "shopping",
      },
      {
        title: "DRM & Content Protection",
        description:
          "Signed streaming URLs and encrypted local storage to protect publisher intellectual property.",
        iconName: "shield",
      },
    ],
    screens: [
      {
        title: "Curated Bookstore",
        subtitle: "Genres, bestsellers & free samples",
        highlights: ["Author spotlights", "1-tap sample preview", "Editorial collections"],
      },
      {
        title: "Immersive Reader",
        subtitle: "Zero-distraction reading canvas",
        highlights: ["Font & theme controls", "Inline highlights", "Chapter progress bar"],
      },
      {
        title: "Audio Narration Player",
        subtitle: "Seamless listen-while-you-commute",
        highlights: ["0.75x – 2.5x speed", "Sleep timer", "Offline chapter queue"],
      },
    ],
    deliverables: [
      "Custom reader & audiobook UI/UX",
      "iOS, Android & tablet responsive apps",
      "Publisher CMS for uploading EPUB/PDF/audio",
      "In-app purchase & subscription setup",
      "Encrypted offline storage & full source code",
    ],
  },
  {
    slug: "eduread-library-study-hub",
    name: "EduRead Digital Library",
    category: "Books",
    tagline: "Academic textbook, exam-prep & institutional library app",
    shortDescription:
      "Structured digital book library for universities, coaching institutes, and publishers with study notes and chapter quizzes.",
    overview:
      "EduRead Digital Library is purpose-built for educational publishers, coaching academies, and universities offering digital textbooks and reference material. Students can organize subjects into shelves, annotate study guides, and test retention with built-in chapter quizzes.",
    platforms: ["iOS", "Android", "Web Reader"],
    techStack: ["React Native", "TypeScript", "Next.js", "MySQL", "AWS S3"],
    deliveryTimeline: "6 – 8 Weeks",
    accentGradient: "from-teal-500 via-emerald-500 to-green-600",
    badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
    metrics: [
      { label: "Study Tools", value: "Notes & Quizzes" },
      { label: "Access Control", value: "Cohort & Batch" },
      { label: "Search", value: "Full-Text Index" },
    ],
    features: [
      {
        title: "Subject Shelves & Batch Access",
        description:
          "Organize textbooks by semester, exam track, or institution batch with role-based access codes.",
        iconName: "book",
      },
      {
        title: "Full-Text Search Across Books",
        description:
          "Jump directly to definitions, formulas, or chapters across your entire downloaded library in milliseconds.",
        iconName: "search",
      },
      {
        title: "Flashcards & Chapter Quizzes",
        description:
          "Turn highlighted passages into revision flashcards and complete interactive self-assessment quizzes.",
        iconName: "award",
      },
      {
        title: "Reading Streaks & Analytics",
        description:
          "Track daily study minutes, chapter completion, and reading milestones for students and educators.",
        iconName: "barChart",
      },
    ],
    screens: [
      {
        title: "My Study Shelf",
        subtitle: "Courses, textbooks & recent reads",
        highlights: ["Batch unlock codes", "Completion badges", "Offline status pill"],
      },
      {
        title: "Annotated Textbook View",
        subtitle: "Split-pane notes & definitions",
        highlights: ["Multi-color markers", "Exportable study notes", "Formula zoom"],
      },
      {
        title: "Quick Revision Quiz",
        subtitle: "Chapter-end MCQs & explanations",
        highlights: ["Instant answer review", "Score history", "Weak-topic summary"],
      },
    ],
    deliverables: [
      "Student & educator mobile app UI/UX",
      "iOS & Android builds + admin CMS",
      "Batch/license key management system",
      "Analytics dashboard & full source code",
    ],
  },
  {
    slug: "astrology-app-development",
    name: "Astrologer & Kundli App",
    category: "Astrology",
    tagline: "AI-powered Kundli, horoscope predictions & live astrologer consultations",
    shortDescription:
      "Streamlined astrology web and mobile app featuring Kundli generation, personalized horoscopes, live chat, and secure video/audio consultations.",
    overview:
      "We aim to create efficiently functioning apps that provide a reliable digital platform for your services, tell the story of your brand and help you communicate efficiently with your clients, either on web apps or mobile apps.",
    seoTitle:
      "The Best Astrology App Development Company In Ludhiana | Flymedia Technology",
    seoKeywords: [
      "Best Astrology App Development Company",
      "Astrology App Development Company",
      "Astrology App Development Company in Ludhiana",
      "Astrology App Development",
      "astrology app development company in India",
    ],
    h1Heading:
      "The Best Astrology App Development Company In Ludhiana Providing You With Streamlined Services",
    introParagraphs: [
      "We aim to create efficiently functioning apps that provide a reliable digital platform for your services, tell the story of your brand and help you communicate efficiently with your clients, either on web apps or mobile apps.",
      "Apps are an efficient digital marketing tool that companies need to create a stable digital presence that is reliable for clients. They have to be user-friendly, make it easy for clients to get the services that they need and have high security standards to safeguard data. Flymedia Technology, a reliable astrology app development company in India, offers clients a stable and ever-growing digital presence for astrologers by providing app development services. These apps are designed based on the client's requirements and to promote the presence of the company in digital spaces.",
      "Our astrology App development services start with consultations; we take time to understand your vision to create an effective app for your services.",
    ],
    aimSection: {
      heading: "The aim of astrology app development services",
      paragraphs: [
        "Astrology App Development has given users the opportunity to have an improved experience with Astrology experts. Clients are able to get answers, have live interactions with the experts, and have an AI-improved experience that personalizes their requests and enables clients to have access to astrology services from anywhere in the world. The ability to have access to Astrology services at any time and any place enhances easy communication and a connection with users to provide high-quality services that promote convenience for both clients and users.",
        "The Flymedia Technology team works closely with Astrology centres to understand their niche, their targeted services, their goals, values and how they carry out their services. This information is the foundation of creating Astrology apps for different companies that are precisely personalized to the client's requirements.",
      ],
    },
    processSection: {
      heading: "How we handle our app development projects for you",
      steps: [
        {
          title: "A session of gathering requirements",
          description:
            "The astrology app development company takes time to gather information about the client's vision for their app, which is inclusive of the features they would need on the app, their requirements, the scope, target audience and budget. After gathering information, the team undergoes an evaluation to create a plan to achieve feasibility of the app.",
        },
        {
          title: "Designing and prototyping",
          description:
            "The work starts off with planning and designing the app to create a visual presentation of the vision for the app. Every detail is made to entail the branding of the client, highlight the services and make it easy for users to have access to the services.",
        },
        {
          title: "App development",
          description:
            "The team creates an app based on an agreement and planning. The team continues to cross-check with clients to ensure satisfaction, which also involves demos before proceeding to the next stage.",
        },
        {
          title: "Launching the app",
          description:
            "After rigorous testing, corrections and improvements, the developers launch the app by submitting it to the app store.",
        },
        {
          title: "Ongoing maintenance of the app",
          description:
            "The astrology app development Company is responsible for ensuring that it is updated, maintaining high security standards, and ensuring that queries are monitored.",
        },
      ],
    },
    upscaleSection: {
      heading: "It's time to upscale astrology services by going digital",
      bullets: [
        "Provides an improved registration process for clients and users",
        "Improved personalized horoscope predictions",
        "Provides improved Kundli generation and birth chart analysis",
        "Provides an opportunity for live chats with astrologers",
        "An opportunity for live consultations between users and astrologers",
      ],
    },
    relySection: {
      heading: "A company that stands out in providing reliable services",
      subheading: "Why companies can rely on us",
      pillars: [
        {
          title: "A highly cooperative app development team committed to the project",
          description:
            "Every project entrusted to us is handled by our team of experts who dedicate themselves to creating the app within a given time frame whilst prioritizing the client's requirements. From the point of consultation through maintenance, the team ensures effective communication with clients to ensure smooth operations on the app between users and clients.",
        },
        {
          title: "Access to demanding core technical skills",
          description:
            "Our design structures are not only personalized to clients' requirements, but they are also flexible for scalability; they have an organized maintenance structure with consistently high-performance security for both users and clients.",
        },
        {
          title: "Services that are centred on clients' requirements",
          description:
            "The astrology app development company consistently aims to build apps that are client-centred to promote improved communication between clients and users, to ensure easy accessibility to the services offered and promote branding of the company.",
        },
      ],
    },
    faqs: [
      {
        question: "What types of features can I include in the astrology app?",
        answer:
          "You can add AI features for high personalization for users, charts and transit intelligence features, live consultations and social charts.",
      },
      {
        question: "Does including advanced features increase initial costs?",
        answer:
          "Advanced features can cause an adjustment to the costs because they may demand more time, complexity, as well as upfront resources.",
      },
      {
        question: "How do you ensure that the app is highly secure?",
        answer:
          "We utilize strict security protocols such as strong authentication and session control, data encryption and storage safety, backend and API hardening, testing, dependencies, updates, and much more.",
      },
      {
        question: "How long does it take users to start downloading the app?",
        answer:
          "It generally takes 4 weeks for users to start accessing the app, and it may also take fewer days depending on where it has been submitted.",
      },
      {
        question:
          "Do I need to be available 24/7 to ensure effective functionality of the app?",
        answer:
          "The app is built with automated systems that make it possible to function effectively without the client's active participation.",
      },
      {
        question: "How long does it take to handle astrology app maintenance?",
        answer:
          "Maintenance is continuous; as such, it may be daily, weekly, or monthly based on the app's requirements.",
      },
      {
        question: "How will AI features improve the astrology app?",
        answer:
          "Inbuilt AI features enhance conversations between users and astrologers by creating personalized services, enabling easy communication and access to services any time and anywhere; AI features help improve services for users.",
      },
      {
        question:
          "How long will it take for the app developers to create the astrology app?",
        answer:
          "The duration for the app development depends on the level of complexity of the app, so it may take a few months or a year.",
      },
    ],
    platforms: ["iOS", "Android", "Web App"],
    techStack: [
      "React Native / Flutter",
      "Node.js",
      "AI Personalization",
      "WebRTC & Live Chat",
      "PostgreSQL",
      "Encrypted Cloud APIs",
    ],
    deliveryTimeline: "From 4 Weeks",
    accentGradient: "from-amber-500 via-purple-700 to-indigo-900",
    badgeColor: "bg-purple-100 text-purple-900 border-purple-200",
    metrics: [
      { label: "Initial App Access", value: "~4 Weeks" },
      { label: "Availability", value: "24/7 Automated" },
      { label: "Security", value: "Encrypted & Hardened" },
    ],
    features: [
      {
        title: "Personalized Horoscope Predictions",
        description:
          "AI-improved daily, weekly, and transit-based horoscope insights tailored to each user's birth details.",
        iconName: "sparkles",
      },
      {
        title: "Kundli & Birth Chart Analysis",
        description:
          "Accurate Kundli generation, planetary transit intelligence, compatibility matching, and social charts.",
        iconName: "layers",
      },
      {
        title: "Live Chat With Astrologers",
        description:
          "Real-time messaging connecting clients with verified astrology experts anytime and anywhere.",
        iconName: "bell",
      },
      {
        title: "Live Video & Audio Consultations",
        description:
          "Seamless 1-on-1 live consultation sessions with booking slots, wallet billing, and session history.",
        iconName: "video",
      },
      {
        title: "Streamlined User Registration",
        description:
          "Frictionless onboarding for clients and astrologers with strong authentication and session control.",
        iconName: "zap",
      },
      {
        title: "Enterprise Security & Maintenance",
        description:
          "Data encryption, API hardening, dependency updates, and continuous monitoring for high reliability.",
        iconName: "shield",
      },
    ],
    screens: [
      {
        title: "Daily Horoscope & AI Insights",
        subtitle: "Personalized predictions & transit alerts",
        highlights: ["Daily rashifal", "AI chat assistant", "Transit intelligence"],
      },
      {
        title: "Kundli & Birth Chart Explorer",
        subtitle: "Instant chart generation & analysis",
        highlights: ["Birth chart grid", "Dosha & dasha view", "Compatibility charts"],
      },
      {
        title: "Live Astrologer Consultation",
        subtitle: "24/7 chat & call booking",
        highlights: ["Live chat room", "HD consultation", "Wallet & session control"],
      },
    ],
    deliverables: [
      "Requirement consultation & feasibility plan",
      "Branded UI/UX design & interactive prototype",
      "iOS, Android & web app development with demos",
      "Strong security, encryption & API hardening",
      "App Store & Play Store launch submission",
      "Ongoing daily, weekly & monthly maintenance",
    ],
  },
  {
    slug: "medicare-telehealth-clinic-app",
    name: "MediCare Telehealth",
    category: "Healthcare",
    tagline: "Doctor booking, HD video consultations & digital prescriptions",
    shortDescription:
      "Patient-first healthcare app connecting clinics and hospitals with patients via instant appointments, video calls, and EHR records.",
    overview:
      "MediCare Telehealth modernizes patient care for clinics, diagnostic labs, and multi-specialty hospitals. Patients can search doctors by specialty, book in-clinic or video slots, receive digital PDF prescriptions, and access lab reports securely on their phone.",
    platforms: ["iOS", "Android", "Doctor Portal"],
    techStack: ["React Native", "WebRTC", "Node.js", "PostgreSQL", "Encrypted Cloud Storage"],
    deliveryTimeline: "8 – 10 Weeks",
    accentGradient: "from-sky-500 via-blue-600 to-indigo-700",
    badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
    metrics: [
      { label: "Consultation Mode", value: "HD Video & Clinic" },
      { label: "Reminders", value: "Automated SMS/Push" },
      { label: "Records", value: "Encrypted Vault" },
    ],
    features: [
      {
        title: "Instant Slot & Doctor Discovery",
        description:
          "Filter specialists by availability, fees, language, and clinic distance with real-time calendar booking.",
        iconName: "calendar",
      },
      {
        title: "HD Video Consultations",
        description:
          "Low-latency encrypted video & audio calls with in-call chat and document sharing.",
        iconName: "video",
      },
      {
        title: "Digital Prescriptions & Reports",
        description:
          "Downloadable e-prescriptions, lab test bookings, and chronological medical history in one place.",
        iconName: "shield",
      },
      {
        title: "Medication & Follow-Up Alerts",
        description:
          "Smart push reminders for upcoming appointments, pill schedules, and follow-up checkups.",
        iconName: "bell",
      },
    ],
    screens: [
      {
        title: "Find a Specialist",
        subtitle: "Verified doctor profiles & live slots",
        highlights: ["Specialty filters", "Video/In-person toggle", "Transparent fees"],
      },
      {
        title: "Live Video Room",
        subtitle: "Secure patient-doctor consultation",
        highlights: ["Report sharing", "Mute/camera controls", "Session summary"],
      },
      {
        title: "Health Vault",
        subtitle: "Prescriptions & diagnostic PDFs",
        highlights: ["One-tap download", "Family profiles", "Pharmacy reorder"],
      },
    ],
    deliverables: [
      "Patient mobile app (iOS & Android)",
      "Doctor & clinic scheduling web portal",
      "WebRTC video consultation integration",
      "Security hardening & source code ownership",
    ],
  },
  {
    slug: "quickbite-food-grocery-delivery",
    name: "QuickBite Delivery",
    category: "Food & Delivery",
    tagline: "On-demand food, cloud kitchen & hyperlocal grocery delivery",
    shortDescription:
      "Complete food delivery ecosystem featuring custom food service apps, B2B/B2C food distribution, ERP integration, and customized CRM.",
    overview:
      "In today's competitive world, digital transformation is the best way to achieve business success. It becomes important for the food industry to adopt leading-edge technology in its menu. This is where our food delivery app development company provides high-tech app development solutions to businesses of all sizes. We commit to delivering efficiency, quality, and assistance while meeting the ever-changing customer requirements.",
    seoTitle:
      "Food Delivery App Development Company | Unique Approach by Flymedia",
    seoKeywords: [
      "Food Delivery App Development Company",
      "Food App Developer in Ludhiana",
      "Food App Development Company in India",
      "Custom Food Delivery App",
      "Food Distribution App",
    ],
    h1Heading: "Unique approach for food delivery app development by Flymedia",
    introParagraphs: [
      "In today's competitive world, digital transformation is the best way to achieve business success. It becomes important for the food industry to adopt leading-edge technology in its menu. This is where our food delivery app development company provides high-tech app development solutions to businesses of all sizes. We commit to delivering efficiency, quality, and assistance while meeting the ever-changing customer requirements.",
    ],
    servicesSection: {
      heading: "Food delivery app development services",
      items: [
        {
          title: "Food distribution app",
          paragraphs: [
            "Whether it is a B2C or B2B business, every stage in the food distribution channel is important. As a leading food app developer in Ludhiana, our experts can assist you in developing smart applications with the purpose of building a distribution app. The app will feature advanced tools specifically designed to help scale your business.",
          ],
        },
        {
          title: "Custom food service App",
          paragraphs: [
            "In today's changing and growing marketplace, the food industry is one of those with unique restrictions, from limited time frames to safety standards. Meanwhile, our app developers, designers and analysts are well experienced in developing a custom food delivery app. Our food expertise ensures high-quality food delivery solutions, streamlining time, integration, and effective operations such as POS and IOT.",
          ],
        },
        {
          title: "E-commerce solutions",
          paragraphs: [
            "Entice your customers to order food with a single click. As a result, gain your customers' trust and deliver a seamless customer experience, such as quick delivery in a short time. Our design and development team is well experienced in designing food delivery apps, featuring personalization, smart POS and multi-channel support that encourage product innovation.",
          ],
        },
        {
          title: "ERP integration",
          paragraphs: [
            "Our well-experienced team ensures that we meet your business objectives in the food industry. As we know, the food industry is highly complicated, and for that, we built powerful ERP systems that help to streamline the simple operation and brighten the new opportunities.",
            "Our experienced developers are able to develop customised ERP systems that provide significant and real-time details on pricing, quality and more to assist your team in optimising practices and making informed decisions.",
          ],
        },
        {
          title: "Customised CRM",
          paragraphs: [
            "To grow and thrive in a competitive and leading industry, making the right connection is important for the food business. This is where a food app development company in India employs advanced tools to create customized products that improve customer relations and support strong relationships with vendors and suppliers.",
          ],
        },
      ],
    },
    partnerSection: {
      heading: "Best technology partner to drive growth in business",
      paragraphs: [
        "The developers of FlyMedia Technology see how your business maps to a growth- and ROI driven ecosystem. From competitive iOS and Android development to seamless web development, we develop products that flourish in the marketplace with strategic digital solutions.",
        "We develop products that can evolve your business brand in the technological marketplace. Our data-driven strategies and techniques sharpen the competitive edge and widen the horizons to reach high bars. We are a leading development and design company with dedicated designers, developers, and marketing experts.",
      ],
    },
    relySection: {
      heading: "Why FlyMedia for food delivery app development",
      subheading: "Why Choose FlyMedia",
      pillars: [
        {
          title: "Proven strategies",
          description:
            "Having the support of experts is important for the growth process! We also believe in the same, so our team provides competitive support through experienced and skilled experts who are close to development and digital marketing. We ensure proven strategies and techniques to meet the requirements successfully.",
        },
        {
          title: "Experienced professionals",
          description:
            "With 15 years of experience in the industry, FlyMedia has maintained its strong position with experienced professionals. We have a professional and dedicated team to deliver custom solutions, innovative strategies and flawless execution. Every professional on the account is at the top of their skills to raise the business brand.",
        },
        {
          title: "Ethical and honest",
          description:
            "At our company, we believe in building integrity, credibility and trust with our clients. We are not here to sell our services that may not be required by you. We dedicate our skills and time to achieving the expected results. Along with that, we believe in delivering transparency to build an honest and strong bond with our clients.",
        },
        {
          title: "No false commitments",
          description:
            "FlyMedia has a team of professionals, strategies and experts, not a team that commits to deliver excellence and ROI driven results. If something is not working, we will confront it rather than make a false commitment, which makes us stand out as unique.",
        },
        {
          title: "Proactive support",
          description:
            "We at FlyMedia are committed to delivering unforgettable customer experiences with effective and efficient solutions. Our skilled and experienced team is well-versed in analyzing and meeting expectations with proactive support.",
        },
      ],
    },
    faqs: [
      {
        question: "What types of food delivery apps can your team develop?",
        answer:
          "The food delivery apps that our team can develop include cloud kitchen ordering systems, grocery delivery apps and corporate catering apps.",
      },
      {
        question: "What panels and apps are included in complete platforms?",
        answer:
          "The panels and apps that are included in complete platforms include a vendor panel, an admin dashboard connected to the backend and a courier delivery app.",
      },
      {
        question: "How much time does it take to develop the delivery app?",
        answer:
          "Developing the complete and properly functional food delivery app can take approximately 3 to 6 months.",
      },
      {
        question: "How can food delivery platforms make money?",
        answer:
          "Common monetization models include delivery fees, order commission, featured listings, and direct order revenue.",
      },
    ],
    platforms: ["iOS", "Android", "Vendor, Admin & Courier Apps"],
    techStack: ["Flutter", "Google Maps SDK", "Node.js", "POS & IoT", "ERP / CRM", "Stripe / UPI"],
    deliveryTimeline: "3 – 6 Months",
    accentGradient: "from-orange-500 via-red-500 to-amber-500",
    badgeColor: "bg-red-100 text-red-800 border-red-200",
    metrics: [
      { label: "Development Timeline", value: "3 – 6 Months" },
      { label: "Platform Panels", value: "Vendor, Admin & Courier" },
      { label: "Integrations", value: "POS, IoT, ERP & CRM" },
    ],
    features: [
      {
        title: "Live GPS Rider Tracking",
        description:
          "Real-time WebSocket map updates showing kitchen prep status, rider route, and accurate arrival ETA.",
        iconName: "mapPin",
      },
      {
        title: "Smart Menu & Add-On Modifiers",
        description:
          "Support veg/non-veg tags, portion sizes, toppings, combo meals, and dietary filters cleanly.",
        iconName: "shopping",
      },
      {
        title: "Dedicated Rider Dispatch App",
        description:
          "Turn-by-turn navigation, order acceptance alerts, proof-of-delivery photo, and daily earnings tracker.",
        iconName: "zap",
      },
      {
        title: "Promo Codes & In-App Wallet",
        description:
          "First-order discounts, free-delivery thresholds, cashback credits, and instant refund to wallet.",
        iconName: "creditCard",
      },
    ],
    screens: [
      {
        title: "Storefront & Menu",
        subtitle: "Rich food cards & custom add-ons",
        highlights: ["Prep time badge", "Bestseller tags", "Instant cart bar"],
      },
      {
        title: "Live Order Map",
        subtitle: "Kitchen to doorstep in real time",
        highlights: ["Rider contact button", "Step-by-step status", "Dynamic ETA"],
      },
      {
        title: "Rider Partner View",
        subtitle: "Optimized delivery workflow",
        highlights: ["Route preview", "OTP / photo dropoff", "Payout summary"],
      },
    ],
    deliverables: [
      "Customer ordering app (iOS & Android)",
      "Merchant order tablet/web panel",
      "Delivery rider companion app",
      "Live maps & payment integration + source code",
    ],
  },
  {
    slug: "skillcraft-lms-learning-app",
    name: "SkillCraft Academy",
    category: "Education",
    tagline: "Interactive video courses, live cohorts & certification LMS",
    shortDescription:
      "Complete mobile learning management system with adaptive video streaming, live classes, quizzes, and verified certificates.",
    overview:
      "SkillCraft Academy helps ed-tech startups, training institutes, and creators deliver engaging mobile courses. Learners can watch HD lessons offline, attend live doubt-clearing sessions, submit assignments, and earn shareable completion certificates.",
    platforms: ["iOS", "Android", "Instructor Web CMS"],
    techStack: ["React Native", "HLS Video Streaming", "Node.js", "PostgreSQL", "Stripe / Razorpay"],
    deliveryTimeline: "6 – 8 Weeks",
    accentGradient: "from-violet-600 via-purple-600 to-fuchsia-600",
    badgeColor: "bg-purple-100 text-purple-800 border-purple-200",
    metrics: [
      { label: "Video Delivery", value: "Adaptive HLS" },
      { label: "Offline Mode", value: "In-App Cache" },
      { label: "Certifications", value: "Auto-Generated" },
    ],
    features: [
      {
        title: "Adaptive Video Player & Offline Sync",
        description:
          "Smooth playback across 3G/4G/Wi-Fi with speed controls, captions, and encrypted offline downloads.",
        iconName: "video",
      },
      {
        title: "Live Batches & Doubt Q&A",
        description:
          "Scheduled live classes, calendar reminders, and per-lesson comment threads for instructor replies.",
        iconName: "calendar",
      },
      {
        title: "Assessments & Certificates",
        description:
          "Timed MCQ tests, instant scorecards, and branded PDF certificates unlocked upon completion.",
        iconName: "award",
      },
      {
        title: "Progress & Streak Tracking",
        description:
          "Visual course completion rings and weekly learning goals to keep students motivated.",
        iconName: "barChart",
      },
    ],
    screens: [
      {
        title: "Course Catalog",
        subtitle: "Tracks, ratings & syllabus previews",
        highlights: ["Free preview lessons", "Mentor bio", "Bundle pricing"],
      },
      {
        title: "Lesson Player",
        subtitle: "Video, resources & Q&A tabs",
        highlights: ["Download for offline", "Timestamped notes", "Next-lesson autoplay"],
      },
      {
        title: "Achievement Hub",
        subtitle: "Badges & verified certificates",
        highlights: ["LinkedIn share link", "Quiz leaderboard", "Streak counter"],
      },
    ],
    deliverables: [
      "Learner iOS & Android mobile apps",
      "Instructor course & student CMS",
      "Video transcoding & DRM setup",
      "Payment & certificate automation + source code",
    ],
  },
  {
    slug: "tripnest-hotel-tour-booking",
    name: "TripNest Travel & Stays",
    category: "Travel & Booking",
    tagline: "Hotels, curated tours & smart itinerary planner in one app",
    shortDescription:
      "Modern travel booking app with map-based stay discovery, dynamic pricing calendars, digital vouchers, and trip timelines.",
    overview:
      "TripNest Travel & Stays enables travel agencies, boutique hotel chains, and tour operators to turn travelers into repeat direct bookers. Users explore destinations on interactive maps, compare dates, book stays or experiences in seconds, and store boarding passes offline.",
    platforms: ["iOS", "Android", "Partner Extranet"],
    techStack: ["Flutter", "Mapbox / Google Maps", "Node.js", "PostgreSQL", "Stripe"],
    deliveryTimeline: "6 – 8 Weeks",
    accentGradient: "from-cyan-500 via-teal-500 to-blue-600",
    badgeColor: "bg-cyan-100 text-cyan-800 border-cyan-200",
    metrics: [
      { label: "Booking Flow", value: "3-Tap Instant" },
      { label: "Map Search", value: "Clustered Pins" },
      { label: "Vouchers", value: "Offline QR Pass" },
    ],
    features: [
      {
        title: "Interactive Map & Price Calendar",
        description:
          "Browse stays and tours by neighborhood pins, nightly rate sliders, and flexible date matrices.",
        iconName: "mapPin",
      },
      {
        title: "Day-by-Day Trip Itinerary",
        description:
          "Automatic timeline assembling check-ins, tour pickups, and restaurant reservations in one view.",
        iconName: "calendar",
      },
      {
        title: "Offline QR Passes & Vouchers",
        description:
          "Instant digital booking confirmations accessible even without international roaming data.",
        iconName: "zap",
      },
      {
        title: "Multi-Currency Payments",
        description:
          "Accept international cards, wallets, and partial deposits with automated invoice emails.",
        iconName: "creditCard",
      },
    ],
    screens: [
      {
        title: "Explore Destinations",
        subtitle: "Map view + swipeable stay cards",
        highlights: ["Live availability", "Amenity filters", "Saved wishlists"],
      },
      {
        title: "Booking Summary",
        subtitle: "Transparent taxes & cancellation rules",
        highlights: ["Instant confirmation", "Promo apply", "Split/full pay"],
      },
      {
        title: "My Trips Timeline",
        subtitle: "Offline QR passes & directions",
        highlights: ["Check-in countdown", "1-tap map route", "Host chat"],
      },
    ],
    deliverables: [
      "Traveler iOS & Android apps",
      "Property & tour operator admin portal",
      "Map & payment gateway integrations",
      "Full source code & store launch",
    ],
  },
  {
    slug: "pulsefit-workout-nutrition-app",
    name: "PulseFit Coach",
    category: "Fitness & Wellness",
    tagline: "Guided workouts, macro tracking & habit streaks app",
    shortDescription:
      "Personalized fitness and nutrition companion with HD exercise demos, daily macro logs, coach check-ins, and wearable sync.",
    overview:
      "PulseFit Coach empowers gyms, personal trainers, and wellness brands to scale digital coaching. Members receive customized weekly workout splits, follow timer-guided sets, log meals effortlessly, and track body metrics over time.",
    platforms: ["iOS", "Android", "Apple Health / Health Connect"],
    techStack: ["React Native", "TypeScript", "Node.js", "PostgreSQL", "HealthKit"],
    deliveryTimeline: "5 – 7 Weeks",
    accentGradient: "from-lime-500 via-emerald-500 to-teal-600",
    badgeColor: "bg-lime-100 text-lime-800 border-lime-200",
    metrics: [
      { label: "Wearable Sync", value: "HealthKit & Fit" },
      { label: "Workout Timer", value: "Built-In Rest" },
      { label: "Retention", value: "Streak Gamified" },
    ],
    features: [
      {
        title: "Guided Workout & Rest Timers",
        description:
          "HD exercise form clips, set/rep logging, personal-best badges, and automatic rest countdowns.",
        iconName: "zap",
      },
      {
        title: "Calorie & Macro Diary",
        description:
          "Fast meal logging with daily protein/carb/fat rings, water intake tracker, and custom meal plans.",
        iconName: "heart",
      },
      {
        title: "Progress Charts & Photos",
        description:
          "Visual weight, strength, and step-count graphs synced automatically with phone & watch sensors.",
        iconName: "barChart",
      },
      {
        title: "Coach Chat & Subscriptions",
        description:
          "Direct trainer feedback, weekly check-in forms, and recurring membership billing.",
        iconName: "bell",
      },
    ],
    screens: [
      {
        title: "Today's Plan",
        subtitle: "Workouts, steps & macro rings",
        highlights: ["Daily streak flame", "Quick meal log", "Coach note"],
      },
      {
        title: "Active Workout Mode",
        subtitle: "Form video + live set logger",
        highlights: ["Auto rest timer", "Previous weight hint", "PR celebration"],
      },
      {
        title: "Progress Analytics",
        subtitle: "Strength & body-goal trends",
        highlights: ["Weekly summary", "Wearable sync", "Milestone badges"],
      },
    ],
    deliverables: [
      "Member iOS & Android fitness apps",
      "Trainer plan-builder web dashboard",
      "Apple Health & Google Health Connect sync",
      "Subscription billing & full source code",
    ],
  },
];

export function getMobileAppBySlug(slug: string): MobileAppItem | undefined {
  return MOBILE_APPS_CATALOG.find((app) => app.slug === slug);
}
