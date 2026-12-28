export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  client?: string;
  location: string;
  period: string;
  isCurrent: boolean;
  summary: string;
  highlights: string[];
  techStack: string[];
}

export type ProjectCategory = "mobile" | "web-game";

export interface AppProject {
  id: string;
  category: ProjectCategory;
  name: string;
  company: string;
  platform: string;
  status: "Production" | "Shipped" | "Playable";
  period: string;
  overview: string;
  architectureNotes: string[];
  stack: string[];
  /** Optional Play Store, web app, or playable web game URL */
  liveUrl?: string;
  /** Optional GitHub repository URL */
  repoUrl?: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
}

/**
 * Single source of truth for personal profile, CV data, apps, and web games.
 */
export const PROFILE = {
  fullName: "Muhamad Rizky Syahferi Aswan",
  shortName: "Rizky Aswan",
  role: "Senior Android Developer",
  location: "Jakarta, Indonesia",
  yearsExperience: 8,
  availability: "Open for senior roles & mobile consulting",
  headline: "Building dependable native Android and Flutter apps.",
  summary:
    "Senior Android Developer with 8 years of experience designing, building, and maintaining scalable native Android applications in Kotlin and cross-platform products in Flutter. Experienced with Clean Architecture, MVVM, Coroutines, Room, and end-to-end Google Play Store releases.",
  contacts: {
    email: "syahferiaswan@gmail.com",
    phoneDisplay: "0812-8505-2844",
    whatsappHref: "https://wa.me/6281285052844",
    githubHandle: "github.com/syahferiaswan25",
    githubHref: "https://github.com/syahferiaswan25",
    linkedinHandle: "linkedin.com/in/m-rizky-syahferi-aswan-85aa21110",
    linkedinHref:
      "https://www.linkedin.com/in/m-rizky-syahferi-aswan-85aa21110/",
  },
} as const;

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "ntt-axa",
    company: "PT NTT Indonesia Technology",
    role: "Senior Android Developer",
    client: "Client: AXA",
    location: "Jakarta, Indonesia",
    period: "Nov 2024 - Present",
    isCurrent: true,
    summary:
      "Designing and shipping enterprise Android features from scratch for AXA user groups (LP, SL, and HOS), while managing codebase quality and production releases end to end.",
    highlights: [
      "Design and implement new Android application features from scratch for enterprise users (LP, SL, and HOS).",
      "Collaborate with cross-functional teams to define, refine, and deliver new product features.",
      "Maintain and optimize the existing codebase by resolving bugs and enhancing application performance.",
      "Manage the end-to-end deployment process through to production release and monitor stability post-release.",
    ],
    techStack: [
      "Kotlin",
      "Clean Architecture",
      "MVVM",
      "Coroutines",
      "Koin",
      "Retrofit",
      "Room",
      "Firebase",
    ],
  },
  {
    id: "moladin",
    company: "PT Moladin Digital Indonesia",
    role: "Android Developer",
    location: "Jakarta, Indonesia",
    period: "Jan 2022 - Aug 2024",
    isCurrent: false,
    summary:
      "Designed and built the Moladin Internal Android application in Kotlin with modular Clean Architecture and managed Play Store release pipelines.",
    highlights: [
      "Designed and built the Moladin Internal Android application using Kotlin to support internal business operations.",
      "Developed modular features applying Clean Architecture and native Android (Kotlin) best practices.",
      "Collaborated with cross-functional teams to define, design, and ship new features.",
      "Managed application build releases and deployment pipelines to Google Play Store.",
    ],
    techStack: [
      "Kotlin",
      "Clean Architecture",
      "MVVM",
      "Dagger Hilt",
      "Retrofit",
      "Room",
      "Firebase",
    ],
  },
  {
    id: "jojonomic",
    company: "PT Jojonomic Indonesia",
    role: "Android Developer",
    location: "Jakarta, Indonesia",
    period: "Aug 2019 - Jan 2022",
    isCurrent: false,
    summary:
      "Built and maintained the Officeless and Jojo Times mobile applications across both native Kotlin and cross-platform Flutter codebases.",
    highlights: [
      "Designed and built the Officeless and Jojo Times mobile applications using native Kotlin and Flutter.",
      "Developed features using Clean Architecture across both native Android and hybrid Flutter codebases.",
      "Integrated third-party services and RESTful APIs to extend mobile application functionality.",
      "Identified and resolved bugs and performance issues to improve application reliability and responsiveness.",
    ],
    techStack: [
      "Kotlin",
      "Flutter",
      "Clean Architecture",
      "RESTful APIs",
      "Android Studio",
    ],
  },
];

/**
 * Add new mobile apps or playable web games here.
 * Example Web Game entry (uncomment and fill in when ready):
 *
 * {
 *   id: "my-web-game",
 *   category: "web-game",
 *   name: "Game Title",
 *   company: "Personal Project",
 *   platform: "Web Game (HTML5 / Canvas)",
 *   status: "Playable",
 *   period: "2026",
 *   overview: "Short description of gameplay and mechanics.",
 *   architectureNotes: [
 *     "Custom game loop with responsive controls for desktop & mobile.",
 *   ],
 *   stack: ["TypeScript", "HTML5 Canvas", "Next.js"],
 *   liveUrl: "https://your-game-url.vercel.app",
 *   repoUrl: "https://github.com/syahferiaswan25/your-game-repo",
 * },
 */
