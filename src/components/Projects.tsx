"use client";

import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';

const PROJECTS = [
  {
    title: "Banking Microservices Platform",
    category: "Fullstack",
    description: "Designed a banking platform comprising 3 independently deployable services (Customer, Account, Transaction) with isolated data ownership and automated delivery pipelines.",
    tags: ["Java", "Spring Boot", "Apache Kafka", "PostgreSQL", "React.js", "JWT", "Docker", "Kubernetes", "GCP"],
    bullets: [
      "Designed a banking platform comprising 3 independently deployable services (Customer, Account, Transaction) with isolated data ownership and automated delivery pipelines.",
      "Leveraged Apache Kafka for asynchronous messaging, implementing idempotent processing and optimistic concurrency controls for transaction integrity.",
      "Secured APIs using JWT-based authentication and built an administrative dashboard for account and transaction management."
    ],
    github: "https://github.com/aditi-2004/BankingMicroservices",
    link: "https://github.com/aditi-2004/BankingMicroservices",
    isPublic: true,
    type: "personal"
  },
  {
    title: "Gulf Coast Monorepo",
    category: "Enterprise",
    description: "Developed a monorepo-based platform supporting 6 operational roles and multiple business workflows, including workforce allocation, inventory management, and scheduling.",
    tags: ["React", "TypeScript", "TurboRepo", "PNPM", "TanStack Table", "Tailwind CSS", "Zod"],
    bullets: [
      "Developed a monorepo-based platform supporting 6 operational roles and multiple business workflows, including workforce allocation, inventory management, and scheduling.",
      "Standardized API consumption and validation through shared utilities and Zod schemas, improving data consistency across applications.",
      "Implemented advanced tabular interfaces featuring sorting, filtering, pagination, and scheduling views for operational planning."
    ],
    github: "",
    link: "",
    isPublic: false,
    type: "enterprise"
  },
  {
    title: "Resume Parser Utility",
    category: "Utility",
    description: "A metadata extraction parser analyzing CVs and resumes to compile contact information, core skills, and experience items automatically.",
    tags: ["JavaScript", "Node.js", "Text Processing", "Regex", "Utility"],
    bullets: [
      "Engineered text-matching regex patterns to identify phone numbers, emails, and LinkedIn links.",
      "Parsed unstructured document exports into neat JSON structures.",
      "Created CLI utility to process bulk resume inputs rapidly."
    ],
    github: "https://github.com/aditi-2004/ResumeParser",
    link: "https://github.com/aditi-2004/ResumeParser",
    isPublic: true,
    type: "personal"
  },
  {
    title: "Visuals Medicine (PWA)",
    category: "Frontend",
    description: "A React-based Progressive Web App (PWA) displaying medicine visuals, details, and schedules with full offline-first functionality.",
    tags: ["React.js", "JavaScript", "PWA", "Service Worker", "Cache API"],
    bullets: [
      "Developed an offline-first catalog of categorized medicine visuals using Service Workers.",
      "Implemented a responsive, responsive grid system utilizing CSS variables and Tailwind.",
      "Optimized assets and state storage for low-bandwidth networks."
    ],
    github: "https://github.com/aditi-2004/Visuals_Medicine",
    link: "https://github.com/aditi-2004/Visuals_Medicine",
    isPublic: true,
    type: "personal"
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
    isPublic: true,
    type: "personal"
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
    isPublic: true,
    type: "personal"
  },
  {
    title: "Digiledger",
    category: "Fullstack",
    description: "A digital ledger system built to log transactions, compute balance sheets, and track accounting workflows dynamically.",
    tags: ["Node.js", "Express", "JavaScript", "HTML5", "CSS3"],
    bullets: [
      "Created transactional logging endpoints and simple accounting schemas.",
      "Built clean, minimalist visualization tables for ledger tracking.",
      "Integrated secure state validation for inputs and balance changes."
    ],
    github: "https://github.com/aditi-2004/Digiledger",
    link: "https://github.com/aditi-2004/Digiledger",
    isPublic: true,
    type: "personal"
  }
];

export default function Projects() {
  const [projectFilter, setProjectFilter] = useState('All');

  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto border-t border-black/5 dark:border-white/5 relative">
      <div className="text-center space-y-4 mb-12">
        <h2 className="text-4xl sm:text-5xl font-heading font-extrabold text-slate-900 dark:text-white">Projects</h2>
        <p className="text-slate-500 dark:text-gray-400 max-w-xl mx-auto text-sm sm:text-base">Selected fullstack systems and enterprise monorepos.</p>
      </div>

      {/* Project Filter Tabs */}
      <div className="flex justify-center gap-3.5 mb-12">
        {['All', 'Enterprise', 'Personal'].map((filter) => (
          <button
            key={filter}
            onClick={() => setProjectFilter(filter)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${projectFilter === filter
                ? "bg-cyan-400 text-black border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.25)]"
                : "bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-gray-400 border-black/5 dark:border-white/5 hover:bg-slate-100 dark:hover:bg-white/10"
              }`}
          >
            {filter === 'All' ? 'All Projects' : filter === 'Enterprise' ? 'Company Projects' : 'GitHub Projects'}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {PROJECTS.filter(project => {
          if (projectFilter === 'All') return true;
          if (projectFilter === 'Enterprise') return project.type === 'enterprise';
          if (projectFilter === 'Personal') return project.type === 'personal';
          return true;
        }).map((project) => (
          <div key={project.title} className="glass p-6 rounded-2xl flex flex-col justify-between hover:border-cyan-500/20 transition-all duration-300">
            <div className="space-y-4">
              <span className="text-[9px] uppercase font-bold text-cyan-600 dark:text-cyan-400 bg-cyan-600/10 dark:bg-cyan-400/10 px-2 py-0.5 rounded border border-cyan-600/25 dark:border-cyan-400/25">
                {project.category}
              </span>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mt-2">{project.title}</h3>
              <p className="text-xs text-slate-500 dark:text-gray-400 leading-relaxed">{project.description}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-black/5 dark:border-white/5 space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.slice(0, 4).map(tag => (
                  <span key={tag} className="text-[9px] bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-gray-300 px-2 py-0.5 rounded border border-black/5 dark:border-white/5 font-mono">
                    {tag}
                  </span>
                ))}
              </div>
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full text-center py-2 bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 rounded-xl text-xs font-semibold text-slate-700 dark:text-white border border-black/5 dark:border-white/10 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  GitHub <ExternalLink size={12} />
                </a>
              ) : (
                <div className="w-full text-center py-2 bg-slate-100/30 dark:bg-white/[0.02] rounded-xl text-[10px] font-medium text-slate-400 dark:text-gray-500 border border-dashed border-black/5 dark:border-white/5">
                  Private Enterprise Repository
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
