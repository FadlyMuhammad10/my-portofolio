import {
  Cpu,
  Database,
  Layers,
  Network,
  PanelsTopLeft,
  Phone,
  Server,
  ShoppingCart,
  Terminal,
  UsersRound,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const profile = {
  name: "Muhammad Fadly Hidayat",
  role: "Full-Stack Developer",
  description:
    "I build web applications that help businesses serve their customers and simplify daily work. From the first idea to a working product, I bring the interface, backend, and integrations together into one complete solution.",
  email: "fadly9747@gmail.com",
  github: "https://github.com/FadlyMuhammad10",
  linkedin: "https://www.linkedin.com/in/fadly-muhammad10/",
  // Add the PDF to public and set its URL, e.g. /cv/muhammad-fadly-hidayat.pdf.
  cvHref: null as string | null,
};

export const about = {
  tagline: "Your Ideas, Built into Software",
  description:
    "I’m a full-stack developer and software engineer focused on making technology useful for people and businesses. I work across the whole application, connecting what users see with the logic and data behind it. My goal is to build software that solves a clear problem, works reliably, and stays easy to improve as your business evolves.",
  highlights: [
    {
      title: "What I Can Help With",
      description:
        "Whether you’re launching a new product, replacing a manual process, or improving an existing application, I can help shape the scope and build the features that matter. That includes customer-facing applications, internal tools, and integrations that keep your systems working together.",
    },
    {
      title: "How I Work",
      description:
        "I start with your goals, your users, and the way your business operates. Then I turn those priorities into a clear development plan, keep you involved as the work progresses, and choose tools that fit the project. Usability, reliable behavior, and maintainable code guide my decisions.",
    },
  ],
};

export const navigation = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;

export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  features: { icon: LucideIcon; label: string }[];
  technologies: string[];
  repositoryHref: string;
  caseStudyHref: string | null;
};

export const goChatProject: Project = {
  slug: "go-chat-service",
  name: "Go Chat Service",
  category: "Real-Time Chat & Voice",
  description:
    "I built a React chat app where people can keep messaging during a voice call. The Go backend delivers messages and coordinates WebRTC calls over WebSocket, while PostgreSQL stores conversation history and tracks what each person has read.",
  image: "/images/projects/go-chat-service.png",
  imageAlt:
    "Architecture preview of Go Chat Service showing Hexagonal ports, WebSocket message stream, and WebRTC audio signaling",
  features: [
    { icon: Network, label: "Hexagonal Go architecture" },
    { icon: PanelsTopLeft, label: "Live unread counts in React" },
    { icon: Zap, label: "WebSocket message delivery" },
    { icon: Phone, label: "Compact in-call controls" },
  ],
  technologies: [
    "Go",
    "Fiber",
    "PostgreSQL",
    "GORM",
    "WebSocket",
    "WebRTC",
    "React",
    "TypeScript",
  ],
  repositoryHref: "https://github.com/fadlyhidayat/go-chat-service",
  caseStudyHref: "/projects/go-chat-service",
};

export const storewellProject: Project = {
  slug: "storewell",
  name: "Storewell",
  category: "E-Commerce & POS",
  description:
    "I built a Next.js storefront for shoppers and a React dashboard for store staff. Both use a shared NestJS API that processes orders and stock updates in MySQL transactions, keeping inventory consistent across online and in-store sales.",
  image: "/images/projects/storewell-api.png",
  imageAlt:
    "Architecture preview of Storewell API showing NestJS service modules, MySQL database, and Redis cache layer",
  features: [
    { icon: Database, label: "Transactional stock updates" },
    { icon: ShoppingCart, label: "Shopping cart and checkout" },
    { icon: Cpu, label: "Redis catalog caching" },
    { icon: PanelsTopLeft, label: "Order and inventory dashboard" },
  ],
  technologies: [
    "NestJS",
    "TypeScript",
    "MySQL",
    "Redis",
    "REST API",
    "Next.js",
    "React",
    "Redux Toolkit",
  ],
  repositoryHref: "https://github.com/fadlyhidayat/storewell-api",
  caseStudyHref: "/projects/storewell-api",
};

export const projects: Project[] = [goChatProject, storewellProject];

type SkillGroup = {
  title: string;
  icon: LucideIcon;
  items: string[];
  fullWidth?: boolean;
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    icon: Terminal,
    items: ["JavaScript", "TypeScript", "PHP", "Go", "SQL"],
  },
  {
    title: "Frontend Development",
    icon: PanelsTopLeft,
    items: [
      "React",
      "Next.js",
      "Redux Toolkit",
      "Tailwind CSS",
      "React Hook Form",
      "Zod",
      "jQuery",
    ],
  },
  {
    title: "Backend Development",
    icon: Layers,
    items: ["Node.js", "Express.js", "NestJS", "Laravel", "Fiber"],
  },
  {
    title: "Databases & Data Access",
    icon: Database,
    items: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "GORM",
      "Query Optimization",
    ],
  },
  {
    title: "APIs & Integration",
    icon: Network,
    items: [
      "REST APIs",
      "Third-Party API Integration",
      "API Documentation",
      "WebSocket",
      "WebRTC",
    ],
  },
  {
    title: "Tools & Deployment",
    icon: Server,
    items: ["Git", "GitHub", "GitLab", "Docker", "cPanel"],
  },
  {
    title: "Problem Solving & Collaboration",
    icon: UsersRound,
    items: [
      "Communication",
      "Problem Solving",
      "Analytical Thinking",
      "Team Collaboration",
      "Adaptability",
    ],
    fullWidth: true,
  },
];

export const contacts = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    label: "GitHub",
    value: "github.com/FadlyMuhammad10",
    href: profile.github,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/fadly-muhammad10",
    href: profile.linkedin,
    external: true,
  },
];
