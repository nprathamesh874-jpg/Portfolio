export const profile = {
  name: "Prathamesh Nalawade",
  role: "Full Stack Developer",
  email: "nprathamesh519@gmail.com",
  phone: "+91 8446692426",
  linkedin: "https://www.linkedin.com/in/prathamesh-nalawade-994740262",
  github: "https://github.com/nprathamesh519",
  location: "India",
  graduation: "2026",
  degree: "B.E. Computer Engineering",
  tagline:
    "Computer Engineering student building modern, resilient full-stack products.",
  roles: [
    "Computer Engineer",
    "Full Stack Developer",
    "React Developer",
    "Node.js Developer",
    "Networking Enthusiast",
  ],
};

export const skills = {
  Programming: ["Java", "JavaScript", "TypeScript"],
  Frontend: ["React", "Next.js", "Tailwind CSS"],
  Backend: ["Node.js", "Express.js", "NestJS"],
  Database: ["Supabase", "PostgreSQL", "MySQL"],
  Networking: [
    "Cisco Packet Tracer",
    "Routing",
    "Switching",
    "VLAN",
    "Subnetting",
    "DHCP",
    "DNS",
    "NAT",
    "OSI Model",
    "TCP/IP",
  ],
  Tools: ["Git", "GitHub", "VS Code", "Postman"],
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  users: string;
  status: "Live" | "In Development" | "Beta";
  tech: string[];
  features: { title: string; description: string; icon: string }[];
  liveUrl: string;
  githubUrl: string;
  accent: string;
  gradient: string;
  architecture: string[];
  challenges: { title: string; solution: string }[];
  future: string[];
};

