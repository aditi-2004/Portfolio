"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Menu, X, Sun, Moon, ExternalLink } from 'lucide-react';

interface NavbarProps {
  theme: 'dark' | 'light';
  setTheme: React.Dispatch<React.SetStateAction<'dark' | 'light'>>;
}

export default function Navbar({ theme, setTheme }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = ['About', 'Skills', 'Experience', 'Projects', 'Contact'];

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    setTimeout(() => {
      const element = document.getElementById(targetId.toLowerCase());
      if (element) {
        const offset = 80; // height of fixed navbar
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 250);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav border-b border-black/5 dark:border-white/5 bg-white/70 dark:bg-black/40 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="h-10 w-10 rounded-xl bg-accent-gradient flex items-center justify-center shadow-lg shadow-brand-accent/10">
            <Code2 size={20} className="text-black font-bold" />
          </div>
          <div>
            <span className="font-heading text-lg sm:text-xl font-bold tracking-tight text-accent-gradient block">
              ADITI GOEL
            </span>
            <span className="text-[10px] text-slate-500 dark:text-gray-400 font-semibold tracking-widest uppercase block -mt-1">
              Software Engineer
            </span>
          </div>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={(e) => handleScroll(e, item)}
              className="text-sm font-medium text-slate-600 dark:text-gray-300 hover:text-brand-accent transition-colors relative group py-2"
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-accent transition-all group-hover:w-full"></span>
            </a>
          ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-accent-bg hover:bg-brand-accent/20 text-brand-accent border border-brand-accent-border px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            Resume <ExternalLink size={12} />
          </a>
          <button
            onClick={toggleTheme}
            id="theme-toggle-desktop"
            className="p-2 rounded-xl bg-slate-100 dark:bg-white/[0.03] border border-black/5 dark:border-white/10 text-slate-600 dark:text-gray-300 hover:text-brand-accent cursor-pointer transition-colors"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>

        {/* Mobile Menu Button & Theme Toggle */}
        <div className="flex md:hidden items-center gap-4">
          <button
            onClick={toggleTheme}
            id="theme-toggle-mobile"
            className="p-2 rounded-xl bg-slate-100 dark:bg-white/[0.03] border border-black/5 dark:border-white/10 text-slate-600 dark:text-gray-300 hover:text-brand-accent cursor-pointer transition-colors"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(prev => !prev)}
            className="p-2 text-slate-700 dark:text-gray-300 hover:text-brand-accent transition-colors"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-black/5 dark:border-white/5 bg-white/95 dark:bg-black/95 backdrop-blur-lg overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => handleScroll(e, item)}
                  className="text-base font-semibold text-slate-800 dark:text-gray-200 hover:text-brand-accent transition-colors py-2"
                >
                  {item}
                </a>
              ))}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-fit bg-brand-accent-bg hover:bg-brand-accent/20 text-brand-accent border border-brand-accent-border px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 cursor-pointer mt-2"
              >
                Resume <ExternalLink size={14} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
