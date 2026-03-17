export const engineer = {
  name: "Philip Olamide",
  title: "Senior Software Engineer",
  tagline: "I build products that ship, scale, and stick.",
  headline: "Engineering the Full Stack — From Flutter to the Cloud.",
  bio: `I'm a Senior Software Engineer with 7+ years of experience turning complex problems into clean, scalable software. I've architected and shipped production applications used by thousands of users across Fintech, Logistics, ERP, and E-commerce — working across the full stack: Flutter, React, Next.js, Node.js, and everything in between.

I don't just write code. I think deeply about product, user behavior, and business impact. Every system I build is designed to perform under pressure and evolve without breaking. Whether it's a cross-platform mobile app or a distributed backend service, I bring the same obsession with quality to every layer of the stack.

Currently open to senior remote roles, high-value contracts, and technical co-founder conversations.`,
  email: "olatosin163@gmail.com",
  phone: "09097078162",
  linkedin: "https://linkedin.com/in/philip-olamide",
  github: "https://github.com/olamide95",
  location: "Abuja, Nigeria · Available Worldwide",
  availability: "Open to remote opportunities",
};

export const stats = [
  { value: "7+", label: "Years of Experience" },
  { value: "15+", label: "Products Shipped" },
  { value: "5", label: "Industries Served" },
  { value: "3", label: "Platforms Mastered" },
];

export const skills = [
  {
    category: "Mobile Development",
    icon: "📱",
    items: [
      "Flutter",
      "Dart",
      "Android (Kotlin/Java)",
      "iOS (Swift)",
      "React Native",
      "Firebase",
      "Push Notifications",
      "Play Store / App Store Deployment",
    ],
  },
  {
    category: "Frontend Development",
    icon: "🖥️",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Redux",
      "React Query",
      "Zustand",
      "Framer Motion",
    ],
  },
  {
    category: "Backend Development",
    icon: "⚙️",
    items: [
      "Node.js",
      "NestJS",
      "Express.js",
      "REST APIs",
      "GraphQL",
      "WebSockets",
      "Authentication (JWT / OAuth2)",
      "Microservices",
    ],
  },
  {
    category: "Database & DevOps",
    icon: "🗄️",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Docker",
      "CI/CD",
      "AWS / GCP",
      "Linux Server Admin",
    ],
  },
];