export const projects: Project[] = [
  {
    slug: "naaricare",
    name: "NaariCare",
    tagline: "AI-powered women's healthcare platform",
    description:
      "An AI-assisted healthcare platform that helps women track wellness, get informed guidance and connect with the right care.",
    problem:
      "Women often lack accessible, judgment-free tools to track health patterns and get reliable, personalized guidance.",
    solution:
      "A modern web app that combines cycle & symptom tracking with AI-assisted insights and curated healthcare information.",
    users: "Women looking for a private, guided wellness companion.",
    status: "Live",
    tech: ["React", "TypeScript", "Tailwind CSS", "Supabase", "AI"],
    liveUrl: "https://naari-care-rho.vercel.app/",
    githubUrl: "https://github.com/nprathamesh519",
    accent: "#f472b6",
    gradient: "linear-gradient(135deg,#a855f7 0%,#ec4899 50%,#f472b6 100%)",
    features: [
      { title: "AI Wellness Insights", description: "Personalized suggestions from tracked data.", icon: "Sparkles" },
      { title: "Cycle & Symptom Tracking", description: "Simple, private logging with beautiful visualizations.", icon: "Activity" },
      { title: "Curated Content", description: "Trustworthy healthcare articles and guides.", icon: "BookOpen" },
      { title: "Secure Auth", description: "Powered by Supabase auth and row-level security.", icon: "ShieldCheck" },
    ],
    architecture: ["React Client", "Supabase Auth", "Supabase Postgres", "AI Service", "Realtime Sync", "Dashboard UI"],
    challenges: [
      { title: "Sensitive data privacy", solution: "Row-level security policies and strict auth boundaries." },
      { title: "Personalization without noise", solution: "Curated insight engine tuned on logged patterns." },
    ],
    future: ["Native mobile app", "Provider directory", "Voice-based logging", "Multilingual support"],
  },
  {
    slug: "warranty-reminder",
    name: "Warranty Reminder",
    tagline: "Never lose a warranty again",
    description:
      "A warranty tracking system that stores receipts, expiry dates and sends timely reminders before products go out of warranty.",
    problem: "People lose warranty details across paper receipts and inboxes and miss claim windows.",
    solution: "A single hub to store product warranties with reminders, receipts and status at a glance.",
    users: "Households and small businesses managing many purchases.",
    status: "Live",
    tech: ["React", "TypeScript", "Tailwind CSS", "Supabase", "Vite"],
    liveUrl: "https://warrentyapp.vercel.app/",
    githubUrl: "https://github.com/nprathamesh519",
    accent: "#22d3ee",
    gradient: "linear-gradient(135deg,#3b82f6 0%,#22d3ee 50%,#67e8f9 100%)",
    features: [
      { title: "Smart Reminders", description: "Get notified before warranties expire.", icon: "BellRing" },
      { title: "Receipt Vault", description: "Attach and store receipts securely.", icon: "Receipt" },
      { title: "Status Dashboard", description: "See active, expiring and expired warranties.", icon: "LayoutDashboard" },
      { title: "Fast Add Flow", description: "Add a product in seconds from any device.", icon: "Zap" },
    ],
    architecture: ["React Client", "Auth", "Postgres", "Reminder Scheduler", "Notification Service", "Dashboard"],
    challenges: [
      { title: "Reliable reminders", solution: "Scheduled jobs with retry to guarantee delivery." },
      { title: "Cross-device sync", solution: "Cloud-backed store keeps state consistent." },
    ],
    future: ["Email + WhatsApp alerts", "OCR receipt scanning", "Family shared vault"],
  },
  {
    slug: "dukaansathi",
    name: "DukaanSathi",
    tagline: "Retail POS & inventory for growing shops",
    description:
      "A retail POS and inventory platform built for Indian shopkeepers — sales, stock and reports without the enterprise complexity.",
    problem: "Small retailers struggle with pen-and-paper stock and expensive POS suites.",
    solution: "An approachable POS with billing, inventory, and simple analytics that fits real Indian shops.",
    users: "Kirana stores, boutique retailers, and service businesses.",
    status: "Live",
    tech: ["React", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"],
    liveUrl: "https://dukaansathi-9qxt.onrender.com/",
    githubUrl: "https://github.com/nprathamesh519",
    accent: "#60a5fa",
    gradient: "linear-gradient(135deg,#3b82f6 0%,#6366f1 50%,#a855f7 100%)",
    features: [
      { title: "Fast Billing", description: "Ring up a sale in seconds with barcode support.", icon: "ScanBarcode" },
      { title: "Live Inventory", description: "Stock levels update as you sell.", icon: "Boxes" },
      { title: "Sales Reports", description: "Day, week and month insights with charts.", icon: "BarChart3" },
      { title: "Multi-user Ready", description: "Owner and staff logins with roles.", icon: "Users" },
    ],
    architecture: ["React Client", "Node/Express API", "PostgreSQL", "Auth Layer", "Reports Engine", "Dashboard"],
    challenges: [
      { title: "Low-connectivity shops", solution: "Optimistic UI and lightweight bundles." },
      { title: "Simple UX for non-tech users", solution: "Big buttons, keyboard-first billing and clear flows." },
    ],
    future: ["Offline-first mode", "GST invoicing", "Mobile companion app", "WhatsApp receipts"],
  },
];

export const experience = [
  {
    title: "Computer Engineering Student",
    org: "B.E. Computer Engineering",
    period: "2022 — 2026 (Expected)",
    points: [
      "Focus on full-stack web development and computer networks.",
      "Built and shipped 3 production web apps used by real users.",
      "Hands-on Cisco Packet Tracer labs: routing, switching, VLAN, subnetting.",
    ],
  },
  {
    title: "Full Stack Projects",
    org: "Self-directed",
    period: "2023 — Present",
    points: [
      "NaariCare — AI-assisted healthcare platform.",
      "Warranty Reminder — product warranty tracker.",
      "DukaanSathi — retail POS & inventory for shopkeepers.",
    ],
  },
];

export const networking = [
  { title: "OSI Model", desc: "7-layer reference model and how each layer contributes to packet delivery." },
  { title: "TCP/IP", desc: "Practical understanding of the TCP/IP stack and common protocols." },
  { title: "IPv4 & Subnetting", desc: "CIDR, subnet masks, host ranges, VLSM calculations." },
  { title: "Routing", desc: "Static and dynamic routing labs in Cisco Packet Tracer." },
  { title: "Switching & VLAN", desc: "Trunk/access ports, VLAN segmentation, inter-VLAN routing." },
  { title: "DHCP / DNS / NAT", desc: "Address assignment, name resolution and address translation." },
];