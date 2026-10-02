// Single source of truth for all portfolio content.
// Mirrors Raed_Nabulsi_Resume.pdf — do not add facts that aren't in the CV.

export interface Profile {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  resumeUrl: string;
  positioning: string;
  summary: string;
  heroTech: string[];
}

export const profile: Profile = {
  name: "Raed Nabulsi",
  title: "Full-Stack Developer",
  location: "Lebanon",
  email: "raedelnaboulsi@gmail.com",
  phone: "+961 70 514 137",
  linkedin: "https://linkedin.com/in/raedelnaboulsi",
  github: "https://github.com/RaedElNABOULSI",
  resumeUrl: "/Raed_Nabulsi_Resume.pdf",
  positioning:
    "I design and ship scalable APIs and backend systems — from database architecture to production performance.",
  summary:
    "Backend-focused Full-Stack Laravel Developer with 5+ years of experience designing scalable web applications, RESTful APIs, CMS platforms, and e-commerce integrations using Laravel, PHP, React, MySQL, Redis, Node.js, and Docker. Skilled in backend architecture (MVC, OOP, SOLID), database design, performance optimization, and Laravel Filament admin panels. Leverages AI-assisted development tools to boost productivity while maintaining clean, maintainable code.",
  heroTech: ["Laravel", "PHP", "MySQL", "Redis", "React", "Docker", "Node.js"],
};

export interface SkillGroup {
  label: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: "Backend",
    items: [
      "Laravel",
      "PHP",
      "Node.js",
      "Express.js",
      "NestJS",
      "Python",
      "RESTful APIs",
      "Filament",
      "Redis",
      "Spatie packages",
    ],
  },
  {
    label: "Frontend",
    items: [
      "React",
      "Next.js",
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5",
      "CSS3",
    ],
  },
  {
    label: "Databases & Cloud",
    items: [
      "MySQL",
      "MongoDB",
      "AWS",
      "Docker",
      "Render",
      "Firebase",
      "Cloudflare",
      "Railway",
      "Vercel",
      "Netlify",
      "Heroku",
    ],
  },
  {
    label: "Integrations & Tools",
    items: [
      "Shopify APIs",
      "Git",
      "Postman",
      "Sentry",
      "Jira",
      "Trello",
      "ClickUp",
      "Claude AI",
      "ChatGPT",
    ],
  },
  {
    label: "Practices",
    items: [
      "MVC",
      "OOP",
      "SOLID Principles",
      "Design Patterns",
      "Performance Optimization",
      "AI-assisted Development",
    ],
  },
];

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  points: string[];
}

export const experience: ExperienceItem[] = [
  {
    company: "Creoshift",
    role: "Backend Developer",
    period: "March 2023 – Present",
    points: [
      "Built and optimized scalable Laravel REST APIs with Redis caching and performance profiling, improving response time by 25%",
      "Designed and normalized MySQL databases with proper indexing and eager loading to eliminate N+1 queries",
      "Developed backend for a CMS platform, implementing role-based access control and modular architecture following SOLID principles",
      "Integrated third-party APIs (Shopify Storefront/Admin) and mentored junior developers through code reviews",
      "Leveraged AI coding assistants (Claude, ChatGPT) to accelerate development while maintaining quality through peer review",
    ],
  },
  {
    company: "CIS College",
    role: "Web Development Instructor",
    period: "July 2025 – June 2026",
    points: [
      "Delivered structured training in HTML, CSS, JavaScript, and SQL using project-based learning",
      "Mentored students through hands-on projects and code reviews; designed curriculum aligned with industry practices",
    ],
  },
  {
    company: "Pixel38",
    role: "Full Stack Developer",
    period: "October 2020 – March 2023",
    points: [
      "Built and maintained scalable Laravel REST APIs and backend services using MVC and OOP principles",
      "Integrated Shopify Storefront/Admin APIs for product sync, order management, and e-commerce workflows",
      "Developed responsive ReactJS frontend features and reusable components integrated with backend APIs",
      "Designed and optimized database schemas and queries for high-traffic, data-driven applications",
    ],
  },
  {
    company: "Celitech",
    role: "R&D Engineer",
    period: "April 2020 – August 2020",
    points: [
      "Designed RESTful APIs using AWS Lambda (serverless) and TypeORM for scalable, event-driven backend services",
      "Implemented unit/integration testing and OpenAPI (Swagger) documentation for reliable API integrations",
    ],
  },
];

export interface EducationItem {
  program: string;
  school: string;
  period: string;
}

export const education: EducationItem[] = [
  {
    program: "Full Stack Development Bootcamp",
    school: "Codi Tech",
    period: "April 2019 – November 2019",
  },
  {
    program: "BE in Communications & Electronics Engineering",
    school: "Beirut Arab University",
    period: "2013 – 2018",
  },
];

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  tech: string[];
  points: string[];
  featured?: boolean;
  link?: string;
  linkNote?: string;
}

