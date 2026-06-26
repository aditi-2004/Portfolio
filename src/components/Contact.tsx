"use client";

import React, { useState } from 'react';
import { Mail, Phone, Send, Copy, Check, MapPin } from 'lucide-react';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [copiedType, setCopiedType] = useState<'email' | 'phone' | null>(null);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const copyToClipboard = (text: string, type: 'email' | 'phone') => {
    if (typeof window === 'undefined') return;
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => {
      setCopiedType(null);
    }, 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setStatus('loading');
      setTimeout(() => {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => {
          setStatus('idle');
        }, 3000);
      }, 2000);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto border-t border-black/5 dark:border-white/5 relative">
      <div className="text-center space-y-4 mb-16">
        <h2 className="text-4xl sm:text-5xl font-heading font-extrabold text-slate-900 dark:text-white">
          &lt; <span className="text-accent-gradient font-bold">Contact</span> /&gt;
        </h2>
        <p className="text-brand-accent font-semibold text-sm">Let's collaborate!</p>
        <p className="text-xs text-slate-500 dark:text-gray-450 max-w-xs mx-auto font-mono">Let's build something unique &amp; creative.</p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 max-w-6xl mx-auto items-stretch">
        
        {/* Left Side: Connection & Location Hub */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="glass p-6 sm:p-8 rounded-2xl border border-black/5 dark:border-white/5 flex flex-col justify-between gap-6 shadow-xl h-full">
            
            {/* Header info */}
            <div className="space-y-3 text-left">
              <span className="text-[10px] tracking-widest uppercase font-bold text-brand-accent font-mono block">Connect Hub</span>
              <h3 className="text-xl sm:text-2xl font-heading font-extrabold text-slate-800 dark:text-white">Let's build something together</h3>
              <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed">
                I am open to software engineering internships, full-time SDE roles, and full-stack positions. Get in touch via email or submit a form query!
              </p>
            </div>

            {/* Channels */}
            <div className="space-y-4">
              {/* Email channel */}
              <div className="flex items-center justify-between p-3.5 bg-slate-100/50 dark:bg-white/[0.02] border border-black/5 dark:border-white/[0.03] rounded-xl hover:border-brand-accent-border transition-all duration-300">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-brand-accent-bg rounded-lg text-brand-accent">
                    <Mail size={16} />
                  </div>
                  <div>
                    <span className="text-[8px] uppercase tracking-wider text-slate-400 dark:text-gray-500 font-bold block">Email</span>
                    <a href="mailto:aditi2914.goel@gmail.com" className="text-xs font-semibold text-slate-800 dark:text-white hover:text-brand-accent transition-colors">
                      aditi2914.goel@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard('aditi2914.goel@gmail.com', 'email')}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 dark:text-gray-400 hover:text-brand-accent rounded-md cursor-pointer transition-colors"
                  title="Copy email"
                >
                  {copiedType === 'email' ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                </button>
              </div>

              {/* Phone channel */}
              <div className="flex items-center justify-between p-3.5 bg-slate-100/50 dark:bg-white/[0.02] border border-black/5 dark:border-white/[0.03] rounded-xl hover:border-brand-accent-border transition-all duration-300">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-brand-accent-bg rounded-lg text-brand-accent">
                    <Phone size={16} />
                  </div>
                  <div>
                    <span className="text-[8px] uppercase tracking-wider text-slate-400 dark:text-gray-500 font-bold block">Phone</span>
                    <a href="tel:+918708881483" className="text-xs font-semibold text-slate-800 dark:text-white hover:text-brand-accent transition-colors">
                      +91 87088 81483
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard('+918708881483', 'phone')}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 dark:text-gray-400 hover:text-brand-accent rounded-md cursor-pointer transition-colors"
                  title="Copy phone"
                >
                  {copiedType === 'phone' ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                </button>
              </div>
            </div>

            {/* Office availability locations */}
            <div className="p-4 bg-slate-100/50 dark:bg-white/[0.02] border border-black/5 dark:border-white/[0.03] rounded-xl space-y-3">
              <span className="text-[9px] uppercase tracking-wider text-slate-400 dark:text-gray-500 font-extrabold flex items-center gap-1 font-mono">
                <MapPin size={10} className="text-brand-accent" /> Available Locations
              </span>
              <div className="flex flex-wrap gap-2">
                {['Mohali', 'Chandigarh', 'Gurgaon', 'Bengaluru', 'Delhi'].map((loc) => (
                  <span
                    key={loc}
                    className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-brand-accent-bg text-brand-accent border border-brand-accent-border shadow-sm shadow-brand-accent/5 hover:scale-105 transition-transform duration-200"
                  >
                    {loc}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Right Side: Form Card */}
        <div className="lg:col-span-7 flex">
          <div className="glass p-8 rounded-2xl border border-black/5 dark:border-white/5 flex flex-col justify-center w-full h-full shadow-xl">
            <form onSubmit={handleFormSubmit} className="space-y-5">
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-500 dark:text-gray-400 tracking-widest block mb-1.5 font-mono">Your Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  disabled={status !== 'idle'}
                  value={formData.name}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 bg-slate-100/50 dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent text-xs disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  placeholder="Enter your Name"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-500 dark:text-gray-400 tracking-widest block mb-1.5 font-mono">Email Address</label>
                <input
                  type="email"
                  name="email"
                  required
                  disabled={status !== 'idle'}
                  value={formData.email}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 bg-slate-100/50 dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent text-xs disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  placeholder="example@gmail.com"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-500 dark:text-gray-400 tracking-widest block mb-1.5 font-mono">Message</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  disabled={status !== 'idle'}
                  value={formData.message}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 bg-slate-100/50 dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent text-xs resize-none disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  placeholder="Tell me about your project or message..."
                />
              </div>
              
              <button
                type="submit"
                disabled={status !== 'idle'}
                className={`w-full py-3.5 text-black rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-lg cursor-pointer ${
                  status === 'loading'
                    ? 'bg-brand-accent/80 cursor-wait'
                    : status === 'success'
                    ? 'bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                    : 'bg-brand-accent hover:bg-brand-accent-hover hover:shadow-brand-accent/10'
                }`}
              >
                {status === 'loading' && (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-black" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Sending Message...
                  </>
                )}
                {status === 'success' && <>Message Sent Successfully! ✓</>}
                {status === 'idle' && <>Send Message <Send size={12} /></>}
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
}
