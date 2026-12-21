/*
  All site content in one place. Experience and summary match the LinkedIn
  profile; projects are real shipped work. Blog posts live in content/blog.
*/

export const site = {
  name: "Labib Kamran",
  role: "DevOps, Full-Stack & Applied AI Engineer",
  tagline: "I build AI systems with the people who use them, and deploy them where the data lives",
  description:
    "DevOps, full-stack and applied AI engineer in Islamabad with 3+ years of experience. I build NAB Eye end to end at NCAI, deploy AI systems inside client environments, write backend services in Go and run Kubernetes on Google Cloud.",
  location: "Islamabad, Pakistan",
  email: "labibkamran18@gmail.com",
  photo: "/labib-kamran.webp",
  githubUser: "labibkamran",
  github: "https://github.com/labibkamran",
  linkedin: "https://www.linkedin.com/in/labibkamran/",
  x: "https://x.com/LabibKamra6962",
  resume:
    "https://drive.google.com/file/d/1LBlW9l1IBYp5OX2NeQW_wJewTVV7Wa2-/view",
  // Canonical host. NEXT_PUBLIC_SITE_URL overrides it (e.g. for a staging deploy).
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://labibkamran.com").replace(/\/$/, ""),
};

/** RSS <link rel="alternate">, repeated wherever a page sets its own alternates. */
export const rssFeed = {
  "application/rss+xml": [{ url: "/rss.xml", title: "Labib Kamran's blog" }],
};

export type CaseStudy = {
  id: "nab-eye" | "insight-ai" | "code-mode" | "cashpilot" | "tadabbur" | "mcpwarden" | "arenaos" | "tutoring";
  kicker: string;
  title: string;
  short: string;
  summary: string;
  stack: string[];
  overview: string;
  built: string[];
  outcomes: string[];
  link?: { href: string; label: string };
  /** Path of a blog post about this project, shown in the detail dialog. */
  post?: string;
  status?: { label: string; tone: "live" | "building" };
};

