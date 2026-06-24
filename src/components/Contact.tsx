"use client";

import React, { useState } from 'react';
import { Mail, Phone, Code2, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './TechIcons';

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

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

  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto border-t border-black/5 dark:border-white/5 relative">
      <div className="text-center space-y-4 mb-16">
        <h2 className="text-4xl sm:text-5xl font-heading font-extrabold text-slate-900 dark:text-white">
          &lt; <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent font-bold">Contact</span> /&gt;
        </h2>
        <p className="text-cyan-600 dark:text-cyan-400 font-semibold text-sm">Let's collaborate!</p>
        <p className="text-xs text-slate-500 dark:text-gray-450 max-w-xs mx-auto">Contact me to discuss your software engineering needs or just to say hello. 😉</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center max-w-4xl mx-auto">
        
        {/* Animated Circular Float Section */}
        <div className="relative h-[300px] flex items-center justify-center overflow-hidden">
          {/* Dashed outer orbital ring */}
          <div className="absolute w-[220px] h-[220px] rounded-full border border-dashed border-cyan-500/30 animate-[spin_30s_linear_infinite]" />
          
          {/* Orbital Floating Icons */}
          <div className="absolute w-[220px] h-[220px] animate-[spin_20s_linear_infinite] pointer-events-none">
            {/* Mail */}
            <a href="mailto:aditi2914.goel@gmail.com" className="absolute -top-3 left-[95px] p-2 bg-slate-50 dark:bg-black border border-black/10 dark:border-white/10 rounded-full text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-white pointer-events-auto transform hover:scale-115 transition-transform shadow-lg shadow-cyan-500/10">
              <Mail size={16} />
            </a>
            {/* Phone */}
            <a href="tel:+918708881483" className="absolute top-[85px] -right-3 p-2 bg-slate-50 dark:bg-black border border-black/10 dark:border-white/10 rounded-full text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-white pointer-events-auto transform hover:scale-115 transition-transform shadow-lg shadow-cyan-500/10">
              <Phone size={16} />
            </a>
            {/* LinkedIn */}
            <a href="https://linkedin.com/in/aditi-goel-47913628b" target="_blank" rel="noreferrer" className="absolute -bottom-3 left-[95px] p-2 bg-slate-50 dark:bg-black border border-black/10 dark:border-white/10 rounded-full text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-white pointer-events-auto transform hover:scale-115 transition-transform shadow-lg shadow-cyan-500/10">
              <LinkedinIcon size={16} />
            </a>
            {/* GitHub */}
            <a href="https://github.com/aditi-2004" target="_blank" rel="noreferrer" className="absolute top-[85px] -left-3 p-2 bg-slate-50 dark:bg-black border border-black/10 dark:border-white/10 rounded-full text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-white pointer-events-auto transform hover:scale-115 transition-transform shadow-lg shadow-cyan-500/10">
              <GithubIcon size={16} />
            </a>
          </div>

          {/* Central Animated Shape */}
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-cyan-400 to-violet-500 flex items-center justify-center shadow-2xl relative group">
            <div className="absolute inset-0.5 rounded-full bg-white dark:bg-[#030208] flex items-center justify-center">
              <Code2 size={24} className="text-cyan-600 dark:text-cyan-400 group-hover:scale-110 transition-transform" />
            </div>
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-400 to-violet-500 filter blur-md opacity-40 group-hover:opacity-75 transition-opacity" />
          </div>
        </div>

        {/* Form Side */}
        <div className="glass p-6 rounded-2xl border border-black/5 dark:border-white/5 space-y-4">
          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-500 dark:text-gray-400 tracking-widest block mb-1">Name</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleFormChange}
                className="w-full px-3 py-2 bg-slate-100 dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:border-cyan-400 text-xs"
                placeholder="Enter your Name"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-500 dark:text-gray-400 tracking-widest block mb-1">Email</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleFormChange}
                className="w-full px-3 py-2 bg-slate-100 dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:border-cyan-400 text-xs"
                placeholder="example@gmail.com"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-500 dark:text-gray-400 tracking-widest block mb-1 font-mono">Message</label>
              <textarea
                name="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleFormChange}
                className="w-full px-3 py-2 bg-slate-100 dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:border-cyan-400 text-xs resize-none"
                placeholder="Enter your Message"
              />
            </div>
            <button
              type="submit"
              disabled={formSubmitted}
              className="w-full py-3 bg-cyan-400 hover:bg-cyan-500 disabled:bg-emerald-500 text-black rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-lg hover:shadow-cyan-400/10 cursor-pointer"
            >
              {formSubmitted ? "Submitted Successfully! ✓" : <>Submit <Send size={12} /></>}
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
