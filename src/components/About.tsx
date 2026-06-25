"use client";

import React from 'react';
import { Shield, Zap, Database, Brain } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: <Database className="text-cyan-500" size={24} />,
      title: "Full-Stack Specialist",
      desc: "Interactive frontends in React & Next.js integrated with robust Spring Boot & Node.js backends."
    },
    {
      icon: <Zap className="text-amber-500" size={24} />,
      title: "High Performance",
      desc: "Event-driven architecture leveraging Apache Kafka for real-time messaging."
    },
    {
      icon: <Shield className="text-emerald-505" size={24} />,
      title: "Cloud & Devops",
      desc: "Containerized deployment pipelines using Docker, Kubernetes, and GCP."
    },
    {
      icon: <Brain className="text-violet-500" size={24} />,
      title: "AI Integration",
      desc: "LLM workflow automation and context-aware systems engineering."
    }
  ];

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto border-t border-black/5 dark:border-white/5 relative">
      <div className="grid md:grid-cols-3 gap-8 items-start">
        <div className="space-y-4">
          <h3 className="text-xs uppercase font-bold text-cyan-600 dark:text-cyan-400 tracking-wider">About Me</h3>
          <h2 className="text-3xl font-heading font-extrabold text-slate-900 dark:text-white">
            Engineering High Availability Systems
          </h2>
          <p className="text-sm text-slate-650 dark:text-gray-400 leading-relaxed">
            I am a software engineer focused on building resilient full-stack applications and distributed systems. From frontend user experiences to database optimization and cloud deployments, I aim to write clean, type-safe, and self-documenting code.
          </p>
        </div>
        <div className="md:col-span-2 grid sm:grid-cols-2 gap-6">
          {highlights.map((h, i) => (
            <div key={i} className="glass p-5 rounded-2xl border border-black/5 dark:border-white/5 hover:border-cyan-500/20 transition-all duration-300">
              <div className="mb-3 w-fit p-3 rounded-xl bg-slate-100 dark:bg-white/[0.02]">
                {h.icon}
              </div>
              <h4 className="text-base font-bold text-slate-800 dark:text-white mb-1.5">{h.title}</h4>
              <p className="text-xs text-slate-500 dark:text-gray-400 leading-relaxed">{h.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
