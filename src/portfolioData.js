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
];

export const flagshipIds = [];

export const projects = [
  {
    id: 1,
    title: "Retail POS Billing System",
    category: "system",
    description: "Full retail POS for 100+ daily transactions with automatic PDF invoices, stock tracking, and customer credit management. Reduced billing errors by 40%.",
    tech: ["Python", "SQLite", "PDF Generation"],
    color: "from-emerald-500 to-teal-500",
    github: "https://github.com/Iftida-Hasan-Alif/bd-retail-erp-pos",
  },
  {
    id: 2,
    title: "Teknix Device Hub",
    category: "app",
    description: "Self-hosted Android device-management platform with modular agents, multi-device sync, remote commands, and web dashboard.",
    tech: ["Kotlin", "REST API", "WebSocket", "Web Dashboard"],
    color: "from-blue-500 to-cyan-400",
    github: "https://github.com/Iftida-Hasan-Alif/Teknix-Device-Hub",
  },
  {
    id: 3,
    title: "Pulse – LAN Chat & File-Sharing",
    category: "web",
    description: "Zero-dependency real-time chat with topic rooms, reactions, file streaming up to 512MB, and atomic JSON persistence.",
    tech: ["Node.js", "Server-Sent Events", "JavaScript"],
    color: "from-violet-500 to-fuchsia-500",
    github: "https://github.com/Iftida-Hasan-Alif/Pulse",
  },
  {
    id: 12,
    title: "ASF ERP — Retail POS & Accounting",
    category: "system",
    description: "Full-featured retail ERP with POS, double-entry accounting, inventory, shipments, and AI-powered Telegram bots.",
    tech: ["Python", "Flask", "SQLite", "JavaScript", "Telegram Bot API", "Gemini AI"],
    color: "from-emerald-500 to-teal-500",
    github: "https://github.com/Iftida-Hasan-Alif/Asf_Erp",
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