export const caseStudies: CaseStudy[] = [
  {
    id: "nab-eye",
    kicker: "Sovereign AI · GovTech",
    title: "NAB Eye: AI investigation system",
    short: "The AI investigation system Pakistan's National Accountability Bureau uses. It runs on local GPUs inside the bureau's network, so case files never go to an outside AI service.",
    summary:
      "An AI system that Pakistan's National Accountability Bureau now uses to work through investigation cases. It runs entirely inside the bureau's own network.",
    stack: ["LLMs on local GPUs", "Async AI services", "Role-based access", "Release pipeline"],
    overview:
      "NAB Eye was built at the National Center of Artificial Intelligence (NCAI) and formally inaugurated by the Chairman of NAB in 2026. One rule shaped the architecture: case data never goes to an outside AI service. Investigation officers and directors general use the same system and see different things, by region and rank.",
    built: [
      "Requirements gathered directly with NAB investigation officers: our team sat with them to learn how a case moves through the bureau, then kept reworking the system until it fit how they actually work.",
      "The engineering backbone of the platform: the codebase, the release process, and bringing each team member's work together into one system that runs end to end.",
      "The backend and LLM layer. The platform hands the AI service a document, gets a job ID back and polls until the result is ready, so a slow model never freezes an officer's screen.",
      "Access that follows the bureau's own hierarchy, with every action recorded.",
    ],
    outcomes: [
      "The whole system, AI models included, runs on local GPUs inside NAB's private network. Case data never touches the public internet.",
      "New AI capabilities plug in as separate services, so adding one doesn't mean rebuilding the platform.",
    ],
    link: {
      href: "https://www.dawn.com/news/2010341",
      label: "Read the Dawn coverage",
    },
    post: "/blog/nab-eye-ai-investigation-system",
    status: { label: "In production", tone: "live" },
  },
  {
    id: "insight-ai",
    kicker: "Multi-agent AI · GovTech",
    title: "INSIGHT-AI: early warning for government",
    short: "AI agents that watch political, regulatory, port and project risk across Pakistan at the same time, and merge it into one live risk map and a brief for decision-makers.",
    summary:
      "An AI early-warning system for government. One plain-English question sends a team of agents out in parallel, and their findings come back on one LOW to CRITICAL risk scale.",
    stack: ["Multi-agent AI", "FastAPI", "Server-Sent Events", "Azure AI agents", "React", "SQL Server"],
    overview:
      "Governments usually learn about crises from the news, after the damage is done. Political risk, tariffs, ports and national projects are tracked by different teams that rarely meet. INSIGHT-AI watches all four at once and speaks one language about risk, so a protest, a tariff change and a late shipment can be compared on one screen.",
    built: [
      "A master agent that reads the question and calls only the specialists it needs: political, regulatory, logistics or schedule.",
      "Agents that run in parallel and stream their progress to the dashboard live, and fail one at a time instead of taking the whole report down.",
      "One risk language for every finding: a LOW to CRITICAL level, a 1 to 5 score and a source, whether it came from the news, tax law, a port or a project plan.",
      "Schedule risk worked out with a plain formula instead of AI, so the same schedule always gives the same answer.",
    ],
    outcomes: [
      "One question returns a single risk map and an executive brief with findings and recommended actions, exportable as a PDF.",
      "A new kind of risk is a new agent, not a rebuild, so the design can grow to cover any ministry.",
    ],
    post: "/blog/insight-ai-early-warning-system",
    status: { label: "Prototype", tone: "building" },
  },
  {
    id: "code-mode",
    kicker: "AI infrastructure · MCP",
    title: "Code Mode MCP server: 83% fewer tokens",
    short: "A remote MCP server for a 121-operation admin API. Code Mode replaced 121 tool definitions with 2 and cut each request from 7,775 tokens to 1,322.",
    summary:
      "A remote MCP server that connects Claude to a 121-operation admin API. Code Mode cut the tool definitions from 7,775 tokens to 1,322.",
    stack: ["MCP", "Code Mode", "QuickJS + WebAssembly", "Google Cloud Run", "OAuth 2.1"],
    overview:
      "Giving every API operation its own MCP tool would have cost 7,775 tokens on every request, before Claude read the user's message. With Code Mode, Claude gets two tools, search and execute, and writes a few lines of JavaScript against the API instead.",
    built: [
      "A remote MCP server on Cloudflare's open-source Code Mode library, where each user signs in with their own account (OAuth 2.1 with PKCE).",
      "A sandbox in QuickJS and WebAssembly on Google Cloud Run, with no network access and no secrets inside. Cloudflare's reference sandbox runs on Workers.",
      "Role filtering in the OpenAPI spec itself: an SEO user sees 62 operations and an admin sees 121.",
    ],
    outcomes: [
      "Tool definitions dropped from 7,775 to 1,322 tokens, measured with the o200k tokenizer on the real role-filtered specs.",
      "The cost stays at 1,322 tokens for every role, so adding operations no longer grows every prompt.",
    ],
  },
  {
    id: "cashpilot",
    kicker: "Mobile · Fintech",
    title: "CashPilot: expense and bill-splitting app",
    short: "Personal expenses, group bill-splitting and ledger export for Android. I built it and shipped it to Google Play end to end.",
    summary:
      "An Android app for tracking personal spending and splitting shared bills, built and shipped to Google Play end to end.",
    stack: ["Android", "Shared real-time ledger", "Google Play release"],
    overview:
      "CashPilot covers two jobs: tracking your own expenses and income, and keeping a shared ledger with roommates or travel companions so everyone sees the same balance. I built it and took it through the Google Play release process myself.",
    built: [
      "Personal expense, income and daily budget tracking.",
      "Group ledgers for splitting household bills and trip costs, kept in sync for everyone in the group.",
      "Ledger export, plus the store listing and the production release on Google Play.",
    ],
    outcomes: [
      "Live on Google Play.",
      "Shipped end to end by one engineer, from the first screen to the production release.",
    ],
    link: {
      href: "https://play.google.com/store/apps/details?id=com.codexon.cashpilot",
      label: "View on Google Play",
    },
    status: { label: "Live on Google Play", tone: "live" },
  },
  {
    id: "arenaos",
    kicker: "Backend · Real-time",
    title: "ArenaOS: league and live streaming platform",
    short: "A self-hosted platform for sports leagues: fixtures, event-sourced scoring, a store that never oversells, live streaming, and QR access for fans with no account.",
    summary:
      "A self-hosted, multi-tenant platform that runs a sports league's matchday from one API, started with one Docker Compose command.",
    stack: ["Node.js + TypeScript", "PostgreSQL", "Redis streams", "MediaMTX", "Flutter", "Docker Compose", "k6 + Selenium Grid"],
    overview:
      "ArenaOS covers the whole matchday: scheduling a league, scoring a game, managing club rosters, selling the jersey, streaming the match, and letting a fan join by scanning a QR code without creating an account. No sport is built into the code. Football, basketball, cricket and esports are rows in the database, and a new sport is one JSON document.",
    built: [
      "Fixture generators written from scratch: round-robin with byes and withdrawals, Swiss pairing with backtracking, and single and double elimination brackets.",
      "Event-sourced scoring with HMAC-signed events. A disallowed goal is undone by a compensating event, never by editing a row, and standings are rebuilt from the log on every read.",
      "Correctness from the database: a conditional UPDATE and CHECK constraints stop overselling, and stored first responses make every client retry safe.",
      "Live streaming through MediaMTX (RTMP, WebRTC and HLS), 4-way co-streaming with host handoff, and a Flutter app that keeps working offline.",
    ],
    outcomes: [
      "20 concurrent buyers for the last unit: exactly 1 order, 19 rejected, stock never below zero.",
      "500 viewers and 50 chat posters under k6: 0% errors and a p95 of 89 ms on a laptop.",
      "133 unit and integration tests on real PostgreSQL, plus Selenium Grid and Appium runs on a physical Android phone.",
    ],
    link: {
      href: "https://github.com/labibkamran/ArenaOS",
      label: "View the code on GitHub",
    },
  },
  {
    id: "tadabbur",
    kicker: "Mobile · Open source",
    title: "Tadabbur: Qur'an chat and reading app",
    short: "Ask in plain language and get pointed to the verses themselves. Works offline.",
    summary:
      "An Android app where you ask a question in plain language and get pointed to the verses themselves. Everything except Ask works offline.",
    stack: ["Expo + React Native", "TypeScript", "Next.js BFF", "Supabase"],
    overview:
      "Tadabbur is built around one idea: the app hands you the text or points to it, and never claims to interpret it. Only the Ask screen talks to a model, and it always says that its answer is a reflection, not a ruling. The whole Qur'an ships inside the app.",
    built: [
      "The Expo and React Native app: daily verse, guided reflection sessions, Ask, and a searchable verse-by-verse reader.",
      "A Next.js backend-for-frontend that is the only thing talking to Supabase (Postgres, Auth and row-level security). The app signs in with Google, then sends its token to the API.",
      "Offline-first storage, so every surface except Ask works with no network.",
    ],
    outcomes: [
      "The launch post on LinkedIn reached 24,058 impressions.",
      "Open source, with a web companion and an installable Android build.",
    ],
    link: {
      href: "https://github.com/labibkamran/Tadabbur",
      label: "View the code on GitHub",
    },
  },
  {
    id: "mcpwarden",
    kicker: "DevSecOps · Go",
    title: "mcpwarden: security scanner for MCP servers",
    short: "An offline security scanner for MCP servers, written in Go. It will check auth conformance and flag risky STDIO configs. The foundation is merged; scanning is next.",
    summary:
      "An offline security scanner for MCP servers, written in Go. I'm building it in public.",
    stack: ["Go", "SARIF", "CI gating"],
    overview:
      "MCP servers now sit between AI agents and real systems, and most teams have no way to check them before they ship. mcpwarden will check a server's auth against the MCP spec and flag risky STDIO configurations, with text, JSON and SARIF output so it can fail a CI build.",
    built: [
      "The project foundation and CLI structure in Go.",
      "Planned checks: auth conformance and dangerous STDIO configs, run fully offline.",
    ],
    outcomes: [
      "Early stage. The scanning engine is the next milestone.",
    ],
    link: {
      href: "https://github.com/labibkamran/mcpwarden",
      label: "Follow it on GitHub",
    },
    status: { label: "Building in public", tone: "building" },
  },
  {
    id: "tutoring",
    kicker: "AI · EdTech",
    title: "Intelligent Tutoring Platform",
    short: "Turns recorded tutoring sessions into topics, quizzes, progress reports and summaries.",
    summary:
      "An AI pipeline that turns recorded tutoring sessions into topics, quizzes, progress reports and summaries.",
    stack: ["LangChain", "Groq LLM", "AI pipeline"],
    overview:
      "Tutors had hours of session recordings and no structured material to show for them. This platform takes each session transcript and produces what the tutor and the student need next.",
    built: [
      "An AI pipeline for topic extraction, progress evaluation, quiz generation and session summaries.",
      "A tutor dashboard with session management, transcript uploads, student tracking and PDF export.",
      "A student dashboard with quizzes, progress analytics and Calendly booking.",
    ],
    outcomes: [
      "One flow from session upload to the student's next quiz.",
      "Tutors export polished PDF reports instead of writing them by hand.",
    ],
  },
];

