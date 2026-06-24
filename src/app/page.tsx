"use client";

import React, { useState, useEffect } from 'react';
import CustomCursor from '../components/CustomCursor';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Contact from '../components/Contact';

export default function Home() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light' | null;
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030208] text-slate-800 dark:text-slate-200 transition-colors duration-300 relative bg-grid-pattern selection:bg-cyan-400 selection:text-black">
      <CustomCursor />
      <Navbar theme={theme} setTheme={setTheme} />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      
      {/* Footer */}
      <footer className="border-t border-black/5 dark:border-white/5 py-8 text-center text-[10px] text-slate-500 dark:text-gray-500 bg-slate-100 dark:bg-[#04030a]">
        <p>&copy; {new Date().getFullYear()} Aditi Goel. All rights reserved.</p>
        <p className="mt-2 text-cyan-600 dark:text-cyan-500/50 font-mono">Designed with Next.js, Tailwind &amp; Framer Motion</p>
      </footer>
    </div>
  );
}