export const APP_PROJECTS: AppProject[] = [
  {
    id: "axa-enterprise",
    category: "mobile",
    name: "AXA Enterprise Android Apps",
    company: "PT NTT Indonesia Technology",
    platform: "Native Android (Kotlin)",
    status: "Production",
    period: "2024 - Present",
    overview:
      "Enterprise mobile suite built for AXA user groups (LP, SL, and HOS), combining newly designed feature modules with ongoing runtime optimization.",
    architectureNotes: [
      "Clean Architecture + MVVM with Kotlin Coroutines for responsive async state handling.",
      "Koin dependency injection, Retrofit networking, and Room local persistence.",
      "End-to-end production release management and Firebase stability monitoring.",
    ],
    stack: ["Kotlin", "MVVM", "Coroutines", "Koin", "Room", "Firebase"],
  },
  {
    id: "moladin-internal",
    category: "mobile",
    name: "Moladin Internal App",
    company: "PT Moladin Digital Indonesia",
    platform: "Native Android (Kotlin)",
    status: "Shipped",
    period: "2022 - 2024",
    overview:
      "Internal operations Android application supporting daily business workflows with modular Kotlin features and managed Google Play Store deployments.",
    architectureNotes: [
      "Modular feature organization following Clean Architecture and Kotlin best practices.",
      "Dagger Hilt dependency graph paired with Retrofit APIs and Room storage.",
      "Managed build releases and Google Play Store deployment pipelines.",
    ],
    stack: ["Kotlin", "MVVM", "Dagger Hilt", "Retrofit", "Room", "Firebase"],
  },
  {
    id: "officeless",
    category: "mobile",
    name: "Officeless Mobile",
    company: "PT Jojonomic Indonesia",
    platform: "Kotlin & Flutter",
    status: "Shipped",
    period: "2019 - 2022",
    overview:
      "Mobile workspace application built across native Android and cross-platform Flutter codebases with RESTful API and third-party service integrations.",
    architectureNotes: [
      "Consistent Clean Architecture across both native Kotlin and hybrid Flutter modules.",
      "RESTful API and third-party service integrations for extended workflows.",
      "Targeted debugging and performance tuning for smoother responsiveness.",
    ],
    stack: ["Kotlin", "Flutter", "Clean Architecture", "RESTful APIs"],
  },
  {
    id: "jojo-times",
    category: "mobile",
    name: "Jojo Times",
    company: "PT Jojonomic Indonesia",
    platform: "Kotlin & Flutter",
    status: "Shipped",
    period: "2019 - 2022",
    overview:
      "Workforce time and attendance mobile product built in collaboration with cross-functional product teams for dependable everyday use.",
    architectureNotes: [
      "Clean modular architecture enabling maintainable feature iterations.",
      "Reliable RESTful API synchronization and third-party integrations.",
      "Ongoing bug fixes and reliability improvements across releases.",
    ],
    stack: ["Kotlin", "Flutter", "Clean Architecture", "RESTful APIs"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    category: "Languages & Frameworks",
    items: ["Kotlin", "Dart", "Native Android Development", "Flutter"],
  },
  {
    id: "architecture",
    category: "Architecture & Concurrency",
    items: ["Clean Architecture", "MVVM", "BLoC", "Kotlin Coroutines"],
  },
  {
    id: "di",
    category: "Dependency Injection",
    items: ["Koin", "Dagger Hilt"],
  },
  {
    id: "networking",
    category: "Networking & Storage",
    items: ["Retrofit", "Dio", "RESTful APIs", "Room", "Hive"],
  },
  {
    id: "tools",
    category: "Tools & Platforms",
    items: ["Android Studio", "Firebase", "Google Play Store Deployment"],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "dart-2024",
    title: "Memulai Pemrograman Dart",
    issuer: "Dicoding Indonesia",
    date: "Aug 2024",
  },
  {
    id: "solid-2023",
    title: "Belajar Prinsip Pemrograman SOLID",
    issuer: "Dicoding Indonesia",
    date: "Jul 2023",
  },
  {
    id: "android-expert-2022",
    title: "Menjadi Android Developer Expert",
    issuer: "Dicoding Indonesia",
    date: "May 2022",
  },
  {
    id: "kotlin-expert-2021",
    title: "Kotlin Android Developer Expert",
    issuer: "Dicoding Indonesia",
    date: "Oct 2021",
  },
];

export const EDUCATION = {
  institution: "Al-Azhar University of Indonesia",
  degree: "Bachelor's Degree in Information Technology",
  location: "Jakarta, Indonesia",
  period: "2013 - 2017",
  gpa: "3.33 / 4.00",
} as const;
