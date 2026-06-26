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
      "Engineered and maintained Spring Boot REST microservices with Service Discovery, API Gateway, and Circuit Breaker patterns for enterprise-grade products.",
      "Containerized backend workloads using Docker and deployed to GCP cloud architectures, ensuring smooth pipeline releases.",
      "Developed responsive React.js interfaces and modular Tailwind CSS components, driving full-stack features from databases to clients.",
      "Evaluated and integrated LLM workflows and AI-assisted automation pipelines to enhance internal tooling efficiency."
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
    details: "A Computer Science and Engineering student with a strong interest in Full-Stack Development, Artificial Intelligence, and Machine Learning. I enjoy building scalable web applications, exploring emerging technologies, and solving real-world problems through technology. I am passionate about continuous learning, innovation, and collaborating on impactful projects that enhance my technical and problem-solving skills."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 max-w-7xl mx-auto border-t border-black/5 dark:border-white/5 relative">
      <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">

        {/* Work History */}
        <div className="space-y-8">
          <h3 className="text-xl font-bold font-heading text-slate-800 dark:text-white flex items-center gap-2 mb-6">
            <Briefcase size={20} className="text-brand-accent" /> Work History
          </h3>
          <div className="ml-4 sm:ml-0 pl-6 border-l border-brand-accent-border space-y-8">
            {EXPERIENCE.map((exp, idx) => (
              <div key={idx} className="glass p-6 rounded-2xl relative">
                <span className="absolute -left-[35px] top-7 h-4.5 w-4.5 rounded-full bg-slate-50 dark:bg-[#030208] border-2 border-brand-accent flex items-center justify-center shadow-lg">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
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
                    <p className="text-brand-accent text-xs font-semibold">{exp.company}</p>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-brand-accent-bg text-brand-accent border border-brand-accent-border">
                    {exp.period}
                  </span>
                </div>
                <ul className="text-xs text-slate-600 dark:text-gray-300 list-disc pl-4 space-y-2 mt-4 leading-relaxed">
                  {exp.bullets.map((b, bIdx) => <li key={bIdx}>{b}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="space-y-8">
          <h3 className="text-xl font-bold font-heading text-slate-800 dark:text-white flex items-center gap-2 mb-6">
            <BookOpen size={20} className="text-brand-accent" /> Education
          </h3>
          <div className="ml-4 sm:ml-0 pl-6 border-l border-brand-accent-border space-y-8">
            {EDUCATION.map((edu, idx) => (
              <div key={idx} className="glass p-6 rounded-2xl relative">
                <span className="absolute -left-[35px] top-7 h-4.5 w-4.5 rounded-full bg-slate-50 dark:bg-[#030208] border-2 border-brand-accent flex items-center justify-center shadow-lg">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
                </span>
                <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-2">
                  <div>
                    <h4 className="text-base font-bold text-slate-800 dark:text-white">{edu.degree}</h4>
                    <p className="text-brand-accent text-xs font-semibold">{edu.school}</p>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-brand-accent-bg text-brand-accent border border-brand-accent-border">
                    {edu.period}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-gray-300 mt-4 leading-relaxed">{edu.details}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
