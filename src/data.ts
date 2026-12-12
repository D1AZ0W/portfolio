import cv from "../Ansh_Shrestha_CV_Software_Developer.pdf?url";
export { cv };
export const profile = {
  name: "Ansh Shrestha",
  title: "Full-stack software developer",
  location: "Kathmandu, Nepal",
  positioning: "I build web and mobile applications.",
  bio: "I’m a full-stack software developer based in Kathmandu. My work spans web interfaces, backend APIs, and mobile apps, from expense settlement to bilingual clinical documentation.",
  email: "anshshrestha15@gmail.com",
  github: "https://github.com/D1AZ0W",
  linkedin: "https://www.linkedin.com/in/ansh-shrestha-4385ba195/",
};
export const chapters = [
  ["welcome", "Welcome", "Doorway"],
  ["room", "The room", "Bedroom"],
  ["skills", "Skills", "Wardrobe"],
  ["projects", "Projects", "Desktop PC"],
  ["experience", "Experience", "Clipboard"],
  ["contact", "Contact", "VivoBook"],
] as const;
export const skills = [
  [
    "Frontend",
    "React, TypeScript, React Native (Expo), Tailwind CSS, shadcn/ui, TanStack Router and Query, Vite.",
  ],
  [
    "Backend & data",
    ".NET, Django REST Framework, Flask, Node.js, PostgreSQL, MySQL, SQLite and JWT authentication.",
  ],
  [
    "AI-assisted development",
    "AI coding agents, code review, Pydantic schema validation and LLM pipeline benchmarking.",
  ],
  [
    "Delivery & testing",
    "Playwright, frontend and backend unit tests, Docker, Git, GitHub, Vercel, Render and Netlify.",
  ],
];
export type Project = {
  id: string;
  title: string;
  category: string;
  contribution: string;
  year?: number;
  summary: string;
  detail: string;
  stack: string;
  live?: string;
  repo: string;
  slides: { image: string; caption: string }[];
};
export const projects: Project[] = [
  {
    id: "swarnote",
    contribution: "Clinical workflow & API",
    slides: [
      { image: "/work/swarnote.webp", caption: "Clinician workspace" },
      { image: "/work/swarnote-intake.webp", caption: "Patient intake" },
    ],
    title: "SwarNote",
    category: "Clinical software",
    summary:
      "A bilingual voice-to-SOAP co-pilot for clinicians working in Nepali and English.",
    detail:
      "I built a pipeline that turns code-switched speech into structured notes for clinician review. Pydantic validates the output and requests repairs when a draft fails its schema.",
    stack: "React · TypeScript · Django · Pydantic · Docker",
    live: "https://swar-note.vercel.app",
    repo: "https://github.com/D1AZ0W/SwarNote",
  },
  {
    id: "billdiv",
    contribution: "Full-stack development",
    year: 2026,
    slides: [
      { image: "/work/billdiv/01-landing.webp", caption: "Landing" },
      { image: "/work/billdiv/02-register.webp", caption: "Register" },
      { image: "/work/billdiv/03-dashboard.webp", caption: "Dashboard" },
      { image: "/work/billdiv/04-activity.webp", caption: "Activity" },
      { image: "/work/billdiv/05-profile.webp", caption: "Profile" },
      {
        image: "/work/billdiv/06-group-balance.webp",
        caption: "Group balance",
      },
    ],
    title: "BillDiv",
    category: "Full-stack web app",
    summary: "Shared expenses and clear settlements for groups.",
    detail:
      "I built JWT-protected Django APIs and a PostgreSQL data model for groups, expenses and balances. A min-heap settlement algorithm reduces a group’s outstanding balances to at most n−1 transfers.",
    stack: "React · TypeScript · TanStack · DRF · PostgreSQL",
    live: "https://billdiv.netlify.app",
    repo: "https://github.com/D1AZ0W/Fellowship/tree/main/capstone",
  },
  {
    id: "onlinecom",
    contribution: "Frontend development",
    year: 2026,
    slides: [
      { image: "/work/onlinecom/01-storefront.webp", caption: "Storefront" },
      {
        image: "/work/onlinecom/02-product-grid.webp",
        caption: "Product grid",
      },
      {
        image: "/work/onlinecom/03-product-detail.webp",
        caption: "Product detail",
      },
      {
        image: "/work/onlinecom/04-order-summary.webp",
        caption: "Order summary",
      },
    ],
    title: "OnlineCom",
    category: "E-commerce frontend",
    summary:
      "A searchable storefront with product filters and a responsive cart.",
    detail:
      "I implemented debounced search, client-side routing, multi-criteria filtering and optimistic cart updates to keep shopping interactions responsive.",
    stack: "React · TypeScript · TanStack Router",
    repo: "https://github.com/D1AZ0W/Fellowship/tree/main/task9",
  },
  {
    id: "pokemon-versus",
    contribution: "API integration",
    slides: [
      {
        image: "/work/pokemon-versus/01-versus-select.webp",
        caption: "Versus select",
      },
      {
        image: "/work/pokemon-versus/02-stats-comparison.webp",
        caption: "Stats comparison",
      },
    ],
    title: "Pokémon Versus",
    category: "API-driven frontend",
    summary: "A side-by-side Pokémon stat comparison.",
    detail:
      "I used React hooks to fetch PokéAPI data and display the selected pair’s types, physical traits and battle stats together.",
    stack: "React · PokéAPI",
    live: "https://pokemon-versus.netlify.app",
    repo: "https://github.com/D1AZ0W/pokemon-versus",
  },
  {
    id: "helmet-detection",
    contribution: "Detection pipeline",
    title: "HelmDetect",
    category: "Computer vision",
    summary: "A dashboard for reviewing helmet violations in traffic imagery.",
    detail:
      "I connected YOLOv8 detection, plate extraction with PaddleOCR, and a Flask backend for reviewing and managing cases.",
    stack: "Python \u00b7 YOLOv8 \u00b7 PaddleOCR \u00b7 Flask",
    repo: "https://github.com/D1AZ0W/FinalYearProject",
    slides: [
      {
        image: "/work/helmet-detection/01-access-control.webp",
        caption: "Access control",
      },
      {
        image: "/work/helmet-detection/02-live-stream.webp",
        caption: "Live stream",
      },
      {
        image: "/work/helmet-detection/03-fine-queue.webp",
        caption: "Fine queue",
      },
      {
        image: "/work/helmet-detection/04-record-lookup.webp",
        caption: "Record lookup",
      },
      {
        image: "/work/helmet-detection/05-citizen-search.webp",
        caption: "Citizen search",
      },
      {
        image: "/work/helmet-detection/06-case-closed.webp",
        caption: "Case closed",
      },
    ],
  },
  {
    id: "yatra",
    contribution: "Mobile design & development",
    year: 2026,
    title: "Yatra",
    category: "Hackathon \u00b7 transit app",
    summary:
      "A multi-role transit app for passengers, drivers and administrators.",
    detail:
      "I designed and built the hackathon app with simulated live tracking, QR check-in and a digital wallet.",
    stack: "React Native \u00b7 Expo \u00b7 TypeScript",
    repo: "https://github.com/D1AZ0W/yatra-Hackathon",
    slides: [
      { image: "/work/yatra/01-role-select.webp", caption: "Role select" },
      {
        image: "/work/yatra/02-passenger-home.webp",
        caption: "Passenger home",
      },
      { image: "/work/yatra/03-live-tracking.webp", caption: "Live tracking" },
      { image: "/work/yatra/04-qr-check-in.webp", caption: "Qr check in" },
      {
        image: "/work/yatra/05-digital-wallet.webp",
        caption: "Digital wallet",
      },
      {
        image: "/work/yatra/06-conductor-dashboard.webp",
        caption: "Conductor dashboard",
      },
      { image: "/work/yatra/07-admin-console.webp", caption: "Admin console" },
    ],
  },
];
export const roles = [
  {
    company: "Rxpedition",
    role: "Software Developer",
    dates: "Nov 2026 – present",
    points: [
      "Build full-stack modules with TypeScript, Tailwind CSS and .NET APIs.",
      "Pair AI-assisted development with structured code reviews, debugging and release verification.",
    ],
  },
  {
    company: "Cloco Nepal Inc.",
    role: "Software Developer Intern · Fellowship",
    dates: "Jun – Aug 2026",
    points: [
      "Shipped two full-stack applications during an eight-week fellowship.",
      "Built OnlineCom’s search and cart interactions and BillDiv’s authenticated expense settlement APIs.",
    ],
  },
];
