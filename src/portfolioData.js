export const personalInfo = {
  name: "Md. Iftida Hasan Alif",
  roles: [
    "Software Developer",
    "Backend Engineer",
    "Automation Specialist",
    "AI Prompt Engineer",
    "Problem Solver",
    "I can do everything",
    "I am the best in this field",
    "AI",
    "No one can beat me",
  ],
  bio:
    "Software developer and AI engineer building production-ready POS, ERP, and automation systems. I combine full-stack development with prompt engineering and LLM integration to create intelligent, offline-first tools for Bangladeshi businesses. My retail POS handles 100+ daily transactions and cut manual billing errors by 40%. Currently exploring OCR, document processing, and AI-powered retail solutions.",
  location: "Mirpur, Dhaka, Bangladesh",
  email: "mdiftidahasanalif@gmail.com",
  phone: "+880 1600 770830",
  github: "https://github.com/iftidahasan",
  linkedin: "https://linkedin.com/in/iftidahasan",
};

export const stats = [
  { label: "Experience", value: "1+" },
  { label: "Projects", value: "7+" },
  { label: "Daily Transactions", value: "100+" },
  { label: "Repos", value: "15+" },
];

export const skillCategories = [
  {
    title: "Languages",
    skills: ["Python", "SQL", "JavaScript", "TypeScript", "Kotlin", "Java", "C", "C#"],
  },
  {
    title: "Backend & Web",
    skills: ["Flask", "Django", "Node.js", "REST APIs", "WebSocket/SSE", "HTML/CSS"],
  },
  {
    title: "Databases & Tools",
    skills: ["SQLite", "MySQL", "Schema Design", "Query Optimization", "Git/GitHub", "Linux CLI", "Figma", "Agile"],
  },
  {
    title: "Exploring",
    skills: ["OCR", "Document Processing", "API Integration", "LLM-powered Apps"],
  },
  {
    title: "AI Engineer",
    skills: ["Prompt Engineering", "LLM Apps", "RAG", "Gemini AI", "AI Automation", "Mushak-native AI"],
  },
];

export const flagshipIds = [1, 2, 6];