export type ClientSite = {
  name: string;
  domain: string;
  href: string;
  region: string;
  kind: string;
  what: string;
  image: string;
};

export const clientSites: ClientSite[] = [
  {
    name: "New Galaxy Furniture",
    domain: "newgalaxyfurnitures.com",
    href: "https://newgalaxyfurnitures.com",
    region: "Pakistan",
    kind: "Store + Meta ads",
    what: "Online furniture store, plus the Meta ads that send buyers to it. Sales went up once the ads were running.",
    image: "/clients/newgalaxy.webp",
  },
  {
    name: "Soho Interior",
    domain: "sohointerior.pk",
    href: "https://sohointerior.pk",
    region: "Islamabad",
    kind: "Store + Meta ads",
    what: "Furniture store and interior design site, promoted with Meta ads that brought a solid rise in sales.",
    image: "/clients/sohointerior.webp",
  },
  {
    name: "PlutoSec",
    domain: "plutosec.ca · plutosec.us",
    href: "https://plutosec.ca",
    region: "Canada · US",
    kind: "Cybersecurity",
    what: "Marketing sites for a cybersecurity firm, one per market.",
    image: "/clients/plutosec.webp",
  },
  {
    name: "The Cyber Security",
    domain: "thecybersecurity.ca",
    href: "https://thecybersecurity.ca",
    region: "Canada",
    kind: "Training",
    what: "Course site for a Toronto school teaching cyber security and AI to beginners through live, instructor-led online classes.",
    image: "/clients/thecybersecurity.webp",
  },
  {
    name: "Fix Cheetah",
    domain: "fixcheetah.com",
    href: "https://fixcheetah.com",
    region: "Canada",
    kind: "Service booking",
    what: "Service and booking site for an appliance repair and fireplace company in British Columbia.",
    image: "/clients/fixcheetah.webp",
  },
  {
    name: "Fix Cheetah Parts",
    domain: "shop.fixcheetah.com",
    href: "https://shop.fixcheetah.com",
    region: "Canada",
    kind: "E-commerce",
    what: "Next.js parts store for the same company, with shipping across Canada and warehouse pickup.",
    image: "/clients/fixcheetah-shop.webp",
  },
  {
    name: "Bridgewater Estates",
    domain: "bridgewater.ae",
    href: "https://bridgewater.ae",
    region: "Dubai",
    kind: "Site + Instagram + ads",
    what: "Lead-generation site for an off-plan real estate brokerage, along with its Instagram and Meta ads.",
    image: "/clients/bridgewater.webp",
  },
];