export const projects: ProjectItem[] = [
  {
    id: "stox",
    name: "STOX",
    subtitle: "Multi-Tenant Inventory & POS Management SaaS",
    tech: ["Laravel 12", "Filament 5", "Livewire", "MySQL", "Docker"],
    featured: true,
    linkNote: "Private client system — link/screenshots to be added",
    points: [
      "Architected a multi-tenant SaaS with isolated per-tenant databases (stancl/tenancy) and separate SuperAdmin/Business panels",
      "Built core retail operations: POS, multi-location stock tracking, batch/expiry management, and stock transfers with audit trails",
      "Designed a ledger system with running balances, on-account sales, and tax-rate snapshotting for immutable transaction records",
      "Generated 7+ exportable PDF reports and a real-time KPI dashboard; containerized and deployed with Docker to a managed MySQL backend",
    ],
  },
  {
    id: "inner-peace",
    name: "Inner Peace",
    subtitle: "Bilingual Mental-Wellness Platform with AI-Guided Support",
    tech: [
      "React",
      "Vite",
      "Tailwind CSS v4",
      "Netlify Functions",
      "Google Gemini",
    ],
    link: "https://innerpeace-guide.netlify.app/",
    points: [
      "Built a bilingual (English/Arabic, full RTL) AI-guided check-in flow: 15+ common situations resolve instantly from pre-written responses, while free-text input routes to a rate-limited Gemini serverless function under a safety-constrained system prompt (no diagnosis, automatic escalation on urgent language)",
      "Designed 6 interactive self-help tools — breathing exercise, mood tracker, calming audio player, and two original canvas-based tools — with WCAG-conscious accessibility and full prefers-reduced-motion support",
      "Implemented a privacy-first architecture with all check-in and mood history stored client-side only (localStorage), including local pattern detection that nudges users toward professional support on recurring concerns",
      "Hardened production security (CSP, HSTS, Permissions-Policy) verified against the live deployment, and added Open Graph/JSON-LD metadata calibrated to avoid overstating the site's clinical authority",
    ],
  },
  {
    id: "form-pilot",
    name: "Form Pilot",
    subtitle:
      "AI Agent That Turns Natural-Language Descriptions into Real Google Forms",
    tech: [
      "Python",
      "FastAPI",
      "Pydantic",
      "Gemini API",
      "Google Forms API",
      "OAuth 2.0",
      "Playwright",
    ],
    linkNote: "Live demo / repo link to be added",
    points: [
      "Architected a multi-step LLM agent, not a single-prompt wrapper — separate clarification, design, edit, and quality-check stages, each with its own Pydantic schema; every model response is validated and automatically retried on schema failure before it's used",
      "Enforced hard business rules in code rather than the prompt (e.g. a max-2-clarification-round cap) after testing showed the model would otherwise ignore prompt-only constraints",
      "Built a live, editable form preview — retitle, retype, reorder, duplicate, or delete any question via chat or by hand — with undo/redo spanning both manual and AI-driven edits",
      "Shipped multilingual generation (English/Arabic/French) with automatic RTL layout and selectable tone, plus an AI quality-check panel with clarity scoring and one-click fixes",
      "Integrated real Google Forms creation via OAuth 2.0 and the Forms API v1 (not a mockup); verified the full chat/edit/undo/create flow end-to-end with automated Playwright browser tests, which caught a mobile CSS overflow bug that was fixed and re-verified",
    ],
  },
  {
    id: "everythinglb",
    name: "EverythingLB",
    subtitle:
      "Full-Stack E-commerce Backend & Admin Panel — REST API & Next.js Storefront",
    tech: [
      "Laravel 12",
      "PHP 8.3",
      "Filament v3",
      "MySQL",
      "Sanctum",
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Docker",
    ],
    link: "https://everythinglb.vercel.app/",
    points: [
      "Built solo, end-to-end: a versioned Laravel 12 REST API (/api/v1) with a Filament v3 admin back office — order workflow with valid-transition guards, manual phone-in orders, review moderation, sales reporting — paired with a separate Next.js 16 storefront over Sanctum token auth",
      "Modeled a general-store catalog (furniture, electronics, clothing) with New/Pre-Owned condition filtering surfaced consistently across the admin panel and API, plus a multi-image product gallery with hover-to-magnify and pinch-to-zoom/pan on mobile",
      "Engineered defense-in-depth on writes — the server always re-prices orders from the DB and never trusts client-supplied prices, and every image upload is re-encoded server-side to strip EXIF/GPS metadata",
      "Shipped a feature flag that fully toggles customer accounts (login, registration, password reset, order history, favorites) off to run the store guest-only, plus safe non-idempotent checkout that distinguishes confirmed failure from unknown outcome to prevent silent duplicate orders",
      "Diagnosed and fixed real production failures by tracing root causes — intermittent timeouts from Laravel's dev server (replaced with FrankenPHP), broken admin styling from a skipped build step, mixed-content errors behind the HTTPS proxy, and missing PHP extensions in the Docker image; backed by 172 backend tests (PHPUnit) and 144 frontend tests (Vitest)",
    ],
  },
];

export const contact = {
  heading: "Let's build something reliable.",
  blurb:
    "Open to backend and full-stack opportunities, remote-friendly. The fastest way to reach me is email.",
};
