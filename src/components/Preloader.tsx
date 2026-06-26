"use client";

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

const LOADER_MESSAGES = [
  "Initializing quantum matrix...",
  "Loading interface assets...",
  "Preparing layout engines...",
  "Styling full-stack configurations...",
  "Calibrating system aesthetics...",
  "Deploying portfolio deck...",
  "Decryption complete."
];

const GLYPHS = ['AI', 'LLMS', 'NLP', 'ML', 'DATA-SCIENCE', 'PYTHON', 'JAVA', 'GCP', 'SDE', 'API', 'HTML', 'CSS', 'JS'];

interface CodeNode {
  angle: number;
  radius: number;
  z: number;
  speed: number;
  char: string;
  hue: number;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [statusIdx, setStatusIdx] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Mouse move 3D tilt tracking
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX - innerWidth / 2) / (innerWidth / 2); // -1 to 1
      const y = (e.clientY - innerHeight / 2) / (innerHeight / 2); // -1 to 1
      setTilt({ x: x * 18, y: y * -18 }); // Max 18 degrees rotation
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Status message update speed
  useEffect(() => {
    const messageInterval = setInterval(() => {
      setStatusIdx((prev) => (prev < LOADER_MESSAGES.length - 1 ? prev + 1 : prev));
    }, 400);

    return () => clearInterval(messageInterval);
  }, []);

  // Progress counter speed
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 400);
          return 100;
        }
        return prev + 1;
      });
    }, 20);

    return () => clearInterval(timer);
  }, [onComplete]);

  // 3D Canvas Cyber Vortex Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Initialize 3D Code Nodes
    const numNodes = 140;
    const nodes: CodeNode[] = [];
    const maxDepth = 800;
    const focalLength = 300;

    for (let i = 0; i < numNodes; i++) {
      nodes.push({
        angle: Math.random() * Math.PI * 2,
        radius: Math.random() * 120 + 70, // Ring radius offset
        z: Math.random() * maxDepth,      // Depth spread
        speed: Math.random() * 2.5 + 2.0,   // Flying speed forward
        char: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
        hue: 155 + Math.random() * 30      // Teal to Emerald spectrum
      });
    }

    let time = 0;

    // Canvas animation loop
    const draw = () => {
      if (!ctx || !canvas) return;

      // Dark background with trailing trace
      ctx.fillStyle = 'rgba(3, 2, 8, 0.28)';
      ctx.fillRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      time += 0.05;

      // Camera parallax offsets based on mouse tilt coordinates
      // Since tilt is state, we query the state via ref or directly since canvas loop binds it
      const camOffsetX = tilt.x * -3.5;
      const camOffsetY = tilt.y * 3.5;

      // 1. Draw structural wireframe guidelines (Swirling grid rings)
      const numRings = 5;
      for (let r = 0; r < numRings; r++) {
        // Base ring depth offsets moving forward
        const ringZ = ((r * (maxDepth / numRings) - time * 65) % maxDepth + maxDepth) % maxDepth;
        if (ringZ <= 0) continue;

        const scale = focalLength / ringZ;
        const radius = 130 * scale; // base size
        const opacity = Math.max(0, (1 - ringZ / maxDepth) * 0.12);

        // Grid circle
        ctx.strokeStyle = `hsla(170, 85%, 55%, ${opacity})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(centerX + camOffsetX * scale, centerY + camOffsetY * scale, radius, 0, Math.PI * 2);
        ctx.stroke();

        // Crosshair rays connecting coordinates
        ctx.strokeStyle = `hsla(170, 85%, 55%, ${opacity * 0.2})`;
        ctx.beginPath();
        ctx.moveTo(centerX + (camOffsetX - 20) * scale, centerY + camOffsetY * scale);
        ctx.lineTo(centerX + (camOffsetX + 20) * scale, centerY + camOffsetY * scale);
        ctx.moveTo(centerX + camOffsetX * scale, centerY + (camOffsetY - 20) * scale);
        ctx.lineTo(centerX + camOffsetX * scale, centerY + (camOffsetY + 20) * scale);
        ctx.stroke();
      }

      // 2. Draw Code Nodes (gliding uppercase symbols)
      nodes.forEach((node) => {
        // Shift Z coordinate forward
        node.z -= node.speed;
        // Swirl around Z-axis
        node.angle += 0.0065;

        // Reset once past camera
        if (node.z <= 0) {
          node.z = maxDepth;
          node.angle = Math.random() * Math.PI * 2;
          node.radius = Math.random() * 120 + 70;
          node.char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }

        // Project coordinate math
        const x = Math.cos(node.angle) * node.radius;
        const y = Math.sin(node.angle) * node.radius;

        const camX = x + camOffsetX;
        const camY = y + camOffsetY;
        const camZ = node.z;

        const scale = focalLength / camZ;
        const screenX = centerX + camX * scale;
        const screenY = centerY + camY * scale;

        // Boundaries clip
        if (screenX < 0 || screenX > width || screenY < 0 || screenY > height) return;

        // Depth fog opacity
        const opacity = Math.max(0, (1 - camZ / maxDepth) * 0.9);
        const fontSize = Math.max(4.5, 12.5 * scale); // Grows larger as it approaches

        // Draw glyph
        ctx.fillStyle = `hsla(${node.hue}, 90%, 55%, ${opacity})`;
        ctx.font = `bold ${fontSize}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(node.char, screenX, screenY);
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [tilt]); // Binds tilt so that mouse movements rotate camera coordinates instantly

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#030208] text-white select-none overflow-hidden"
    >
      {/* 3D Wavy Particle Canvas background */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* Central Content */}
      <div className="z-10 text-center px-4 max-w-xl mx-auto flex flex-col items-center justify-center h-full relative">

        {/* Parallax Container */}
        <div
          className="relative flex flex-col font-heading select-none w-full max-w-sm sm:max-w-md md:max-w-lg"
          style={{
            transform: `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
            transformStyle: "preserve-3d",
            transition: 'transform 0.1s ease-out'
          }}
        >
          {/* Background Glow behind text */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-teal-500/10 rounded-full filter blur-2xl pointer-events-none"
            style={{ transform: "translateZ(-20px)" }}
          />

          {/* LET'S BUILD */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight text-white leading-[0.95] text-left"
            style={{ transform: "translateZ(30px)" }}
          >
            Let's Build
          </motion.div>

          {/* Arrow and TOGETHER Row */}
          <div className="flex items-center justify-between w-full mt-3 pr-2 sm:pr-4">
            {/* Arrow icon matching the reference */}
            <motion.span
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.6 }}
              className="text-4xl sm:text-6xl md:text-7xl text-amber-500 font-extrabold select-none pl-2"
              style={{ transform: "translateZ(15px)" }}
            >
              ↘
            </motion.span>

            {/* TOGETHER */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
              className="text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent leading-[0.95] text-right"
              style={{ transform: "translateZ(45px)" }}
            >
              Together
            </motion.div>
          </div>
        </div>

        {/* Progress details container */}
        <div
          className="mt-12 space-y-3.5 w-full max-w-[200px]"
          style={{
            transform: `perspective(1000px) rotateX(${tilt.y * 0.5}deg) rotateY(${tilt.x * 0.5}deg)`,
            transformStyle: "preserve-3d",
            transition: 'transform 0.1s ease-out'
          }}
        >
          <div className="font-mono text-[9px] text-slate-400 tracking-widest uppercase" style={{ transform: "translateZ(10px)" }}>
            SYSTEM_LOAD: <span className="font-bold text-teal-400">{progress}%</span>
          </div>

          {/* Progress bar */}
          <div className="w-full h-[2px] bg-white/5 rounded-full overflow-hidden relative border border-white/[0.02]" style={{ transform: "translateZ(15px)" }}>
            <div
              className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-teal-500 to-emerald-400 shadow-[0_0_8px_#0d9488] transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="h-4 font-mono text-[9px] text-emerald-400/70 tracking-wide uppercase mt-1 truncate" style={{ transform: "translateZ(10px)" }}>
            &gt; {LOADER_MESSAGES[statusIdx]}
          </div>
        </div>

      </div>
    </motion.div>
  );
}
