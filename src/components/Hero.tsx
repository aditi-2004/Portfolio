"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Cpu, Mail } from 'lucide-react';

const MockIDETerminal = () => {
  return (
    <div className="w-full h-full rounded-2xl p-4 overflow-hidden relative border border-black/5 dark:border-white/5 flex flex-col bg-slate-50/90 dark:bg-black/60 font-mono text-[10px] text-left select-none leading-relaxed shadow-lg">
      <div className="flex items-center gap-1.5 pb-2.5 border-b border-black/5 dark:border-white/5 mb-3">
        <div className="w-2 h-2 rounded-full bg-red-500/80" />
        <div className="w-2 h-2 rounded-full bg-yellow-500/80" />
        <div className="w-2 h-2 rounded-full bg-green-500/80" />
        <span className="text-[9px] text-slate-400 dark:text-gray-500 ml-2">aditi-service.java</span>
      </div>
      <div className="space-y-1.5 overflow-y-auto pr-1 flex-1 text-slate-600 dark:text-gray-400">
        <p className="text-violet-600 dark:text-cyan-400">@RestController</p>
        <p className="text-violet-600 dark:text-cyan-400">@RequestMapping(<span className="text-cyan-600 dark:text-violet-400">"/api/v1"</span>)</p>
        <p><span className="text-blue-600 dark:text-blue-400">public class</span> <span className="text-amber-600 dark:text-yellow-350">PortfolioController</span> &#123;</p>
        <p className="pl-4 text-violet-600 dark:text-cyan-400">@GetMapping(<span className="text-cyan-600 dark:text-violet-400">"/status"</span>)</p>
        <p className="pl-4"><span className="text-blue-600 dark:text-blue-400">public</span> ResponseEntity&lt;Map&gt; getStatus() &#123;</p>
        <p className="pl-8 text-blue-600 dark:text-blue-400">return <span className="text-slate-700 dark:text-gray-300">ResponseEntity.ok(Map.of(</span></p>
        <p className="pl-12"><span className="text-cyan-600 dark:text-violet-400">"status"</span>, <span className="text-emerald-600 dark:text-emerald-450">"ACTIVE"</span>,</p>
        <p className="pl-12"><span className="text-cyan-600 dark:text-violet-400">"role"</span>, <span className="text-emerald-600 dark:text-emerald-450">"SDE_INTERN"</span>,</p>
        <p className="pl-12"><span className="text-cyan-600 dark:text-violet-400">"location"</span>, <span className="text-emerald-600 dark:text-emerald-450">"DIGIMANTRA"</span></p>
        <p className="pl-8 text-slate-700 dark:text-gray-300">));</p>
        <p className="pl-4">&#125;</p>
        <p>&#125;</p>
      </div>
      <div className="pt-2 border-t border-black/5 dark:border-white/5 mt-2 flex justify-between text-slate-400 dark:text-gray-500 text-[8px]">
        <span>UTF-8</span>
        <span>Java 21</span>
      </div>
    </div>
  );
};

export default function Hero() {
  return (
    <section id="about" className="pt-36 pb-24 px-6 max-w-7xl mx-auto min-h-screen flex flex-col justify-center relative">
      <div className="grid md:grid-cols-12 gap-12 items-center">
        
        {/* Text Area */}
        <div className="md:col-span-7 space-y-6 z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-600/10 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 dark:border-cyan-800/40 text-xs font-semibold">
            <Terminal size={14} className="animate-pulse" /> Available for SDE Roles &amp; Internships
          </div>

          <h1 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Hi, I'm <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">Aditi Goel</span>
          </h1>

          <h2 className="text-lg sm:text-2xl font-medium text-cyan-600 dark:text-cyan-400 font-heading flex items-center gap-2">
            <Cpu size={20} className="text-cyan-600 dark:text-cyan-400" /> Backend-Focused Software Engineer
          </h2>

          <p className="text-slate-600 dark:text-gray-400 leading-relaxed max-w-xl text-base sm:text-lg">
            I design resilient backend services, distributed systems, and type-safe frontends. Experienced in enterprise Spring Boot frameworks, Kafka queues, Dockerized setups, GCP deployments, and responsive React modules.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="bg-cyan-500 dark:bg-cyan-400 hover:bg-cyan-600 dark:hover:bg-cyan-500 text-black px-6 py-3.5 rounded-xl font-bold transition-all hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] shadow-lg"
            >
              View My Projects
            </a>

            <a
              href="mailto:aditi2914.goel@gmail.com"
              className="glass hover:bg-black/5 dark:hover:bg-white/5 border border-black/10 dark:border-white/10 px-6 py-3.5 rounded-xl font-semibold transition-colors flex items-center gap-2 text-slate-800 dark:text-white"
            >
              Contact Me <Mail size={16} />
            </a>
          </div>
        </div>

        {/* Profile/Terminal Box */}
        <div className="md:col-span-5 flex justify-center w-full z-10 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-gradient-to-tr from-cyan-500/10 to-violet-500/10 filter blur-3xl z-0" />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 w-full max-w-[360px] aspect-square rounded-3xl overflow-hidden glass border border-black/10 dark:border-white/10 shadow-2xl flex items-center justify-center p-4"
          >
            <div className="w-full h-full rounded-2xl overflow-hidden relative border border-black/5 dark:border-white/5 flex items-center justify-center">
              <MockIDETerminal />
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