export const projects = [
  {
    id: "worin",
    name: "Worin",
    tagline: "The marketplace where skilled hands meet real demand.",
    category: "Marketplace · Mobile",
    description:
      "Worin is a two-sided marketplace that bridges the gap between verified artisans — plumbers, electricians, tailors, carpenters — and everyday clients who need reliable help. Built with Flutter for cross-platform performance, it features real-time job matching, in-app messaging, ratings, and location-based discovery.",
    problem:
      "Millions of skilled artisans remain undiscoverable while clients struggle to find trusted local service providers. Worin eliminates the friction on both sides.",
    features: [
      "Artisan profile verification & portfolio showcase",
      "Real-time job posting and matching engine",
      "In-app chat and negotiation",
      "Geo-location based discovery",
      "Ratings, reviews & trust system",
      "Seamless payment integration",
    ],
    stack: ["Flutter", "Dart", "Node.js", "PostgreSQL", "Firebase", "Google Maps API"],
    platforms: ["Android", "iOS"],
    color: "#7C3AED",
    stores: { playStore: "#", appStore: "#" },
    featured: true,
  },
  {
    id: "nearpays",
    name: "Nearpays",
    tagline: "Financial infrastructure for the next billion users.",
    category: "Fintech · Multi-platform",
    description:
      "Nearpays is a full-featured financial platform delivering digital payments, wallet management, and money transfers. Engineered with strict attention to security, compliance, and real-time transaction integrity — handling sensitive financial data across mobile and web surfaces with sub-second response times.",
    problem:
      "Underserved markets need reliable, fast, and inclusive financial tooling. Nearpays was architected to handle high transaction volumes without sacrificing UX or safety.",
    features: [
      "Digital wallet & balance management",
      "P2P and merchant transfers",
      "Transaction history with smart categorization",
      "Multi-factor authentication & fraud detection",
      "Real-time notifications",
      "Admin dashboard for compliance",
    ],
    stack: ["Flutter", "React", "Node.js", "NestJS", "PostgreSQL", "Redis", "WebSockets"],
    platforms: ["Android", "iOS", "Web"],
    color: "#0EA5E9",
    featured: true,
  },
  {
    id: "edumentor",
    name: "Edumentor",
    tagline: "Structured mentorship at internet scale.",
    category: "EdTech · Web Platform",
    description:
      "Edumentor is a mentor-mentee matching and session management platform that brings structure and accountability to professional mentorship. It features a fully-built admin dashboard, session scheduling, progress tracking, and communication tools.",
    problem:
      "Informal mentorship often dies from lack of structure. Edumentor gives both parties a shared space to set goals, track progress, and stay accountable.",
    features: [
      "Mentor discovery with specialty filtering",
      "Session booking and calendar sync",
      "Goal-setting & milestone tracking",
      "Admin dashboard with full oversight",
      "In-platform messaging",
      "Review and recommendation engine",
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    platforms: ["Web"],
    color: "#F59E0B",
    link: "https://edumentor.com",
    featured: true,
  },
  {
    id: "workflat",
    name: "Workflat",
    tagline: "Where professionals become products.",
    category: "Marketplace · Web",
    description:
      "Workflat is a service marketplace in the vein of Fiverr — a platform where freelancers and agencies can package their expertise into discoverable, bookable services. Built to handle complex service listings, escrow-based payments, and multi-party communication at scale.",
    problem:
      "Most freelance platforms are built for western creators. Workflat was designed with a broader global professional base in mind — lower friction, higher trust.",
    features: [
      "Service listing creation with rich media",
      "Buyer-seller proposal and negotiation flow",
      "Escrow-style payment protection",
      "Dispute resolution system",
      "Verified professional profiles",
      "Search, filtering & recommendation engine",
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "NestJS", "PostgreSQL"],
    platforms: ["Web"],
    color: "#10B981",
    link: "https://workflat.com",
    featured: true,
  },
  {
    id: "gt-agency",
    name: "GT Western Agency",
    tagline: "Borderless education and travel, simplified.",
    category: "Travel & EdTech · Web",
    description:
      "GT Western is a full-service travel and educational consultancy platform handling international flight bookings and end-to-end school application management — from institution discovery through visa documentation.",
    problem:
      "International education is fragmented and opaque. Students waste months navigating portals and paperwork. GT Western brings the entire journey under one roof.",
    features: [
      "International flight search & booking",
      "School application tracking dashboard",
      "Document upload & checklist management",
      "Consultant appointment scheduling",
      "Visa process guidance & timelines",
      "Email notification pipeline",
    ],
    stack: ["React", "Next.js", "Node.js", "PostgreSQL", "REST APIs"],
    platforms: ["Web"],
    color: "#EC4899",
    link: "https://gtwestern.com",
    featured: false,
  },
  {
    id: "bayangida-farmers",
    name: "Bayangida Farmers",
    tagline: "Connecting farms to tables, digitally.",
    category: "AgriTech · Mobile",
    description:
      "Bayangida Farmers empowers agricultural producers to list, manage, and sell their goods directly to buyers — bypassing exploitative middlemen. The mobile-first platform gives farmers a digital storefront and real-time order management.",
    problem:
      "Smallholder farmers in emerging markets have produce but no reach. This platform gives them a direct channel to buyers with full price control.",
    features: [
      "Farmer product listing with photo upload",
      "Inventory and freshness tracking",
      "Buyer discovery and direct orders",
      "Logistics coordination",
      "Order status tracking",
      "Earnings dashboard",
    ],
    stack: ["Flutter", "Dart", "Node.js", "PostgreSQL"],
    platforms: ["Android", "iOS"],
    color: "#84CC16",
    featured: false,
  },
  {
    id: "bayangida-logistics",
    name: "Bayangida Logistics",
    tagline: "Last-mile delivery, engineered.",
    category: "Logistics · Multi-platform",
    description:
      "Bayangida Logistics is the delivery backbone of the Bayangida ecosystem. It coordinates pickup, routing, and delivery between farmers, vendors, and customers — with live tracking, driver management, and automated dispatch.",
    problem:
      "Agricultural commerce breaks down at the last mile. Bayangida Logistics solves the cold chain and delivery coordination problem at scale.",
    features: [
      "Real-time driver tracking",
      "Automated dispatch and route optimization",
      "Delivery confirmation with proof-of-delivery",
      "Fleet management dashboard",
      "Customer-facing order tracking",
      "SMS and push notification updates",
    ],
    stack: ["Flutter", "React", "Node.js", "PostgreSQL", "Google Maps API", "WebSockets"],
    platforms: ["Android", "iOS", "Web"],
    color: "#F97316",
    featured: false,
  },
  {
    id: "bayangida-users",
    name: "Bayangida Users",
    tagline: "One account. The entire ecosystem.",
    category: "Platform · Mobile",
    description:
      "Bayangida Users is the consumer-facing super-app connecting users to all Bayangida services: shopping for farm produce, tracking deliveries, managing orders, and accessing support.",
    problem:
      "Multi-service ecosystems suffer from fragmentation. Bayangida Users creates a unified identity and session layer across all platform touchpoints.",
    features: [
      "Unified account & profile management",
      "Cross-platform order history",
      "Product browsing & cart",
      "Integrated delivery tracking",
      "Customer support & escalation",
      "Push notifications for all touchpoints",
    ],
    stack: ["Flutter", "Dart", "Node.js", "PostgreSQL", "Firebase"],
    platforms: ["Android", "iOS"],
    color: "#A78BFA",
    featured: false,
  },
  {
    id: "mura",
    name: "Mura",
    tagline: "Built for the US market. Engineered to international standards.",
    category: "Consumer App · Mobile",
    description:
      "Mura is a US-based consumer mobile application developed to international product standards. Designed with strict attention to accessibility, performance, and App Store / Play Store guidelines for the North American market.",
    problem:
      "Building for the US market demands a different bar: accessibility compliance, performance benchmarks, and a UX polish that converts demanding users.",
    features: [
      "Clean, accessible UI built to WCAG standards",
      "Performance-optimized for iOS and Android",
      "App Store & Play Store compliant architecture",
      "Secure data handling for US privacy regulations",
      "Smooth onboarding flows",
    ],
    stack: ["Flutter", "Dart", "Firebase", "REST APIs"],
    platforms: ["Android", "iOS"],
    color: "#38BDF8",
    featured: false,
  },
  {
    id: "edemics",
    name: "Edemics",
    tagline: "Enterprise-grade ERP for modern schools.",
    category: "ERP · Web Platform",
    description:
      "Edemics is a comprehensive School Management ERP system handling the entire operational lifecycle of academic institutions — from enrollment and scheduling through payroll, attendance, grading, and financial reporting. Deployed on local servers.",
    problem:
      "Schools in emerging markets are running critical operations on spreadsheets and paper. Edemics digitizes and centralizes everything without requiring cloud dependency.",
    features: [
      "Student enrollment and profile management",
      "Class scheduling and timetable generation",
      "Attendance tracking with parent notifications",
      "Gradebook and result publishing",
      "Staff payroll management",
      "Financial reporting and fee collection",
    ],
    stack: ["React", "Node.js", "NestJS", "PostgreSQL", "Docker"],
    platforms: ["Web"],
    color: "#6366F1",
    featured: false,
  },
];

export const experience = [
  {
    role: "Senior Software Engineer",
    company: "Freelance / Contract",
    period: "2021 — Present",
    description:
      "Designing and shipping end-to-end digital products for clients across Africa, the US, and Europe. From mobile-first Flutter applications to full-stack Next.js platforms — delivering production-grade code, technical leadership, and measurable business outcomes.",
    highlights: [
      "Shipped 10+ production applications across Fintech, AgriTech, EdTech, and Logistics",
      "Led architecture for multi-platform ecosystems with 3 interconnected apps",
      "Mentored junior engineers and established code review processes",
    ],
  },
  {
    role: "Mobile & Full-Stack Engineer",
    company: "Various Startups",
    period: "2018 — 2021",
    description:
      "Built and maintained cross-platform mobile applications for early-stage startups and funded products. Deep expertise in Flutter, Firebase, and RESTful architecture developed in high-velocity team environments.",
    highlights: [
      "Reduced app load times by 40% through Flutter rendering optimizations",
      "Built real-time features using WebSockets and Firebase for live dashboards",
      "Integrated payment gateways and financial APIs for Fintech clients",
    ],
  },
  {
    role: "Junior Software Developer",
    company: "Software Agency",
    period: "2016 — 2018",
    description:
      "Began career building web and Android applications at a software agency. Developed strong fundamentals in software architecture, client communication, and agile delivery.",
    highlights: [
      "Delivered 5+ client projects on time with zero critical bugs at launch",
      "Introduced component-based React patterns to the frontend codebase",
      "Established the team's first CI/CD pipeline, cutting deploy time by 60%",
    ],
  },
];

export const testimonials = [
  {
    name: "Marcus D.",
    role: "CTO, Fintech Startup (US)",
    text: "Philip is the kind of engineer who shows up with solutions, not just code. He architected our entire mobile infrastructure and delivered ahead of schedule. The quality was exceptional — clean code, solid tests, zero handholding required.",
    avatar: "MD",
  },
  {
    name: "Sarah O.",
    role: "Product Lead, EdTech Platform",
    text: "Working with Philip was a revelation. He understood the product goals immediately and pushed back on scope where it made sense. Our platform launched on time and has been rock-solid since. Would hire again without hesitation.",
    avatar: "SO",
  },
  {
    name: "James A.",
    role: "Founder, E-commerce Platform",
    text: "Rare engineer who can own the full stack without dropping the ball on any layer. He rebuilt our backend while maintaining uptime and wrote Flutter code that our iOS testers couldn't believe wasn't native. Outstanding.",
    avatar: "JA",
  },
];