/** The three clients shown on the home page, in order; /websites shows all of them. */
export const homeClients = ["newgalaxyfurnitures.com", "bridgewater.ae", "fixcheetah.com"].map(
  (d) => clientSites.find((c) => c.domain === d)!
);

export const skillGroups = [
  { area: "Infrastructure", items: ["Kubernetes", "Docker", "Google Cloud", "AWS", "Cloudflare", "CI/CD"] },
  { area: "Backend", items: ["Go", "Node.js", "TypeScript", "Python", "Django", "REST", "GraphQL"] },
  { area: "Data", items: ["SQL", "PostgreSQL", "MongoDB", "MySQL", "Supabase", "Firebase"] },
  { area: "AI", items: ["LLM integration", "MCP servers", "LangChain"] },
  { area: "Frontend and mobile", items: ["Next.js", "React", "React Native"] },
];

export type Experience = {
  period: string;
  note?: string;
  role: string;
  org: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    period: "Feb 2026 - Now",
    role: "Software Engineer",
    org: "National Center of Artificial Intelligence (NCAI) · Pakistan",
    points: [
      "Build NAB Eye end to end, from the LLM backend and infrastructure to the officer portal. It's the AI investigation system the National Accountability Bureau uses, running on local GPUs inside the bureau's network.",
      "Gathered requirements directly with NAB officers and deployed the full system, AI models included, inside the bureau's private network; case data never leaves it.",
      "Own the codebase and release process, and integrate the team's work into one platform that runs end to end.",
    ],
  },
  {
    period: "Oct 2025 - Now",
    note: "Part-time, remote",
    role: "Senior Software Engineer",
    org: "PlutoSec · Toronto (remote)",
    points: [
      "Own cloud infrastructure and full-stack development for internal systems. Cut cloud costs by 50%.",
      "Lead features end to end, from backend services and APIs in Node.js through to the React frontend.",
    ],
  },
  {
    period: "Jul 2025 - Now",
    role: "Freelance Full-Stack & Cloud Engineer",
    org: "Upwork · worldwide",
    points: [
      "100% Job Success Score with 5-star feedback across international projects.",
      "Work directly with clients to scope rough requirements, then build and deploy production-ready systems in their environments, delivered on time.",
    ],
  },
  {
    period: "Feb - Nov 2025",
    role: "Full-Stack & DevOps Engineer",
    org: "Codexon Solutions · Islamabad",
    points: [
      "Built full-stack web apps for client projects, from APIs and frontends to deployment.",
      "Improved deployment workflows with CI/CD and cloud best practices, making releases faster and more stable.",
    ],
  },
  {
    period: "Jun 2024 - Jun 2025",
    role: "Software Engineer (Computer Vision)",
    org: "Machine Vision & Intelligent Systems Lab · NUST",
    points: [
      "Worked on applied computer vision and machine learning projects in a research lab.",
      "Built and tested prototypes and supported development of ML-driven features.",
    ],
  },
  {
    period: "Nov 2023 - Jan 2025",
    role: "Full-Stack Engineer",
    org: "Veron Solutions · Islamabad",
    points: [
      "Built backend APIs and the frontends on top of them, and handled deployment.",
      "Designed and optimized database schemas and server-side logic for production use.",
    ],
  },
  {
    period: "2023 - 2027",
    role: "BS Computer Science",
    org: "National University of Sciences and Technology (NUST) · Islamabad",
    points: [
      "Final year. Algorithms, databases and networks, plus coding competitions and hackathons.",
    ],
  },
];
