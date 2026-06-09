import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  ExternalLink, 
  Terminal, 
  Code2, 
  Cpu, 
  Send,
  CheckCircle,
  Menu,
  X,
  Lock,
  GitBranch,
  Star,
  Sparkles,
  BookOpen,
  ArrowRight,
  Briefcase
} from 'lucide-react';

// Custom SVG Icons for brands
const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg height={size} width={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg height={size} width={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// Gorgeous custom SVGs for Tech Skills representing 3D-like icons
const TechIcons = {
  react: () => (
    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" className="text-cyan-400 animate-[spin_12s_linear_infinite]">
      <circle cx="16" cy="16" r="2.5" fill="currentColor" />
      <ellipse cx="16" cy="16" rx="13" ry="5" stroke="currentColor" strokeWidth="1.5" transform="rotate(0 16 16)" />
      <ellipse cx="16" cy="16" rx="13" ry="5" stroke="currentColor" strokeWidth="1.5" transform="rotate(60 16 16)" />
      <ellipse cx="16" cy="16" rx="13" ry="5" stroke="currentColor" strokeWidth="1.5" transform="rotate(120 16 16)" />
    </svg>
  ),
  spring: () => (
    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" className="text-emerald-400">
      <path d="M26 10C24 6 18 4 14 7C10 10 9 16 12 20C12 20 6 22 5 24C4 26 6 28 8 28C11 28 14 24 14 24C17 26 22 25 25 21C28 17 28 13 26 10Z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
      <path d="M14 7C14 7 17 12 14 17C11 22 12 24 12 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  node: () => (
    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" className="text-green-500">
      <path d="M16 3L27 9V23L16 29L5 23V9L16 3Z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
      <path d="M16 3V16M16 16L27 9M16 16L5 9" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
    </svg>
  ),
  express: () => (
    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" className="text-gray-300">
      <rect x="6" y="6" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.05" />
      <path d="M11 11H21M11 16H18M11 21H15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  ),
  kafka: () => (
    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" className="text-indigo-400">
      <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="2" strokeDasharray="4 2" />
      <circle cx="8" cy="16" r="3" fill="currentColor" />
      <circle cx="24" cy="16" r="3" fill="currentColor" />
      <circle cx="16" cy="8" r="3" fill="currentColor" />
    </svg>
  ),
  java: () => (
    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" className="text-orange-500">
      <path d="M9 25C13 25 19 25 23 25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M7 28C12 28 20 28 25 28" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M21 21C23 15 25 10 20 10C16 10 14 13 14 15C14 18 19 18 19 21C19 23 14 23 11 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 9C12 7 13 6 15 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  python: () => (
    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" className="text-yellow-400">
      <path d="M16 4C11 4 10 5 10 8V12H16V14H8C5 14 4 15 4 20C4 25 5 26 10 26H12V22C12 17 13 16 18 16H22V12C22 7 21 6 16 6" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.05" />
      <path d="M16 28C21 28 22 27 22 24V20H16V18H24C27 18 28 17 28 12C28 7 27 6 22 6H20V10C20 15 19 16 14 16H10V20C10 25 11 26 16 26" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.05" />
    </svg>
  ),
  typescript: () => (
    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" className="text-blue-500">
      <rect x="5" y="5" width="22" height="22" rx="3" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
      <path d="M10 11H18M14 11V21M20 14C22 14 24 15 24 17C24 19 22 21 20 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  sql: () => (
    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" className="text-blue-400">
      <ellipse cx="16" cy="9" rx="9" ry="4" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
      <path d="M7 9V17C7 19.2 11 21 16 21C21 21 25 19.2 25 17V9" stroke="currentColor" strokeWidth="2" />
      <path d="M7 17V25C7 27.2 11 29 16 29C21 29 25 27.2 25 25V17" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
  mongodb: () => (
    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" className="text-green-400">
      <path d="M16 4C14 8 11 13 11 18C11 23 13 26 16 28C19 26 21 23 21 18C21 13 18 8 16 4Z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
      <path d="M16 2V30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  docker: () => (
    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" className="text-cyan-500">
      <path d="M6 16H26C26 21 22 25 16 25C10 25 6 21 6 16Z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
      <rect x="8" y="11" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <rect x="14" y="11" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <rect x="20" y="11" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  gcp: () => (
    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" className="text-sky-400">
      <path d="M11 21C7 21 5 18 5 15C5 11 8 9 12 9C13 6 16 5 19 6C22 7 24 10 24 13C26 13 28 15 28 17C28 20 25 22 22 22" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1" strokeLinecap="round" />
    </svg>
  ),
  tailwind: () => (
    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" className="text-cyan-400">
      <path d="M12 19C12 15 15 13 20 13C25 13 28 16 28 21C28 25 24 27 19 27C14 27 12 24 12 19Z" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" />
      <path d="M4 11C4 7 7 5 12 5C17 5 20 8 20 13C20 17 16 19 11 19C6 19 4 16 4 11Z" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" />
    </svg>
  ),
  git: () => (
    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" className="text-red-500">
      <rect x="5" y="5" width="22" height="22" rx="4" stroke="currentColor" strokeWidth="2" transform="rotate(45 16 16)" fill="currentColor" fillOpacity="0.1" />
      <circle cx="16" cy="11" r="2.5" fill="currentColor" />
      <circle cx="11" cy="16" r="2.5" fill="currentColor" />
      <circle cx="21" cy="16" r="2.5" fill="currentColor" />
      <path d="M16 13.5V21M11 16H18.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  jwt: () => (
    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" className="text-amber-500">
      <rect x="8" y="13" width="16" height="13" rx="3" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
      <path d="M12 13V10C12 7 14 5 16 5C18 5 20 7 20 10V13" stroke="currentColor" strokeWidth="2" />
      <circle cx="16" cy="19" r="1.5" fill="currentColor" />
    </svg>
  ),
  cicd: () => (
    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" className="text-purple-400">
      <path d="M11 16C11 19 13.5 21 16 21C18.5 21 21 16 21 16C21 16 23.5 11 26 11C28.5 11 31 13 31 16C31 19 28.5 21 26 21C23.5 21 21 16 21 16C21 16 18.5 11 16 11C13.5 11 11 13 11 16Z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
    </svg>
  ),
  aws: () => (
    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" className="text-amber-500">
      <path d="M6 22C10 24 16 25 21 24C26 23 28 21 28 19C28 17 26 16 20 15C14 14 10 12 10 9C10 6 13 4 18 4C23 4 25 6 26 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 26C15 28 20 28 23 26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  system: () => (
    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" className="text-indigo-400">
      <rect x="4" y="4" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="2" />
      <rect x="20" y="4" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="2" />
      <rect x="12" y="20" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M8 12V16H12M24 12V16H20M16 20V16" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
};

// Skill Card Definition
interface SkillCard {
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Cloud & DevOps' | 'AI / ML' | 'Architecture';
  desc: string;
  icon: keyof typeof TechIcons;
  color: string;
  level: number;
}

const SKILLS_LIST: SkillCard[] = [
  // Languages
  { name: 'Java', category: 'Backend', desc: 'Core OOP platform lang', icon: 'java', color: '#F97316', level: 90 },
  { name: 'JavaScript', category: 'Frontend', desc: 'ES6+ scripting engine', icon: 'python', color: '#FACC15', level: 85 },
  { name: 'TypeScript', category: 'Frontend', desc: 'Safe structural coding', icon: 'typescript', color: '#3B82F6', level: 80 },
  { name: 'SQL', category: 'Database', desc: 'Relational query engine', icon: 'sql', color: '#60A5FA', level: 85 },
  { name: 'HTML5/CSS3', category: 'Frontend', desc: 'Markup & custom styling', icon: 'express', color: '#EF4444', level: 90 },
  
  // Frontend
  { name: 'React.js', category: 'Frontend', desc: 'Component architecture UI', icon: 'react', color: '#00F7FF', level: 90 },
  { name: 'React Hooks', category: 'Frontend', desc: 'Custom state handlers', icon: 'react', color: '#06B6D4', level: 85 },
  { name: 'TanStack Route/Query', category: 'Frontend', desc: 'Nested routing & query states', icon: 'cicd', color: '#FF007F', level: 85 },
  { name: 'Tailwind CSS', category: 'Frontend', desc: 'Responsive layouts & themes', icon: 'tailwind', color: '#22D3EE', level: 90 },
  
  // Backend
  { name: 'Spring Boot', category: 'Backend', desc: 'Enterprise microservices framework', icon: 'spring', color: '#10B981', level: 90 },
  { name: 'REST APIs', category: 'Backend', desc: 'Clean controller DTO designs', icon: 'express', color: '#D1D5DB', level: 90 },
  { name: 'Microservices', category: 'Backend', desc: 'Eureka discovery & GKE gateways', icon: 'kafka', color: '#8B5CF6', level: 85 },
  { name: 'Node.js/Express', category: 'Backend', desc: 'Runtime server middleware', icon: 'node', color: '#22C55E', level: 80 },
  { name: 'API Design', category: 'Backend', desc: 'Swagger docs & request validation', icon: 'express', color: '#9CA3AF', level: 85 },
  { name: 'Idempotent APIs', category: 'Backend', desc: 'Audit logging & lock protection', icon: 'jwt', color: '#F59E0B', level: 85 },
  
  // Databases
  { name: 'PostgreSQL', category: 'Database', desc: 'Relational normal form DB', icon: 'sql', color: '#3B82F6', level: 85 },
  { name: 'MySQL', category: 'Database', desc: 'Structured transactional data', icon: 'sql', color: '#60A5FA', level: 80 },
  { name: 'MongoDB', category: 'Database', desc: 'NoSQL collection document DB', icon: 'mongodb', color: '#4ADE80', level: 80 },
  { name: 'ACID & Ledger Design', category: 'Database', desc: 'Atomic ledger compliance', icon: 'sql', color: '#EC4899', level: 85 },
  
  // Cloud & DevOps
  { name: 'AWS Cloud Core', category: 'Cloud & DevOps', desc: 'EC2, S3, RDS, VPC networks', icon: 'aws', color: '#FF9900', level: 80 },
  { name: 'Docker Containers', category: 'Cloud & DevOps', desc: 'Container sandbox clusters', icon: 'docker', color: '#0EA5E9', level: 85 },
  { name: 'GCP Cloud', category: 'Cloud & DevOps', desc: 'GKE Kubernetes deployment runs', icon: 'gcp', color: '#38BDF8', level: 80 },
  { name: 'Git & Monorepos', category: 'Cloud & DevOps', desc: 'TurboRepo pnpm workplaces', icon: 'git', color: '#EF4444', level: 85 },
  
  // System Design & Architecture
  { name: 'System Design', category: 'Architecture', desc: 'High availability design concepts', icon: 'system', color: '#6366F1', level: 90 },
  { name: 'Distributed Systems', category: 'Architecture', desc: 'Data consistency optimistic locks', icon: 'system', color: '#14B8A6', level: 85 },
  { name: 'Separation of Concerns', category: 'Architecture', desc: 'SOLID designs layered layouts', icon: 'system', color: '#8B5CF6', level: 90 }
];

// Projects Dataset (Combination of Real GitHub Repos & Internship Work)
const PROJECTS = [
  {
    title: "CollabForge Workspace",
    category: "Fullstack",
    description: "A full-stack collaborative project management platform featuring real-time messaging, task allocation charts, interactive meetings, notifications, and group workspace dashboards.",
    tags: ["React.js", "Firebase", "Node.js", "MongoDB", "Socket.io", "Express"],
    bullets: [
      "Integrated Firebase Authentication and Firestore for reactive user mapping and real-time state sync.",
      "Engineered real-time channels using Socket.io to synchronize comments, document edits, and statuses.",
      "Designed kanban workboards, calendar task allocations, and live visual activity feeds."
    ],
    github: "https://github.com/aditi-2004/CollabForge",
    link: "https://github.com/aditi-2004/CollabForge",
    isPublic: true
  },
  {
    title: "Gym_Prj (AI Fitness Platform)",
    category: "Fullstack",
    description: "An AI-powered MERN stack gym management platform with customized workout plan generators, milestone progress charts, Razorpay checkout gateway, and virtual support chatbots.",
    tags: ["React.js", "Node.js", "Express", "MongoDB", "Razorpay", "Gemini API"],
    bullets: [
      "Utilized Gemini API to construct customized weight/workout generators based on target BMI scores.",
      "Integrated Razorpay gateway capturing transactions securely and managing client tier subscriptions.",
      "Delivered analytical workout logs mapping diet intake ratios and cardiovascular schedules."
    ],
    github: "https://github.com/aditi-2004/Gym_Prj",
    link: "https://github.com/aditi-2004/Gym_Prj",
    isPublic: true
  },
  {
    title: "AI Interview Preparation Platform",
    category: "AI/ML",
    description: "An AI-powered mock interviewer platform using Gemini API for context-sensitive technical questions, token evaluation, dynamic prompt generation, and grading matrix analytics.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini API", "JWT"],
    bullets: [
      "Designed prompt structures grading input metrics based on difficulty and industry keywords.",
      "Maintained state metrics storing query history and evaluation matrices on backend MongoDB datasets.",
      "Secured session controls using custom authentication checks and JSON Web Tokens."
    ],
    github: "https://github.com/aditi-2004/AI_InterviewPreparationApp",
    link: "https://github.com/aditi-2004/AI_InterviewPreparationApp",
    isPublic: true
  },
  {
    title: "Banking Microservices Platform",
    category: "Backend",
    description: "A distributed financial gateway engineered with Eureka service discovery, API gateways, resilience structures, and Apache Kafka queues to secure high-concurrency transactions.",
    tags: ["Java", "Spring Boot", "Apache Kafka", "PostgreSQL", "Docker", "GCP"],
    bullets: [
      "Segmented database transaction bounds into isolated account, client, and transaction endpoints.",
      "Leveraged Apache Kafka message pipelines validating account balances and avoiding race-condition writes.",
      "Enforced atomic transaction state logging, optimistic version lock checks, and centralized log audits."
    ],
    github: "https://github.com/aditi-2004",
    link: "https://github.com/aditi-2004",
    isEnterprise: true
  },
  {
    title: "Gulf Coast Operations Platform",
    category: "Fullstack",
    description: "A large-scale enterprise workforce planner serving 6 structural roles in scheduling personnel, allocation tracks, inventory checklists, and monorepo configurations.",
    tags: ["React.js", "TypeScript", "TurboRepo", "PNPM Workspaces", "TanStack Suite", "Tailwind CSS v4"],
    bullets: [
      "Maintained a single monorepo managing individual sub-platforms with Shared UI component libraries.",
      "Implemented sortable data catalogs utilizing TanStack Tables with compound search algorithms.",
      "Enforced zero-mismatch endpoint communication protocols by deploying shared Zod schema filters."
    ],
    github: "https://github.com/aditi-2004",
    link: "https://github.com/aditi-2004",
    isEnterprise: true
  },
  {
    title: "ASPO Healthcare Client Portal",
    category: "Frontend",
    description: "A freelance business site for ASPO Healthcare showcasing product lines, franchise inquiries, catalog lists, and interactive client query channels.",
    tags: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "Render Hosting"],
    bullets: [
      "Built visual layout configurations optimizing product loading pathways for low-speed connections.",
      "Engineered franchise query routes linking inputs with live web notifications.",
      "Constructed custom styling variables matching the corporate visual guidelines."
    ],
    github: "https://github.com/aditi-2004/Aspo_site",
    link: "https://aspo-site.onrender.com",
    isPublic: true
  },
  {
    title: "GhostProof Admin Dashboard",
    category: "Frontend",
    description: "A secure multitenant admin interface offering role-based access, CSV upload parser models, and background cookie updates keeping sessions uninterrupted.",
    tags: ["React.js", "TypeScript", "TanStack Router", "Recharts", "Axios Interceptors", "Zod"],
    bullets: [
      "Constructed granular role permission gates and nested protected layouts.",
      "Created Axios middleware handling session timeouts and background token refresh.",
      "Integrated Recharts graphs monitoring organizational activity logs."
    ],
    github: "https://github.com/aditi-2004",
    link: "https://github.com/aditi-2004",
    isEnterprise: true
  },
  {
    title: "Sentiment Classification model",
    category: "AI/ML",
    description: "An NLP classification pipeline translating reviews to sentiment indexes using tf-idf vector analysis models and customized hyperparameter tuning.",
    tags: ["Python", "Scikit-learn", "Pandas", "NumPy", "NLTK", "Matplotlib", "Seaborn"],
    bullets: [
      "Engineered text cleaning layers handling word tokenization, stopword cleaning, and word stemming.",
      "Optimized classifiers through cross-validation runs to achieve sentiment forecast matrices.",
      "Visualized output metrics mapping confusion charts and precision rating grids."
    ],
    github: "https://github.com/aditi-2004/Sentimental_Analysis",
    link: "https://github.com/aditi-2004/Sentimental_Analysis",
    isPublic: true
  }
];

// Experience Dataset
const EXPERIENCE = [
  {
    role: "Software Engineer Intern",
    company: "Digimantra Labs",
    period: "Dec 2025 – Present",
    location: "Punjab, India (Hybrid)",
    bullets: [
      "Engineered and maintained modular RESTful microservices in Java and Spring Boot across 2 internal products.",
      "Implemented resilient patterns including Circuit Breakers (Resilience4j), Service Discovery (Eureka), and API Gateways, reducing inter-service fail propagation.",
      "Containerized service environments with Docker and launched scalable pods on GCP (GKE).",
      "Delivered end-to-end features spanning React.js interfaces, Spring controllers, and PostgreSQL database queries."
    ],
    tags: ["Java", "Spring Boot", "GCP", "Docker", "React.js", "Microservices"]
  }
];

const EDUCATION = [
  {
    degree: "Bachelor of Engineering in Computer Science and Engineering",
    school: "Chitkara University",
    period: "2022 – 2026",
    location: "Punjab, India",
    details: "Focus on Distributed Systems, Cloud Architectures, and Full-Stack Engineering. Active member of competitive programming clubs."
  }
];

// IDE files definition
interface CodeToken {
  text: string;
  type?: 'keyword' | 'annotation' | 'type' | 'string' | 'comment' | 'normal';
}

type TokenizedLine = CodeToken[];

interface MockFile {
  name: string;
  lang: string;
  tokens: TokenizedLine[];
}

const MOCK_FILES: Record<string, MockFile> = {
  'BankingController.java': {
    name: 'BankingController.java',
    lang: 'java',
    tokens: [
      [{ text: 'package ', type: 'keyword' }, { text: 'com.aditi.banking.controller;' }],
      [],
      [{ text: '@RestController', type: 'annotation' }],
      [{ text: '@RequestMapping', type: 'annotation' }, { text: '("' }, { text: '/api/v1/accounts', type: 'string' }, { text: '")' }],
      [{ text: '@RequiredArgsConstructor', type: 'annotation' }],
      [{ text: 'public class ', type: 'keyword' }, { text: 'AccountController', type: 'type' }, { text: ' {' }],
      [],
      [{ text: '    private final ', type: 'keyword' }, { text: 'AccountService ', type: 'type' }, { text: 'accountService;' }],
      [],
      [{ text: '    @PostMapping', type: 'annotation' }, { text: '("' }, { text: '/{accountId}/transfer', type: 'string' }, { text: '")' }],
      [{ text: '    @PreAuthorize', type: 'annotation' }, { text: '("' }, { text: 'hasRole(\'CUSTOMER\')', type: 'string' }, { text: '")' }],
      [{ text: '    public ', type: 'keyword' }, { text: 'ResponseEntity', type: 'type' }, { text: '<' }, { text: 'TransactionDto', type: 'type' }, { text: '> transferFunds(' }],
      [{ text: '            @PathVariable ', type: 'annotation' }, { text: 'UUID ', type: 'type' }, { text: 'accountId,' }],
      [{ text: '            @Valid @RequestBody ', type: 'annotation' }, { text: 'TransferRequest ', type: 'type' }, { text: 'request' }],
      [{ text: '    ) {' }],
      [{ text: '        log', type: 'keyword' }, { text: '.info(' }, { text: '"Processing transfer: account {} -> {}"', type: 'string' }, { text: ', accountId, request.getTarget());' }],
      [{ text: '        TransactionDto ', type: 'type' }, { text: 'txn = accountService.initiateTransfer(accountId, request);' }],
      [{ text: '        return ', type: 'keyword' }, { text: 'ResponseEntity', type: 'type' }, { text: '.ok(txn);' }],
      [{ text: '    }' }],
      [{ text: '}' }]
    ]
  },
  'KafkaConsumer.java': {
    name: 'KafkaConsumer.java',
    lang: 'java',
    tokens: [
      [{ text: 'package ', type: 'keyword' }, { text: 'com.aditi.banking.messaging;' }],
      [],
      [{ text: '@Component', type: 'annotation' }],
      [{ text: '@RequiredArgsConstructor', type: 'annotation' }],
      [{ text: 'public class ', type: 'keyword' }, { text: 'TransactionConsumer', type: 'type' }, { text: ' {' }],
      [],
      [{ text: '    private final ', type: 'keyword' }, { text: 'LedgerService ', type: 'type' }, { text: 'ledgerService;' }],
      [{ text: '    private final ', type: 'keyword' }, { text: 'IdempotencyRepository ', type: 'type' }, { text: 'idempotencyRepo;' }],
      [],
      [{ text: '    @KafkaListener', type: 'annotation' }, { text: '(topics = "' }, { text: 'transactions-sync', type: 'string' }, { text: '", groupId = "' }, { text: 'ledger-group', type: 'string' }, { text: '")' }],
      [{ text: '    public void ', type: 'keyword' }, { text: 'handleTransaction(ConsumerRecord<String, String> record) {' }],
      [{ text: '        String eventId = record.key();' }],
      [{ text: '        if (idempotencyRepo.existsById(eventId)) {' }],
      [{ text: '            log', type: 'keyword' }, { text: '.warn(' }, { text: '"Duplicate transaction event: {}. Skipping."', type: 'string' }, { text: ', eventId);' }],
      [{ text: '            return;', type: 'keyword' }, { text: ' // Idempotent check', type: 'comment' }],
      [{ text: '        }' }],
      [],
      [{ text: '        TransactionEvent event = parseEvent(record.value());' }],
      [{ text: '        ledgerService.applyBalanceTransaction(event);' }],
      [{ text: '        idempotencyRepo.save(new IdempotentEvent(eventId));' }],
      [{ text: '    }' }],
      [{ text: '}' }]
    ]
  },
  'App.tsx': {
    name: 'App.tsx',
    lang: 'typescript',
    tokens: [
      [{ text: 'import ', type: 'keyword' }, { text: 'React, { useState } ' }, { type: 'keyword', text: 'from' }, { text: ' ' }, { text: '"react"', type: 'string' }, { text: ';' }],
      [{ text: 'import ', type: 'keyword' }, { text: '{ motion } ' }, { type: 'keyword', text: 'from' }, { text: ' ' }, { text: '"framer-motion"', type: 'string' }, { text: ';' }],
      [],
      [{ text: 'export default function ', type: 'keyword' }, { text: 'Portfolio() {' }],
      [{ text: '  const [view, setView] = useState(' }, { text: '"grid"', type: 'string' }, { text: ');' }],
      [],
      [{ text: '  return (' }],
      [{ text: '    <main className="' }, { text: 'min-h-screen bg-[#030208]', type: 'string' }, { text: '">' }],
      [{ text: '      <SkillsSection view={view} />' }],
      [{ text: '    </main>' }],
      [{ text: '  );' }],
      [{ text: '}' }]
    ]
  },
  'index.css': {
    name: 'index.css',
    lang: 'css',
    tokens: [
      [{ text: '@import ', type: 'keyword' }, { text: '"tailwindcss"', type: 'string' }, { text: ';' }],
      [],
      [{ text: '@theme ', type: 'keyword' }, { text: '{' }],
      [{ text: '  --color-brand-dark: #030208;' }],
      [{ text: '  --color-brand-cyan: #00F7FF;' }],
      [{ text: '  --color-brand-violet: #8B5CF6;' }],
      [{ text: '}' }],
      [],
      [{ text: '.glow-card:hover ', type: 'keyword' }, { text: '{' }],
      [{ text: '  box-shadow: 0 0 30px rgba(0, 247, 255, 0.2);' }],
      [{ text: '}' }]
    ]
  }
};

// Particle background component
const ParticleBackground = () => {
  const particles = Array.from({ length: 8 });
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((_, idx) => {
        const delay = idx * 1.5;
        const duration = 12 + idx * 2;
        const size = 150 + idx * 60;
        const left = `${idx * 13}%`;
        const top = `${idx * 11}%`;
        return (
          <motion.div
            key={idx}
            className="absolute rounded-full bg-gradient-to-tr from-cyan-500/5 to-violet-500/5 filter blur-3xl"
            style={{
              width: size,
              height: size,
              left,
              top
            }}
            animate={{
              y: [0, -50, 0],
              x: [0, 30, 0],
              scale: [1, 1.05, 1]
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        );
      })}
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [projectFilter, setProjectFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[0] | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  
  // VS Code active file state
  const [activeFile, setActiveFile] = useState<string>('BankingController.java');

  // Skills section layout view toggle
  const [skillsView, setSkillsView] = useState<'Grid' | 'Mesh' | 'List'>('Grid');

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setFormData({ name: '', email: '', message: '' });
      }, 5000);
    }
  };

  const filteredProjects = projectFilter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === projectFilter);

  // Filter skills based on tab selection
  const filteredSkills = activeTab === 'All'
    ? SKILLS_LIST
    : SKILLS_LIST.filter(s => s.category === activeTab);

  // Highlight Java tokens correctly
  const renderTokens = (tokens: TokenizedLine[]) => {
    return (
      <code className="text-[11px] sm:text-xs font-mono leading-relaxed block text-gray-300 select-text">
        {tokens.map((line, idx) => (
          <div key={idx} className="flex hover:bg-white/[0.02] px-4 py-0.5 rounded transition-colors">
            <span className="w-6 text-[10px] text-gray-600 select-none text-right pr-2.5 font-mono">{idx + 1}</span>
            <span>
              {line.length === 0 ? (
                <span>&nbsp;</span>
              ) : (
                line.map((token, tIdx) => {
                  let colorClass = 'text-gray-300';
                  if (token.type === 'keyword') colorClass = 'text-pink-400 font-semibold';
                  if (token.type === 'annotation') colorClass = 'text-amber-300 font-semibold';
                  if (token.type === 'string') colorClass = 'text-emerald-400';
                  if (token.type === 'type') colorClass = 'text-cyan-400';
                  if (token.type === 'comment') colorClass = 'text-gray-500 italic';
                  return (
                    <span key={tIdx} className={colorClass}>
                      {token.text}
                    </span>
                  );
                })
              )}
            </span>
          </div>
        ))}
      </code>
    );
  };

  return (
    <div className="min-h-screen bg-grid-pattern relative text-gray-100 selection:bg-cyan-400 selection:text-black">
      
      {/* Dynamic Floating Backdrop Particles */}
      <ParticleBackground />

      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3.5"
          >
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-cyan-400 to-violet-500 flex items-center justify-center shadow-lg shadow-cyan-500/10">
              <Code2 size={20} className="text-black font-bold" />
            </div>
            <div>
              <span className="font-heading text-lg sm:text-xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent block">
                ADITI GOEL
              </span>
              <span className="text-[10px] text-gray-400 font-semibold tracking-widest uppercase block -mt-1">
                Software Engineer
              </span>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {['About', 'Skills', 'Experience', 'Projects', 'GitHub', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-gray-400 hover:text-cyan-400 transition-colors relative group py-2"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 transition-all group-hover:w-full"></span>
              </a>
            ))}
            <a 
              href="mailto:aditi2914.goel@gmail.com"
              className="bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-400 border border-cyan-400/30 px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:shadow-[0_0_15px_rgba(6,182,212,0.15)] flex items-center gap-1.5"
            >
              Get In Touch <ArrowRight size={14} />
            </a>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-400 hover:text-cyan-400 transition-colors p-1"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-0 right-0 z-40 bg-[#030208]/95 backdrop-blur-md border-b border-white/5 p-6 flex flex-col gap-4 md:hidden shadow-2xl"
          >
            {['About', 'Skills', 'Experience', 'Projects', 'GitHub', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-gray-300 hover:text-cyan-400 py-2.5 border-b border-white/5"
              >
                {item}
              </a>
            ))}
            <a 
              href="mailto:aditi2914.goel@gmail.com"
              className="bg-gradient-to-r from-cyan-400 to-violet-500 hover:from-cyan-500 hover:to-violet-600 text-black text-center py-3.5 rounded-xl font-bold mt-2"
            >
              Get In Touch
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="about" className="pt-36 pb-24 px-6 max-w-7xl mx-auto min-h-screen flex flex-col justify-center relative">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="md:col-span-6 space-y-6 z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/40 text-cyan-400 border border-cyan-800/40 text-xs font-semibold shadow-inner"
            >
              <Terminal size={14} className="animate-pulse" /> Available for SDE Roles &amp; Internships
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-white leading-tight"
            >
              Hi, I'm <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">Aditi Goel</span>
            </motion.h1>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-lg sm:text-2xl font-medium text-cyan-300/90 font-heading flex items-center gap-2"
            >
              <Cpu size={20} className="text-cyan-400" /> Backend-Focused Software Engineer
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-gray-400 leading-relaxed max-w-xl text-base sm:text-lg"
            >
              I design resilient backend services, distributed systems, and type-safe frontends. Experienced in enterprise Spring Boot frameworks, Kafka queues, Dockerized setups, GCP deployments, and responsive React modules.
            </motion.p>

            {/* Quick Metrics */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="grid grid-cols-3 gap-4 py-4 max-w-md border-y border-white/5"
            >
              <div className="text-left">
                <span className="text-xl sm:text-2xl font-heading font-bold text-white block">24+</span>
                <span className="text-xs text-gray-500">Public Repos</span>
              </div>
              <div className="text-left border-l border-white/5 pl-4">
                <span className="text-xl sm:text-2xl font-heading font-bold text-cyan-400 block">5+</span>
                <span className="text-xs text-gray-500">Backend APIs</span>
              </div>
              <div className="text-left border-l border-white/5 pl-4">
                <span className="text-xl sm:text-2xl font-heading font-bold text-violet-400 block">BE CSE</span>
                <span className="text-xs text-gray-500">Chitkara University</span>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a 
                href="#projects"
                className="bg-cyan-400 hover:bg-cyan-500 text-black px-6 py-3.5 rounded-xl font-bold transition-all hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] shadow-lg"
              >
                View My Projects
              </a>
              <a 
                href="mailto:aditi2914.goel@gmail.com"
                className="glass hover:bg-white/5 border border-white/10 px-6 py-3.5 rounded-xl font-semibold transition-colors flex items-center gap-2"
              >
                Contact Me <Mail size={16} />
              </a>
            </motion.div>
          </div>

          {/* Hero Right Graphic: VS Code IDE Editor Mock */}
          <div className="md:col-span-6 flex justify-center w-full z-10">
            <motion.div 
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="w-full rounded-2xl glass overflow-hidden shadow-2xl border-white/10 flex flex-col"
            >
              {/* IDE Top Title Bar */}
              <div className="h-10 bg-[#090714] border-b border-white/5 px-4 flex justify-between items-center select-none">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                  <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                </div>
                <div className="text-[11px] text-gray-500 font-mono flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse inline-block" />
                  workspace - aditi-goel
                </div>
                <div className="w-10" />
              </div>

              {/* IDE Main Area: Sidebar + Editor */}
              <div className="flex min-h-[320px] bg-[#07050e]">
                
                {/* Explorer Sidebar */}
                <div className="w-1/3 border-r border-white/5 bg-[#05040a] p-3 text-[10px] sm:text-xs font-mono text-gray-400 space-y-3 select-none">
                  <span className="font-bold text-[9px] text-gray-500 uppercase block tracking-wider">WORKSPACE EXPLORER</span>
                  <div className="space-y-2">
                    <div className="text-gray-200 font-semibold flex items-center gap-1">
                      <span>📁</span> src/main/java
                    </div>
                    <div className="pl-3 space-y-1.5">
                      {['BankingController.java', 'KafkaConsumer.java'].map((file) => (
                        <button
                          key={file}
                          onClick={() => setActiveFile(file)}
                          className={`w-full text-left truncate flex items-center gap-1 py-0.5 hover:text-white transition-colors cursor-pointer ${
                            activeFile === file ? 'text-cyan-400 font-bold' : ''
                          }`}
                        >
                          <span>☕</span> {file}
                        </button>
                      ))}
                    </div>

                    <div className="text-gray-200 font-semibold flex items-center gap-1 pt-1">
                      <span>📁</span> src/frontend
                    </div>
                    <div className="pl-3 space-y-1.5">
                      {['App.tsx', 'index.css'].map((file) => (
                        <button
                          key={file}
                          onClick={() => setActiveFile(file)}
                          className={`w-full text-left truncate flex items-center gap-1 py-0.5 hover:text-white transition-colors cursor-pointer ${
                            activeFile === file ? 'text-cyan-400 font-bold' : ''
                          }`}
                        >
                          <span>⚛</span> {file}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Editor Panel */}
                <div className="w-2/3 bg-[#0b0914] p-4 overflow-x-auto min-h-[320px] flex flex-col justify-between">
                  <div>
                    <div className="text-[10px] text-gray-500 font-mono mb-2 border-b border-white/[0.03] pb-1 flex items-center justify-between select-none">
                      <span>{activeFile}</span>
                      <span className="uppercase text-[9px] px-1 bg-white/5 rounded text-gray-400 font-bold">{MOCK_FILES[activeFile].lang}</span>
                    </div>
                    {renderTokens(MOCK_FILES[activeFile].tokens)}
                  </div>
                  <div className="text-[9px] text-gray-650 font-mono text-right mt-4 select-none">
                    Ln {MOCK_FILES[activeFile].tokens.length}, Col 1
                  </div>
                </div>

              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* Skills & Charts Section */}
      <section id="skills" className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5 relative overflow-hidden">
        
        {/* Background Synthwave Perspective Grid for Mesh View */}
        <AnimatePresence>
          {skillsView === 'Mesh' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-0 pointer-events-none perspective-grid"
            >
              <div className="grid-floor absolute inset-0"></div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16 relative z-10">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/20 text-cyan-400 border border-cyan-800/40 text-xs font-semibold">
              <Sparkles size={12} /> Tech Stack
            </div>
            <h2 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-tight leading-none">
              What I work <span className="italic font-normal text-cyan-400">with.</span>
            </h2>
            <p className="text-gray-400 max-w-lg text-sm sm:text-base">
              Filters categorize skills, while view buttons toggle visual modes.
            </p>
          </div>

          {/* Controls Bar */}
          <div className="flex flex-wrap items-center gap-4 bg-[#090815] p-2 rounded-2xl border border-white/5">
            {/* Categories filters */}
            <div className="flex flex-wrap gap-1">
              {['All', 'Frontend', 'Backend', 'Database', 'Cloud & DevOps', 'AI / ML', 'Architecture'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === cat 
                      ? 'bg-cyan-400 text-black font-extrabold shadow-[0_4px_12px_rgba(0,247,255,0.15)]' 
                      : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Vertical Separator */}
            <div className="w-[1px] h-6 bg-white/10 hidden sm:block"></div>

            {/* Layout Toggles */}
            <div className="flex gap-1 bg-white/5 p-1 rounded-xl">
              {(['Grid', 'Mesh', 'List'] as const).map((view) => (
                <button
                  key={view}
                  onClick={() => setSkillsView(view)}
                  className={`px-3.5 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1 ${
                    skillsView === view
                      ? 'bg-cyan-400 text-black font-extrabold'
                      : 'text-gray-400 hover:text-gray-200'
                  }`}
                >
                  {view === 'Grid' && <span>Grid</span>}
                  {view === 'Mesh' && <span>Mesh</span>}
                  {view === 'List' && <span>List</span>}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Skills View Switcher */}
        <div className="relative z-10 max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            
            {/* GRID VIEW (Inspired by the Clean Rounded Cards Image) */}
            {skillsView === 'Grid' && (
              <motion.div
                key="grid"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-5"
              >
                {filteredSkills.map((skill, index) => {
                  const IconComponent = TechIcons[skill.icon];
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.03 }}
                      whileHover={{ y: -6, scale: 1.03 }}
                      className="bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.05] hover:border-cyan-400/30 p-5 rounded-2xl flex flex-col justify-between items-center text-center relative group transition-all"
                    >
                      {/* 3D-like Icon Center */}
                      <div className="h-16 w-16 rounded-2xl bg-white/[0.01] border border-white/[0.03] shadow-inner flex items-center justify-center mb-4 text-cyan-400 group-hover:scale-110 transition-transform">
                        <IconComponent />
                      </div>

                      {/* Info Text */}
                      <div className="space-y-1">
                        <h4 className="font-heading font-extrabold text-white text-sm sm:text-base group-hover:text-cyan-400 transition-colors">
                          {skill.name}
                        </h4>
                        <p className="text-[10px] text-gray-500 font-mono tracking-wide leading-tight">
                          {skill.desc}
                        </p>
                      </div>

                      {/* Colored bar at bottom of card */}
                      <div className="w-full h-1 bg-white/[0.05] rounded-full overflow-hidden mt-5">
                        <motion.div 
                          className="h-full rounded-full"
                          style={{ backgroundColor: skill.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: index * 0.02 }}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}

            {/* MESH VIEW (Inspired by the Dark Holographic Grid Pyramid Image) */}
            {skillsView === 'Mesh' && (
              <motion.div
                key="mesh"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center justify-center min-h-[400px] py-12"
              >
                <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-4 max-w-4xl w-full justify-center">
                  {filteredSkills.map((skill, index) => {
                    const IconComponent = TechIcons[skill.icon];
                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.02 }}
                        whileHover={{ 
                          scale: 1.12, 
                          boxShadow: `0 0 20px ${skill.color}50`, 
                          borderColor: skill.color
                        }}
                        style={{ borderColor: 'rgba(255, 255, 255, 0.05)' }}
                        className="h-20 flex flex-col items-center justify-center rounded-xl bg-[#090815]/85 border backdrop-blur-md cursor-default p-2 transition-all group"
                      >
                        <div className="text-gray-400 group-hover:text-white transition-colors">
                          <IconComponent />
                        </div>
                        <span className="text-[9px] font-mono text-gray-500 group-hover:text-gray-200 mt-1.5 transition-colors block text-center truncate w-full">
                          {skill.name}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* LIST VIEW (Detailed table mapping competencies) */}
            {skillsView === 'List' && (
              <motion.div
                key="list"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="overflow-x-auto glass rounded-2xl border-white/5"
              >
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/5 bg-white/[0.01] text-[10px] sm:text-xs font-mono uppercase tracking-widest text-gray-500">
                      <th className="p-4 sm:p-5">Skill Name</th>
                      <th className="p-4 sm:p-5">Category</th>
                      <th className="p-4 sm:p-5">Application</th>
                      <th className="p-4 sm:p-5 text-right">Familiarity Level</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSkills.map((skill) => (
                      <tr key={skill.name} className="border-b border-white/[0.03] hover:bg-white/[0.01] text-xs sm:text-sm transition-colors font-mono">
                        <td className="p-4 sm:p-5 font-bold text-white flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: skill.color }} />
                          {skill.name}
                        </td>
                        <td className="p-4 sm:p-5 text-gray-400">{skill.category}</td>
                        <td className="p-4 sm:p-5 text-gray-550 text-xs">{skill.desc}</td>
                        <td className="p-4 sm:p-5 text-right">
                          <div className="flex items-center justify-end gap-3">
                            <span className="font-bold text-cyan-400">{skill.level}%</span>
                            <div className="w-24 h-1.5 bg-white/5 rounded-full overflow-hidden inline-block border border-white/[0.02]">
                              <div className="h-full rounded-full" style={{ width: `${skill.level}%`, backgroundColor: skill.color }} />
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5 relative">
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-950/20 text-violet-400 border border-violet-800/40 text-xs font-semibold">
            <Briefcase size={12} /> Tenure
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white">
            Professional Experience &amp; Education
          </h2>
          <p className="text-gray-400 max-w-lg text-sm sm:text-base">
            Tenure record in enterprise project lifecycles, service configuration models, and academics.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          
          {/* Work Experience Timeline */}
          <div className="lg:col-span-7 space-y-8">
            <h3 className="text-lg font-bold font-heading text-white flex items-center gap-2 mb-6">
              <Briefcase size={18} className="text-cyan-400" /> Work History
            </h3>
            
            <div className="pl-6 border-l border-cyan-500/20 space-y-8 relative">
              {EXPERIENCE.map((exp, idx) => (
                <div key={idx} className="relative group">
                  {/* Glowing Timeline Marker */}
                  <span className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#030208] border-2 border-cyan-400 group-hover:border-violet-400 transition-colors shadow-[0_0_10px_rgba(0,247,255,0.4)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 group-hover:bg-violet-400 transition-colors" />
                  </span>

                  <div className="glass p-6 rounded-2xl space-y-4 hover:border-white/10 transition-colors">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                      <div>
                        <h4 className="text-lg font-bold font-heading text-white">{exp.role}</h4>
                        <p className="text-cyan-400 font-semibold text-sm">{exp.company}</p>
                      </div>
                      <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-violet-950/40 border border-violet-850/40 text-violet-300 self-start sm:self-auto">
                        {exp.period}
                      </span>
                    </div>

                    <p className="text-gray-550 text-xs">{exp.location}</p>

                    <ul className="space-y-2.5 text-gray-350 text-xs sm:text-sm list-disc pl-4 leading-relaxed">
                      {exp.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>

                    {/* Skill Badges Used */}
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/[0.03]">
                      {exp.tags.map((tag) => (
                        <span key={tag} className="text-[10px] font-medium bg-white/5 text-gray-300 px-2 py-0.5 rounded border border-white/5 font-mono">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Timeline */}
          <div className="lg:col-span-5 space-y-8">
            <h3 className="text-lg font-bold font-heading text-white flex items-center gap-2 mb-6">
              <BookOpen size={18} className="text-violet-400" /> Education
            </h3>

            <div className="pl-6 border-l border-violet-500/20 space-y-8 relative">
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="relative group">
                  {/* Glowing Timeline Marker */}
                  <span className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#030208] border-2 border-violet-450 group-hover:border-cyan-450 transition-colors shadow-[0_0_10px_rgba(139,92,246,0.4)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-450 group-hover:bg-cyan-450 transition-colors" />
                  </span>

                  <div className="glass p-6 rounded-2xl space-y-4 hover:border-white/10 transition-colors">
                    <div>
                      <span className="text-[10px] font-bold text-violet-400 bg-violet-950/20 px-2 py-0.5 rounded border border-violet-900/30 uppercase tracking-widest font-mono">
                        {edu.period}
                      </span>
                      <h4 className="text-base font-bold font-heading text-white mt-2">{edu.degree}</h4>
                      <p className="text-gray-400 font-semibold text-sm">{edu.school}</p>
                    </div>
                    <p className="text-gray-550 text-xs">{edu.location}</p>
                    <p className="text-gray-450 text-xs sm:text-sm leading-relaxed">
                      {edu.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5 relative">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-16">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/20 text-cyan-400 border border-cyan-800/40 text-xs font-semibold">
              <Code2 size={12} /> Portfolios
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white">
              Featured Projects
            </h2>
            <p className="text-gray-400 max-w-lg text-sm sm:text-base">
              A collection of public GitHub repository assets alongside selected enterprise workflows.
            </p>
          </div>

          {/* Filtering controls */}
          <div className="flex flex-wrap gap-2 bg-[#090815] p-1.5 rounded-xl border border-white/5">
            {['All', 'Backend', 'Fullstack', 'Frontend', 'AI/ML'].map((filter) => (
              <button
                key={filter}
                onClick={() => setProjectFilter(filter)}
                className={`px-4.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  projectFilter === filter 
                    ? 'bg-cyan-400 text-black shadow-[0_4px_15px_rgba(0,247,255,0.15)] font-extrabold' 
                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glow-card glass p-6 rounded-2xl flex flex-col justify-between hover:border-white/10 transition-all group cursor-default"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400/90 px-2.5 py-1 rounded bg-cyan-950/40 border border-cyan-800/40">
                      {project.category}
                    </span>
                    <div className="flex items-center gap-3">
                      {project.isEnterprise ? (
                        <div className="flex items-center gap-1 text-[10px] font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                          <Lock size={10} /> Enterprise
                        </div>
                      ) : (
                        <a 
                          href={project.github} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="text-gray-400 hover:text-white transition-colors"
                          title="View Repository"
                        >
                          <GithubIcon size={16} />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold font-heading text-white group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-4 pt-6 mt-4 border-t border-white/[0.03]">
                  {/* Tag List */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-[10px] bg-white/5 text-gray-300 px-2.5 py-1 rounded border border-white/[0.02]">
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="text-[10px] text-gray-500 px-2 py-1 font-semibold">
                        +{project.tags.length - 3} more
                      </span>
                    )}
                  </div>

                  <button 
                    onClick={() => setSelectedProject(project)}
                    className="w-full text-center py-2.5 rounded-xl border border-white/10 hover:border-cyan-500/40 text-xs font-semibold text-gray-300 hover:text-cyan-400 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    View Details <ExternalLink size={12} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#06040d] border border-white/10 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 md:p-8 space-y-6 shadow-2xl relative"
            >
              {/* Decorative side accent */}
              <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-gradient-to-b from-cyan-400 to-violet-500 rounded-l-2xl" />

              <div className="flex justify-between items-start pl-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-cyan-400/95 px-2.5 py-1 rounded bg-cyan-950/40 border border-cyan-800/40">
                      {selectedProject.category}
                    </span>
                    {selectedProject.isEnterprise && (
                      <span className="text-xs font-bold uppercase tracking-wider text-amber-500/95 px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/20 flex items-center gap-1">
                        <Lock size={12} /> Enterprise Work
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl font-bold font-heading text-white mt-3.5">
                    {selectedProject.title}
                  </h3>
                </div>
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 p-2 rounded-xl transition-all cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-4 pl-2">
                <p className="text-gray-300 text-sm leading-relaxed border-l-2 border-cyan-500/30 pl-4 py-1">
                  {selectedProject.description}
                </p>

                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-1.5">
                    <Terminal size={12} className="text-cyan-400" /> Key Features &amp; Contributions:
                  </h4>
                  <ul className="list-disc pl-5 space-y-2.5 text-gray-300 text-xs sm:text-sm leading-relaxed">
                    {selectedProject.bullets.map((bullet, idx) => (
                      <li key={idx} className="marker:text-cyan-400">{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/5 pl-2">
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-2.5">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span key={tag} className="text-xs bg-white/5 text-gray-200 px-3.5 py-1 rounded-full border border-white/5 font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  {selectedProject.isEnterprise ? (
                    <a 
                      href="#contact" 
                      onClick={() => setSelectedProject(null)}
                      className="flex-1 text-center bg-cyan-400 hover:bg-cyan-500 text-black py-3.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2"
                    >
                      <Mail size={16} /> Request Architecture Review
                    </a>
                  ) : (
                    <>
                      <a 
                        href={selectedProject.github} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex-1 text-center bg-white/5 hover:bg-white/10 border border-white/10 py-3.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2"
                      >
                        <GithubIcon size={16} /> View Repository
                      </a>
                      {selectedProject.link && selectedProject.link !== selectedProject.github && (
                        <a 
                          href={selectedProject.link} 
                          target="_blank" 
                          rel="noreferrer"
                          className="flex-1 text-center bg-cyan-400 hover:bg-cyan-500 text-black py-3.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2"
                        >
                          <ExternalLink size={16} /> Live Application
                        </a>
                      )}
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* GitHub Overview Section */}
      <section id="github" className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5 relative">
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/20 text-cyan-400 border border-cyan-800/40 text-xs font-semibold">
            <GitBranch size={12} className="animate-pulse" /> Activity
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white">
            GitHub Hub
          </h2>
          <p className="text-gray-400 max-w-lg text-sm sm:text-base">
            Detailed catalog tracking my repository contributions, active projects, and system languages.
          </p>
        </div>

        {/* GitHub Stats Card */}
        <div className="max-w-4xl mx-auto grid md:grid-cols-12 gap-6 items-center">
          
          <div className="md:col-span-5 glass p-6 rounded-2xl space-y-6 relative overflow-hidden group">
            <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-cyan-400/5 filter blur-xl group-hover:bg-cyan-400/10 transition-colors" />

            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center">
                <svg height="40" width="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-cyan-400">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold font-heading text-white">aditi-2004</h4>
                <p className="text-xs text-gray-500">Public profile details</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-center select-none font-mono">
              <div className="p-3.5 rounded-xl bg-white/[0.01] border border-white/[0.03]">
                <span className="text-2xl font-bold font-heading text-white block">24</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-wider">Repositories</span>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.01] border border-white/[0.03]">
                <span className="text-2xl font-bold font-heading text-cyan-400 block">1</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-wider">Star Received</span>
              </div>
            </div>

            <a 
              href="https://github.com/aditi-2004" 
              target="_blank" 
              rel="noreferrer"
              className="w-full text-center bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-400 border border-cyan-400/30 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <ExternalLink size={12} /> View Complete Profile
            </a>
          </div>

          <div className="md:col-span-7 grid sm:grid-cols-2 gap-4">
            
            {/* Repository link cards */}
            <div className="glass p-5 rounded-xl space-y-3 hover:border-cyan-500/20 transition-all group">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono text-gray-500">JavaScript</span>
                <Star size={12} className="text-gray-600 group-hover:text-amber-400 transition-colors" />
              </div>
              <h5 className="font-bold font-heading text-white text-sm group-hover:text-cyan-400 transition-colors">BookWizardPrj</h5>
              <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">Book search recommendations and user custom reading lists.</p>
              <a href="https://github.com/aditi-2004/BookWizardPrj" target="_blank" rel="noreferrer" className="text-[11px] text-cyan-400 font-semibold inline-flex items-center gap-1 hover:underline">
                Code Repo <ArrowRight size={10} />
              </a>
            </div>

            <div className="glass p-5 rounded-xl space-y-3 hover:border-cyan-500/20 transition-all group">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono text-gray-500">JavaScript</span>
                <Star size={12} className="text-gray-600 group-hover:text-amber-400 transition-colors" />
              </div>
              <h5 className="font-bold font-heading text-white text-sm group-hover:text-cyan-400 transition-colors">Voting_System</h5>
              <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">Voting web application managing candidate panels and secure tallies.</p>
              <a href="https://github.com/aditi-2004/Voting_System" target="_blank" rel="noreferrer" className="text-[11px] text-cyan-400 font-semibold inline-flex items-center gap-1 hover:underline">
                Code Repo <ArrowRight size={10} />
              </a>
            </div>

            <div className="glass p-5 rounded-xl space-y-3 hover:border-cyan-500/20 transition-all group">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono text-gray-500">JavaScript</span>
                <Star size={12} className="text-gray-600 group-hover:text-amber-400 transition-colors" />
              </div>
              <h5 className="font-bold font-heading text-white text-sm group-hover:text-cyan-400 transition-colors">Visuals_Medicine</h5>
              <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">React visual medicine detail lists featuring Progressive Web App configurations.</p>
              <a href="https://github.com/aditi-2004/Visuals_Medicine" target="_blank" rel="noreferrer" className="text-[11px] text-cyan-400 font-semibold inline-flex items-center gap-1 hover:underline">
                Code Repo <ArrowRight size={10} />
              </a>
            </div>

            <div className="glass p-5 rounded-xl space-y-3 hover:border-cyan-500/20 transition-all group">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono text-gray-500">HTML</span>
                <Star size={12} className="text-gray-600 group-hover:text-amber-400 transition-colors" />
              </div>
              <h5 className="font-bold font-heading text-white text-sm group-hover:text-cyan-400 transition-colors">Ai_Quizee</h5>
              <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">A interactive quiz application showcasing customized styled results.</p>
              <a href="https://github.com/aditi-2004/Ai_Quizee" target="_blank" rel="noreferrer" className="text-[11px] text-cyan-400 font-semibold inline-flex items-center gap-1 hover:underline">
                Code Repo <ArrowRight size={10} />
              </a>
            </div>

          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5 relative">
        <div className="grid md:grid-cols-12 gap-12 items-start">
          
          {/* Contact Details */}
          <div className="md:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/20 text-cyan-400 border border-cyan-800/40 text-xs font-semibold">
              <Mail size={12} /> Connection
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white">
              Let's Connect!
            </h2>
            <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
              I'm open to discussing backend engineering roles, system architecture design, or internship options. Send a query and let's start coding!
            </p>

            <div className="space-y-4 pt-4">
              <a 
                href="mailto:aditi2914.goel@gmail.com"
                className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.01] border border-white/[0.03] hover:border-cyan-500/20 hover:bg-white/[0.02] transition-all group"
              >
                <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 transition-all">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest">Email Me</p>
                  <p className="text-sm font-semibold text-white">aditi2914.goel@gmail.com</p>
                </div>
              </a>

              <a 
                href="tel:+918708881483"
                className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.01] border border-white/[0.03] hover:border-cyan-500/20 hover:bg-white/[0.02] transition-all group"
              >
                <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 transition-all">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-mono">Call Me</p>
                  <p className="text-sm font-semibold text-white">+91-87088-81483</p>
                </div>
              </a>

              <div className="flex gap-4 pt-4">
                <a 
                  href="https://linkedin.com/in/aditi-goel-47913628b" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-3.5 rounded-xl border border-white/10 bg-white/5 hover:border-cyan-500/30 hover:bg-white/10 transition-colors text-sm font-semibold text-gray-300 hover:text-white"
                >
                  <LinkedinIcon size={16} /> LinkedIn
                </a>
                <a 
                  href="https://github.com/aditi-2004" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-3.5 rounded-xl border border-white/10 bg-white/5 hover:border-cyan-500/30 hover:bg-white/10 transition-colors text-sm font-semibold text-gray-300 hover:text-white"
                >
                  <GithubIcon size={16} /> GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-7 glass p-8 rounded-2xl relative">
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Your Name</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#090815] border border-white/10 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-sm transition-all shadow-inner"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Your Email</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#090815] border border-white/10 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-sm transition-all shadow-inner"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">Message</label>
                <textarea 
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#090815] border border-white/10 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-sm transition-all resize-none shadow-inner"
                  placeholder="Hey, let's chat about backend positions..."
                />
              </div>

              <button 
                type="submit"
                disabled={formSubmitted}
                className="w-full bg-cyan-400 hover:bg-cyan-500 disabled:bg-emerald-500 text-black py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(6,182,212,0.25)] shadow-lg cursor-pointer"
              >
                {formSubmitted ? (
                  <>
                    Sent Successfully! <CheckCircle size={18} />
                  </>
                ) : (
                  <>
                    Send Message <Send size={16} />
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10 text-center text-xs text-gray-500 bg-[#04030a] relative">
        <p>&copy; {new Date().getFullYear()} Aditi Goel. All rights reserved.</p>
        <p className="mt-2.5 text-cyan-500/50 flex items-center justify-center gap-1 font-mono text-[10px]">
          Designed with React 19, TypeScript &amp; Tailwind CSS v4
        </p>
      </footer>

    </div>
  );
}