export const projects = [
  {
    id: 1,
    title: "ASF ERP — Retail POS & Accounting",
    category: "system",
    description:
      "Full-featured retail ERP with POS, double-entry accounting, inventory, shipments, and AI-powered Telegram bots. Built for real retail operations with multi-user access and financial reporting.",
    tech: ["Python", "Flask", "SQLite", "JavaScript", "Telegram Bot API", "Gemini AI"],
    color: "from-emerald-500 to-teal-500",
    github: "https://github.com/iftidahasan/Asf_Erp",
    demo: "#",
    previews: [
      { src: "/projects/asf-erp-1.jpg", label: "POS Dashboard", device: "desktop" },
      { src: "/projects/asf-erp-2.jpg", label: "Accounting View", device: "desktop" },
    ],
  },
  {
    id: 2,
    title: "Teknix Device Hub",
    category: "app",
    description:
      "Self-hosted Android device-management platform with modular agents, multi-device sync, remote commands, and web dashboard. Device monitoring and control at scale.",
    tech: ["Kotlin", "REST API", "WebSocket", "Web Dashboard"],
    color: "from-blue-500 to-cyan-400",
    github: "https://github.com/iftidahasan/Teknix-Device-Hub",
    demo: "#",
    previews: [
      { src: "/projects/teknix-hub-1.jpg", label: "Mobile Agent", device: "mobile" },
      { src: "/projects/teknix-hub-2.jpg", label: "Web Dashboard", device: "desktop" },
    ],
  },
  {
    id: 3,
    title: "Retail POS Billing System",
    category: "system",
    description:
      "Full retail POS for 100+ daily transactions with automatic PDF invoices, stock tracking, and customer credit management. Reduced manual billing errors by 40% in production.",
    tech: ["Python", "SQLite", "PDF Generation"],
    color: "from-emerald-500 to-teal-500",
    github: "https://github.com/iftidahasan/bd-retail-erp-pos",
    demo: "#",
    previews: [
      { src: "/projects/retail-pos-1.jpg", label: "Billing Screen", device: "desktop" },
      { src: "/projects/retail-pos-2.jpg", label: "Invoice PDF", device: "desktop" },
    ],
  },
  {
    id: 4,
    title: "Pulse – LAN Chat & File-Sharing",
    category: "web",
    description:
      "Zero-dependency real-time chat with topic rooms, reactions, file streaming up to 512MB, and atomic JSON persistence. Works on local network without external servers.",
    tech: ["Node.js", "Server-Sent Events", "JavaScript"],
    color: "from-violet-500 to-fuchsia-500",
    github: "https://github.com/iftidahasan/Pulse",
    demo: "#",
    previews: [
      { src: "/projects/pulse-1.jpg", label: "Chat Rooms", device: "desktop" },
      { src: "/projects/pulse-2.jpg", label: "File Transfer", device: "desktop" },
    ],
  },
  {
    id: 5,
    title: "Remote-Management-Core-Agent",
    category: "app",
    description:
      "Kotlin APK agent for remote device management. System-level commands, device info retrieval, and background task execution over secure channels.",
    tech: ["Kotlin", "Android SDK", "REST API"],
    color: "from-indigo-500 to-purple-500",
    github: "https://github.com/iftidahasan/-Remote-Management-Core-Agent",
    demo: "#",
    previews: [
      { src: "/projects/remote-agent-1.jpg", label: "APK Installer", device: "mobile" },
      { src: "/projects/remote-agent-2.jpg", label: "Command Panel", device: "desktop" },
    ],
  },
  {
    id: 6,
    title: "Rentex — Rental Management Platform",
    category: "web",
    description:
      "Property management platform for independent landlords and property management companies. Portfolio structure, tenant & agreements, rent & payments, expenses & reports, owner visibility, and WhatsApp reminder workflow. Bangladesh-first responsive web app / PWA.",
    tech: ["TypeScript", "Node.js", "React", "Tailwind CSS", "PWA"],
    color: "from-cyan-400 to-blue-600",
    github: "https://github.com/iftidahasan/Rentex",
    demo: "https://rentex.fly.dev",
    previews: [
      { src: "/projects/rentex-1.png", label: "Property Dashboard", device: "desktop" },
      { src: "/projects/rentex-2.png", label: "Tenant Management", device: "desktop" },
      { src: "/projects/rentex-3.png", label: "Agreements", device: "desktop" },
      { src: "/projects/rentex-mobile-1.png", label: "Property Dashboard", device: "mobile" },
      { src: "/projects/rentex-mobile-2.png", label: "Tenant Management", device: "mobile" },
      { src: "/projects/rentex-mobile-3.png", label: "Agreements", device: "mobile" },
    ],
  },
  {
    id: 7,
    title: "texRP — Offline-First Retail ERP",
    category: "system",
    description:
      "Bangladesh's offline-first, Mushak-native retail ERP. POS billing, inventory tracking, double-entry general ledger, HR & payroll, and VAT/Mushak compliance. Built for semi-urban retail shops with unreliable internet.",
    tech: ["TypeScript", "Node.js", "React", "PostgreSQL", "Mushak VAT API"],
    color: "from-teal-500 to-purple-600",
    github: "https://github.com/iftidahasan/texRP",
    demo: "#",
    previews: [
      { src: "/projects/texrp-1.jpg", label: "ERP Dashboard", device: "desktop" },
      { src: "/projects/texrp-2.jpg", label: "POS Billing", device: "desktop" },
    ],
  },
];

export const experience = [
  {
    role: "Software Developer Intern",
    company: "TechNova Solutions",
    period: "Jan 2024 – Jun 2024",
    highlights: [
      "Engineered inventory and billing features with Python and SQLite.",
      "Optimized SQL queries and indexing for improved performance.",
      "Rebuilt front-end layouts in an Agile, Git-based workflow.",
    ],
  },
  {
    role: "Freelance Data Entry & Office Automation",
    company: "Fiverr",
    period: "2023 – Present",
    highlights: [
      "Delivered accurate spreadsheets and documents for international clients.",
      "Automated repetitive workflows with Python scripts.",
    ],
  },
];

export const education = [
  { degree: "B.Sc. in Computer Science & Engineering", school: "Daffodil International University", location: "Dhaka, Bangladesh", year: "2022 – 2026" },
  { degree: "HSC (Science)", school: "Jessore Board Govt. Model School & College", location: "Jessore, Bangladesh", year: "2019 – 2021" },
  { degree: "SSC (Science)", school: "Jessore Board Govt. Model School & College", location: "Jessore, Bangladesh", year: "2017 – 2019" },
];

export const testimonials = [
  { name: "Project Supervisor", role: "University Professor", text: "Exceptional problem-solving skills during final year project. Highly recommended." },
  { name: "Team Lead", role: "TechNova Solutions", text: "Dedicated developer who picks up new technologies incredibly fast. Pleasure to work with." },
];

export const filters = [
  { key: "all", label: "All" },
  { key: "web", label: "Web" },
  { key: "app", label: "Mobile" },
  { key: "system", label: "System" },
  { key: "analysis", label: "Analysis" },
];

export const categoryLabels = Object.fromEntries(
  filters.map(({ key, label }) => [key, label])
);

export const getProjectPreviews = (project) => {
  return (project?.previews ?? []).map((preview, index) => ({
    src: preview.src,
    label: preview.label ?? `Screenshot ${index + 1}`,
    device: preview.device ?? 'desktop',
  }));
};
