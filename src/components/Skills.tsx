"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import { TechIcons } from './TechIcons';

// Skills categories mapping directly to the categorized design system
const TECH_CATEGORIES = [
  {
    title: "Languages",
    skills: [
      { name: "Java", icon: "java", color: "#F97316" },
      { name: "Python", icon: "python", color: "#FBBF24" },
      { name: "JavaScript", icon: "javascript", color: "#FACC15" },
      { name: "TypeScript", icon: "typescript", color: "#3B82F6" },
      { name: "SQL", icon: "sql", color: "#60A5FA" }
    ]
  },
  {
    title: "Frontend",
    skills: [
      { name: "React.js", icon: "react", color: "#00F7FF" },
      { name: "Tailwind CSS", icon: "tailwind", color: "#22D3EE" },
      { name: "Responsive Web Development", icon: "html", color: "#EF4444" }
    ]
  },
  {
    title: "Backend",
    skills: [
      { name: "Spring Boot", icon: "spring", color: "#10B981" },
      { name: "Node.js", icon: "node", color: "#22C55E" },
      { name: "REST APIs", icon: "restapi", color: "#D1D5DB" },
      { name: "Microservices Architecture", icon: "kafka", color: "#8B5CF6" },
      { name: "Apache Kafka", icon: "kafka", color: "#4E9F3D" },
      { name: "JWT Authentication", icon: "jwt", color: "#F59E0B" },
      { name: "API Gateway", icon: "apigateway", color: "#9CA3AF" },
      { name: "Eureka Service Discovery", icon: "spring", color: "#10B981" }
    ]
  },
  {
    title: "Cloud",
    skills: [
      { name: "Google Cloud Platform (GCP)", icon: "gcp", color: "#38BDF8" },
      { name: "Docker", icon: "docker", color: "#0EA5E9" },
      { name: "Kubernetes", icon: "kubernetes", color: "#326CE5" },
      { name: "CI/CD Pipelines", icon: "cicd", color: "#A78BFA" }
    ]
  },
  {
    title: "Databases",
    skills: [
      { name: "PostgreSQL", icon: "postgresql", color: "#336791" },
      { name: "MySQL", icon: "mysql", color: "#60A5FA" },
      { name: "MongoDB", icon: "mongodb", color: "#4ADE80" },
      { name: "Firebase", icon: "firebase", color: "#FFCA28" }
    ]
  },
  {
    title: "AI/ML",
    skills: [
      { name: "Machine Learning", icon: "agenticAi", color: "#8B5CF6" },
      { name: "Natural Language Processing (NLP)", icon: "llms", color: "#A78BFA" },
      { name: "Sentiment Analysis", icon: "llms", color: "#EC4899" },
      { name: "LLM Integrations", icon: "llms", color: "#22D3EE" }
    ]
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: "git", color: "#EF4444" },
      { name: "GitHub", icon: "github", color: "#FFFFFF" },
      { name: "Postman", icon: "postman", color: "#FF6C37" },
      { name: "PNPM", icon: "pnpm", color: "#F9AD14" },
      { name: "TurboRepo", icon: "turborepo", color: "#EF4444" }
    ]
  },
  {
    title: "Libraries & Frameworks",
    skills: [
      { name: "TanStack", icon: "tanstack", color: "#FF4154" },
      { name: "Zod", icon: "zod", color: "#3068B2" },
      { name: "Scikit-learn", icon: "scikitlearn", color: "#F7931E" },
      { name: "Pandas", icon: "pandas", color: "#150458" },
      { name: "NumPy", icon: "numpy", color: "#013243" },
      { name: "NLTK", icon: "nltk", color: "#008080" },
      { name: "Matplotlib", icon: "matplotlib", color: "#11557c" },
      { name: "Seaborn", icon: "seaborn", color: "#4c72b0" }
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-7xl mx-auto border-t border-black/5 dark:border-white/5 relative">
      <div className="text-center space-y-4 mb-16">
        <h2 className="text-4xl sm:text-5xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight">
          &lt; <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">Tech Stack</span> /&gt;
        </h2>
        <p className="text-slate-500 dark:text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
          Professional tools and programming environments grouped by domain layers.
        </p>
      </div>

      <motion.div
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.08 }
          }
        }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        {TECH_CATEGORIES.map((category, index) => {
          const isLeft = index % 2 === 0;
          return (
            <motion.div
              key={category.title}
              variants={{
                hidden: { x: isLeft ? -70 : 70, opacity: 0 },
                show: { x: 0, opacity: 1, transition: { type: "spring", stiffness: 70, damping: 14 } }
              }}
              className="glass p-6 rounded-2xl border border-black/5 dark:border-white/5 space-y-6 hover:border-cyan-500/20 hover:shadow-[0_8px_30px_rgba(0,247,255,0.02)] transition-all duration-300 relative overflow-hidden group/cat"
            >
              {/* Decorative category background glow */}
              <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/[0.01] to-violet-500/[0.01] opacity-0 group-hover/cat:opacity-100 transition-opacity pointer-events-none" />

              <h3 className="text-base font-bold font-heading text-slate-800 dark:text-white border-b border-black/5 dark:border-white/5 pb-2.5 flex justify-between items-center relative z-10">
                <span>{category.title}</span>
                <span className="text-cyan-600 dark:text-cyan-400/50 font-mono text-[10px] font-normal">&lt;{category.skills.length}&gt;</span>
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 relative z-10">
                {category.skills.map((skill) => {
                  const Icon = TechIcons[skill.icon] || (() => <Code2 size={16} />);
                  return (
                    <motion.div
                      key={skill.name}
                      whileHover={{ y: -6, scale: 1.05, rotate: 1.5 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 350, damping: 12 }}
                      className="skill-card p-3 bg-slate-50 dark:bg-black/40 rounded-xl border border-black/5 dark:border-white/[0.03] flex flex-col items-center justify-center text-center transition-all duration-300 group cursor-default"
                      style={{
                        '--skill-color': skill.color,
                      } as React.CSSProperties}
                    >
                      <div className="mb-2.5 transition-transform group-hover:scale-110" style={{ color: skill.color }}>
                        <Icon />
                      </div>
                      <span className="text-xs text-slate-700 dark:text-gray-300 font-semibold group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
