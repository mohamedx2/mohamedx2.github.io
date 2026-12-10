export interface Photo {
  src: string;
  width: number;
  height: number;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectVideo {
  src: string;
  poster: Photo;
  /** Human-readable length, e.g. "3:55". */
  duration: string;
  /** ISO 8601 duration for structured data, e.g. "PT3M55S". */
  isoDuration: string;
  uploadDate: string;
}

export interface Project {
  id: string;
  title: string;
  tag: string;
  /** Short dateline shown above the title, e.g. "DEC 2026". */
  date?: string;
  badge?: string;
  description: string;
  skills: string[];
  /** Screenshot. Projects without one get a typographic plate instead. */
  image?: Photo & { fit?: "cover" | "contain"; position?: string };
  /** Click-to-play demo; shown instead of the image. */
  video?: ProjectVideo;
  /** Text printed on the plate when there is no screenshot. */
  plate?: string;
  highlight?: boolean;
  links?: ProjectLink[];
}

export type PortfolioData = {
  header: {
    established: string;
    title: string;
    edition: string;
    volume: string;
    location: string;
  };
  profile: {
    name: string;
    title: string;
    imageCaption: string;
    breakingText: string;
    image: Photo;
    paragraphs: string[];
    quote: string;
  };
  projects: Project[];
  education: {
    institution: string;
    location: string;
    degree: string;
    date?: string;
  }[];
  achievements: {
    category: string;
    items: {
      title: string;
      date?: string;
      description: string;
      video?: string;
      link?: string;
      image?: Photo;
    }[];
  }[];
  hackathons: {
    place: string;
    event: string;
    org: string;
    date: string;
    image?: Photo;
  }[];
  openSource: { name: string; url: string }[];
  technicalLedger: { category: string; skills: string[] }[];
  focusAreas: { number: string; title: string; description: string }[];
  socials: { name: string; url: string }[];
  footerTags: string[];
  copyright: string;
};

export const PORTFOLIO_DATA: PortfolioData = {
  header: {
    established: "2026",
    title: "News of the Day",
    edition: "PORTFOLIO EDITION",
    volume: "VOL. 03 • DECEMBER 2026",
    location: "SOUSSE, TUNISIA",
  },
  profile: {
    name: "MOHAMED ALI HAMROUN",
    title: "Full-Stack Developer & Systems Engineer",
    imageCaption: "Fig 1.0: Mohamed Ali Hamroun, software engineer and systems architect.",
    breakingText: "ENGINEERING GRADUATE — CLASS OF 2026",
    image: { src: "/profile.jpg", width: 1066, height: 1600 },
    paragraphs: [
      "Full-stack developer and systems engineer with a passion for building things from the ground up, from custom JavaScript frameworks to lightweight database engines in Go. I thrive at the intersection of high-level application architecture and low-level performance work, where most engineers rarely venture.",
      "My work spans framework engineering, storage internals, real-time collaboration and applied machine learning, from LSTM-based intrusion detection to calibrated medical-diagnosis models. With multiple hackathon podiums, open-source packages on npm, and a seat on the GDG On Campus EPI core team, I bring both technical depth and community-driven leadership to every challenge.",
    ],
    quote: "Engineering is not just about solving problems; it's about the elegance of the architecture that survives them.",
  },
  projects: [
    {
      id: "baraqex",
      title: "Baraqex — Full-Stack JavaScript Framework",
      tag: "FLAGSHIP PROJECT",
      badge: "FRAMEWORK ENGINEERING • OPEN SOURCE",
      description:
        "A JavaScript/TypeScript framework built from scratch: a reactive JSX rendering engine, server-side rendering with hydration, file-based routing and WebAssembly integration. Published on npm. My Baraqex edition of this portfolio runs on it, with a Go → WebAssembly key-value database playground.",
      skills: ["TypeScript", "JSX Engine", "SSR", "WebAssembly", "File-Based Routing", "Reactivity"],
      image: { src: "/logo.png", width: 1024, height: 1024, fit: "contain" },
      highlight: true,
      links: [
        { label: "BARAQEX EDITION", url: "https://mohamed-ali-hamroun-portfolio.vercel.app" },
        { label: "NPM", url: "https://www.npmjs.com/package/baraqex" },
        { label: "GITHUB", url: "https://github.com/mohamedx2/baraqex" },
      ],
    },
    {
      id: "ai-shield",
      title: "AI-SHIELD — Real-Time Cyberattack Detection",
      tag: "AI & CYBERSECURITY",
      date: "DEC 2026",
      description:
        "Anomaly and attack detection for Linux servers. Two PyTorch LSTMs trained on CIC-IDS2017 (an autoencoder that learns normal traffic and a classifier that names the attack) are served by FastAPI, stored in PostgreSQL, monitored with Prometheus, Loki and Grafana (29 alert rules) and surfaced in a Next.js console. Detection, observability and console are built and verified; the protection engine is next.",
      skills: ["PyTorch LSTM", "CIC-IDS2017", "FastAPI", "PostgreSQL", "Prometheus", "Grafana", "Next.js", "Docker"],
      video: {
        src: "/projects/ai-shield-demo.mp4",
        poster: { src: "/projects/ai-shield-poster.jpg", width: 1280, height: 720 },
        duration: "3:55",
        isoDuration: "PT3M55S",
        uploadDate: "2026-12-05",
      },
      links: [{ label: "GITHUB", url: "https://github.com/mohamedx2/ai-shield" }],
    },
    {
      id: "smart-description",
      title: "Smart Description — Decathlon × Nuit de l'Info 2026",
      tag: "HACKATHON • AI PRODUCT",
      date: "DEC 2026",
      description:
        "A chameleon product page for the Decathlon Digital challenge: layout, tone and features adapt to the item and to the shopper's level (beginner to expert). A rules engine personalises instantly in the browser; an optional LLM rewrite (OpenRouter or Claude, Zod-validated output) never invents product specs and falls back gracefully.",
      skills: ["Nx Monorepo", "React 19", "Vite", "Express", "Zod", "LLM", "Playwright"],
      image: { src: "/projects/smart-description.jpg", width: 1440, height: 1080 },
      links: [
        { label: "LIVE", url: "https://smart-description.vercel.app" },
        { label: "GITHUB", url: "https://github.com/mohamedx2/nuit-info-2026-decathlon-smart-description" },
      ],
    },
    {
      id: "liltech",
      title: "LilTech 2026 — Hackathon Platform",
      tag: "EVENT PLATFORM",
      date: "NOV 2026",
      description:
        "The digital hub for LilTech 2026, a one-night student hackathon at Campus EPI organised by GDG on Campus EPI and the ISITCom Google Club. Covers team registration, personal QR badges and check-in, a server-validated Mini-CTF gate, per-track challenges, deadline-enforced submissions, jury scoring and live leaderboards.",
      skills: ["Next.js 16", "Express 5", "Prisma", "PostgreSQL", "Zod Contracts", "Nx", "Role-Based Access"],
      video: {
        src: "/projects/liltech-demo.mp4",
        poster: { src: "/projects/liltech-poster.jpg", width: 1280, height: 720 },
        duration: "2:42",
        isoDuration: "PT2M42S",
        uploadDate: "2026-11-20",
      },
      links: [
        { label: "LIVE", url: "https://liltechsousse.com/" },
        { label: "GITHUB", url: "https://github.com/mohamedx2/liltech" },
      ],
    },
    {
      id: "meditrust",
      title: "MediTrust — Explainable Diagnosis Assistant",
      tag: "MACHINE LEARNING",
      date: "DEC 2026",
      description:
        "A breast-cancer diagnosis aid that knows when to abstain. Five models (logistic regression, SVM, random forest, XGBoost, MLP) feed a Platt-calibrated soft-voting ensemble with a three-way decision: benign, malignant, or refer to a doctor. 98.25% accuracy and 0.996 AUC on a held-out test set, rising to 99.04% on the 91% of cases it decides.",
      skills: ["scikit-learn", "XGBoost", "Calibration", "Explainability", "Flask", "Python"],
      image: { src: "/projects/meditrust.png", width: 800, height: 375, position: "right top" },
      links: [{ label: "GITHUB", url: "https://github.com/mohamedx2/meditrust" }],
    },
    {
      id: "coffre-fort",
      title: "Coffre-Fort Documentaire — AI Secure Document Platform",
      tag: "AI & SECURITY",
      description:
        "Enterprise document management with fully local AI processing. Runs Ollama with Mistral 7B for document extraction and summarisation, with granular access control and audit logging. Dockerised with GPU acceleration for production.",
      skills: ["Ollama", "Mistral 7B", "Docker", "Access Control", "GPU Acceleration", "Audit Logging"],
      image: { src: "/Capture d'écran 2026-07-18 223432.png", width: 1917, height: 866 },
      links: [{ label: "GITHUB", url: "https://github.com/mohamedx2/coffre-fort-documentaire" }],
    },
    {
      id: "renault",
      title: "Renault Axis — OCR & Enterprise Platform",
      tag: "ENTERPRISE SAAS",
      description:
        "Multi-tenant enterprise platform with OCR pipelines for industrial document workflows, built on an Nx monorepo for scalable backend services and modular feature delivery.",
      skills: ["Nx Monorepo", "OCR Pipelines", "Node.js", "Multi-Tenant", "Enterprise Architecture"],
      image: { src: "/renault.png", width: 1919, height: 914, position: "left top" },
      links: [{ label: "GITHUB", url: "https://github.com/mohamedx2/modulisation-project" }],
    },
    {
      id: "whiteboard",
      title: "Collaborative Whiteboard SaaS",
      tag: "REAL-TIME COLLABORATION",
      description:
        "Real-time collaborative drawing in the spirit of Excalidraw: Socket.io sync, event sourcing for state, full undo/redo history, Redis caching, authentication and PostgreSQL persistence.",
      skills: ["Socket.io", "Event Sourcing", "Redis", "PostgreSQL", "Authentication", "Real-Time Sync"],
      image: { src: "/Capture d'écran 2026-07-18 205105.png", width: 1913, height: 870 },
      links: [{ label: "GITHUB", url: "https://github.com/mohamedx2/white-board" }],
    },
    {
      id: "n8n-generator",
      title: "N8N Project Generator — AI Workflow Builder",
      tag: "AI AUTOMATION",
      description:
        "Turns natural-language prompts into complete n8n Docker projects (workflows, environment configs and deployment setup) using local LLM inference.",
      skills: ["Python", "n8n", "LLM Inference", "Docker", "Workflow Automation"],
      image: { src: "/Capture d'écran 2026-07-18 223901.png", width: 1482, height: 827 },
      links: [{ label: "GITHUB", url: "https://github.com/mohamedx2/sdk-agent" }],
    },
    {
      id: "dbgo",
      title: "DBGO — Lightweight Database Engine",
      tag: "SYSTEMS PROGRAMMING",
      description:
        "A database engine written in Go with transactions, a REST API and CLI tooling, implementing storage persistence and indexing from first principles.",
      skills: ["Go", "Transactions", "REST API", "CLI Tools", "Storage Engine"],
      image: { src: "/Capture d'écran 2026-07-18 210504.png", width: 1892, height: 872 },
      links: [
        { label: "LIVE", url: "https://dbgo.vercel.app" },
        { label: "GITHUB", url: "https://github.com/mohamedx2/dbgo" },
      ],
    },
    {
      id: "hamroun-express",
      title: "Hamroun-Express — Node.js Framework",
      tag: "FRAMEWORK ENGINEERING",
      description:
        "A lightweight Express-style backend framework with custom routing, a middleware pipeline and extensibility hooks, designed for minimal overhead and good developer ergonomics.",
      skills: ["Node.js", "Routing", "Middleware", "TypeScript", "Framework Design"],
      image: { src: "/Capture d'écran 2026-07-18 223020.png", width: 1587, height: 826 },
      links: [{ label: "GITHUB", url: "https://github.com/mohamedx2/hamroun-express" }],
    },
  ],
  education: [
    {
      institution: "EPI — École Polytechnique Internationale Privée de Sousse",
      location: "Sousse, Tunisia",
      degree: "Engineering Degree in Computer Science",
      date: "2023 — Present",
    },
    {
      institution: "Higher Institute of Computer Science",
      location: "Mahdia, Tunisia",
      degree: "Bachelor's Degree in Computer Science — Graduated with Honors",
      date: "2020 — 2023",
    },
    {
      institution: "Lycée Aboulkacem Chebbi",
      location: "Medenine, Tunisia",
      degree: "Baccalaureate in Computer Science",
      date: "2020",
    },
  ],
  achievements: [
    {
      category: "COMMUNITY LEADERSHIP",
      items: [
        {
          title: "GDG On Campus EPI — Core Team Member 2025–2026",
          description:
            "Certificate of Appreciation from Google Developer Group On Campus EPI for organising technical events and promoting software development, AI, cloud technologies and open-source initiatives.",
          image: { src: "/med_ali_hamroun.png", width: 2000, height: 1414 },
        },
        {
          title: "AWS Academy Graduate — Cloud Foundations",
          description:
            "Completed AWS Academy Cloud Foundations, covering cloud concepts, AWS services, security, architecture and deployment fundamentals.",
          link: "https://www.credly.com/badges/b4fbc187-cb9e-4278-9e51-a32a38c8bec6/",
          image: {
            src: "https://images.credly.com/size/680x680/images/e3541a0c-dd4a-4820-8052-5001006efc85/blob",
            width: 680,
            height: 680,
          },
        },
      ],
    },
    {
      category: "TECHNICAL TRAINING",
      items: [
        {
          title: "Web Development with MERN Stack",
          date: "April 2025",
          description:
            "Practical training on full-stack development with MongoDB, Express.js, React.js and Node.js, including authentication flows and production deployment.",
          video: "/VID-20250503-WA0008(2).mp4",
        },
        {
          title: "Introduction to React.js Trainer — HackMingle 3 (ISIMA)",
          date: "December 2025",
          description:
            "Delivered a hands-on React.js workshop covering component architecture, state management, hooks and modern frontend patterns.",
        },
        {
          title: "React.js Trainer — Digital Minds Workshop",
          date: "February 2026",
          description:
            "Led an advanced React.js session on component composition, performance optimisation and production-grade frontend development.",
          video: "/AQN349P0g9fTYqNvjWuKgQyFPUtlcUv5NB8LRkw1fgscBNgyeB2nxOhVCXIeM1Zkuh7VnQY9C2Odu5faFVQy3LfM2gL6nQRzOBC-Dug.mp4",
        },
      ],
    },
  ],
  hackathons: [
    { place: "1ST", event: "Survive Hackathon", org: "Club Apple EPI", date: "Feb 12–13, 2026", image: { src: "/IMG_8581-56.JPG", width: 4535, height: 3962 } },
    { place: "2ND", event: "Coding Moon Hackathon", org: "Club Microsoft EPI", date: "Feb 13–14, 2026", image: { src: "/1771507509325.jpg", width: 1200, height: 1600 } },
    { place: "2ND", event: "Digital Minds Hackathon", org: "EPI COPRO", date: "Feb 14–15, 2026", image: { src: "/1771507509441.jpg", width: 1200, height: 1600 } },
    { place: "2ND", event: "2Fast Problem-Solving Competition", org: "", date: "Nov 25, 2025", image: { src: "/1771507509790.jpg", width: 1600, height: 1200 } },
    { place: "2ND", event: "Fanous El Code Competition", org: "", date: "April 2026", image: { src: "/IMG-20260415-WA0000.jpg", width: 720, height: 540 } },
    { place: "3RD", event: "VibeShift Hackathon", org: "GDG Sousse × ISET Sousse", date: "May 9, 2026", image: { src: "/1779015325352 (1).jpg", width: 900, height: 1600 } },
  ],
  openSource: [
    { name: "Baraqex Framework", url: "https://www.npmjs.com/package/baraqex" },
    { name: "AI-SHIELD", url: "https://github.com/mohamedx2/ai-shield" },
    { name: "LilTech Platform", url: "https://github.com/mohamedx2/liltech" },
    { name: "Smart Description", url: "https://github.com/mohamedx2/nuit-info-2026-decathlon-smart-description" },
    { name: "MediTrust", url: "https://github.com/mohamedx2/meditrust" },
    { name: "Hamroun-Express", url: "https://github.com/mohamedx2/hamroun-express" },
    { name: "DBGO Database Engine", url: "https://github.com/mohamedx2/dbgo" },
    { name: "Whiteboard SaaS", url: "https://github.com/mohamedx2/white-board" },
    { name: "N8N SDK Agent", url: "https://github.com/mohamedx2/sdk-agent" },
  ],
  technicalLedger: [
    { category: "LANGUAGES", skills: ["GO", "TYPESCRIPT", "NODE.JS", "PYTHON", "SQL"] },
    { category: "FRAMEWORKS & LIBRARIES", skills: ["REACT", "NEXT.JS", "SOLIDJS", "EXPRESS", "FASTAPI", "SOCKET.IO", "PRISMA", "LANGCHAIN"] },
    { category: "MACHINE LEARNING", skills: ["PYTORCH", "SCIKIT-LEARN", "XGBOOST", "LSTM", "OLLAMA", "LLM APIS"] },
    { category: "INFRASTRUCTURE & TOOLS", skills: ["DOCKER", "AWS", "POSTGRESQL", "REDIS", "PROMETHEUS", "GRAFANA", "NX MONOREPO", "GIT"] },
    { category: "SPECIALIZED DOMAINS", skills: ["FRAMEWORK ENG.", "LSM TREES", "AI AGENTS", "ANOMALY DETECTION", "OCR", "SSR / HYDRATION", "EVENT SOURCING"] },
  ],
  focusAreas: [
    {
      number: "01",
      title: "FRAMEWORK ENGINEERING",
      description: "Building custom runtimes, reactive rendering engines and developer-first abstractions from scratch.",
    },
    {
      number: "02",
      title: "AI, SECURITY & AUTOMATION",
      description: "Local LLM pipelines, multi-agent tooling, and deep-learning detectors that watch production systems.",
    },
    {
      number: "03",
      title: "STORAGE INTERNALS",
      description: "B-Trees, LSM trees, write-ahead logging and specialised persistence engines.",
    },
  ],
  socials: [
    { name: "GITHUB", url: "https://github.com/mohamedx2" },
    { name: "LINKEDIN", url: "https://www.linkedin.com/in/mohamed-ali-hamroun-486573314/" },
    { name: "NPM", url: "https://www.npmjs.com/package/baraqex" },
    { name: "BARAQEX EDITION", url: "https://mohamed-ali-hamroun-portfolio.vercel.app" },
  ],
  footerTags: ["Full-Stack Development", "Systems Engineering", "Applied AI", "Open Source"],
  copyright: "© 2026 MOHAMED ALI HAMROUN • ALL RIGHTS RESERVED",
};
