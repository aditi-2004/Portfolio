"use client";

import React from 'react';
import { Briefcase, BookOpen } from 'lucide-react';

const EXPERIENCE = [
  {
    role: "Software Engineer Intern",
    company: "Digimantra Labs",
    period: "Dec 2025 – June 2026",
    status: "Completed",
    location: "Punjab, India",
    bullets: [
      "Engineered and maintained RESTful microservices in Java and Spring Boot across 2 enterprise products, supporting core business workflows through modular service boundaries.",
      "Integrated Circuit Breaker, Eureka Service Discovery, and API Gateway patterns to strengthen service resilience and routing efficiency.",
      "Containerized multiple backend workloads using Docker and supported deployments on GCP, streamlining release consistency across environments.",
      "Delivered features across database operations, backend APIs, and React.js interfaces, contributing to multiple release cycles within an agile team.",
      "Created reusable UI components using React.js and Tailwind CSS, reducing duplication and improving consistency across application screens.",
      "Evaluated LLM-driven automation workflows and AI-assisted tooling to support internal productivity initiatives."
    ],
    tags: ["Java", "Spring Boot", "GCP", "Docker", "React.js", "Microservices", "AI/LLM"]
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

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 max-w-7xl mx-auto border-t border-black/5 dark:border-white/5 relative">
      <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        
        {/* Work History */}
        <div className="space-y-8">
          <h3 className="text-xl font-bold font-heading text-slate-800 dark:text-white flex items-center gap-2 mb-6">
            <Briefcase size={20} className="text-cyan-600 dark:text-cyan-400" /> Work History
          </h3>
          <div className="pl-6 border-l border-cyan-550/20 dark:border-cyan-500/20 space-y-8">
            {EXPERIENCE.map((exp, idx) => (
              <div key={idx} className="glass p-6 rounded-2xl relative">
                <span className="absolute -left-[35px] top-7 h-4.5 w-4.5 rounded-full bg-slate-50 dark:bg-[#030208] border-2 border-cyan-500 dark:border-cyan-400 flex items-center justify-center shadow-lg">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-550 dark:bg-cyan-400" />
                </span>
                <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-2">
                  <div>
                    <h4 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2">
                      {exp.role}
                      {exp.status && (
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-200 dark:bg-white/10 text-slate-500 dark:text-gray-400 border border-black/5 dark:border-white/5">
                          {exp.status}
                        </span>
                      )}
                    </h4>
                    <p className="text-cyan-600 dark:text-cyan-400 text-xs font-semibold">{exp.company}</p>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-cyan-600/10 dark:bg-cyan-400/10 text-cyan-600 dark:text-cyan-400 border border-cyan-600/20 dark:border-cyan-400/20">
                    {exp.period}
                  </span>
                </div>
                <ul className="text-xs text-slate-600 dark:text-gray-450 list-disc pl-4 space-y-2 mt-4 leading-relaxed">
                  {exp.bullets.map((b, bIdx) => <li key={bIdx}>{b}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="space-y-8">
          <h3 className="text-xl font-bold font-heading text-slate-800 dark:text-white flex items-center gap-2 mb-6">
            <BookOpen size={20} className="text-violet-600 dark:text-violet-400" /> Education
          </h3>
          <div className="pl-6 border-l border-violet-550/20 dark:border-violet-500/20 space-y-8">
            {EDUCATION.map((edu, idx) => (
              <div key={idx} className="glass p-6 rounded-2xl relative">
                <span className="absolute -left-[35px] top-7 h-4.5 w-4.5 rounded-full bg-slate-50 dark:bg-[#030208] border-2 border-violet-500 dark:border-violet-400 flex items-center justify-center shadow-lg">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-550 dark:bg-violet-400" />
                </span>
                <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-2">
                  <div>
                    <h4 className="text-base font-bold text-slate-800 dark:text-white">{edu.degree}</h4>
                    <p className="text-violet-600 dark:text-violet-400 text-xs font-semibold">{edu.school}</p>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-violet-600/10 dark:bg-violet-400/10 text-violet-650 dark:text-violet-400 border border-violet-600/20 dark:border-violet-400/20">
                    {edu.period}
                  </span>
                </div>
                <p className="text-xs text-slate-650 dark:text-gray-400 mt-4 leading-relaxed">{edu.details}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
