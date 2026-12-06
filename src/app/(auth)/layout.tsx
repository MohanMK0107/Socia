"use client";

import React from "react";
import { motion } from "framer-motion";

function BlackHole({
  size,
  className,
  duration = 20,
}: {
  size: number;
  className: string;
  duration?: number;
}) {
  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      animate={{
        y: [0, -25, 0],
        rotate: [0, 360],
      }}
      transition={{
        y: {
          duration: duration / 2,
          repeat: Infinity,
          ease: "easeInOut",
        },
        rotate: {
          duration,
          repeat: Infinity,
          ease: "linear",
        },
      }}
      style={{ width: size, height: size }}
    >
      {/* Outer glow */}
      <div className="absolute inset-0 rounded-full bg-violet-600/10 blur-3xl scale-150" />

      {/* Accretion disk */}
      <div className="absolute inset-[5%] rounded-full bg-gradient-to-tr from-indigo-500/5 via-violet-400/40 to-blue-500/10 blur-md" />

      {/* Orbital ring */}
      <div className="absolute inset-[8%] rounded-full border border-violet-400/30 rotate-45 scale-y-[0.35] shadow-[0_0_25px_rgba(139,92,246,0.3)]" />

      <div className="absolute inset-[15%] rounded-full border border-indigo-300/20 -rotate-45 scale-y-[0.4]" />

      {/* Black hole center */}
      <div className="absolute inset-[28%] rounded-full bg-black shadow-[0_0_35px_15px_rgba(0,0,0,0.95)]" />

      {/* Event horizon */}
      <div className="absolute inset-[25%] rounded-full border border-violet-400/40 shadow-[0_0_20px_rgba(139,92,246,0.35)]" />
    </motion.div>
  );
}

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#030305] flex items-center justify-center">

      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(76,29,149,0.13)_0%,_transparent_65%)]" />

      {/* Ambient glows */}
      <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-violet-900/10 blur-[150px]" />

      <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-indigo-900/10 blur-[150px]" />

      {/* Stars */}
      <div className="absolute inset-0 opacity-40">
        {Array.from({ length: 65 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-[2px] w-[2px] rounded-full bg-white"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 61) % 100}%`,
            }}
            animate={{
              opacity: [0.15, 0.8, 0.15],
              scale: [0.7, 1.4, 0.7],
            }}
            transition={{
              duration: 2 + (i % 5),
              repeat: Infinity,
              delay: (i % 7) * 0.3,
            }}
          />
        ))}
      </div>

      {/* Floating black holes */}
      <BlackHole
        size={330}
        className="-top-24 -left-24 opacity-50"
        duration={35}
      />

      <BlackHole
        size={220}
        className="top-[12%] right-[5%] opacity-40"
        duration={28}
      />

      <BlackHole
        size={280}
        className="-bottom-32 right-[15%] opacity-40"
        duration={40}
      />

      <BlackHole
        size={160}
        className="bottom-[12%] left-[8%] opacity-30"
        duration={25}
      />

      {/* Brand */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="absolute top-8 left-0 right-0 z-20 flex justify-center"
      >
        <div className="flex items-center gap-3">
          {/* Logo mark */}
          <div className="relative h-9 w-9 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-violet-400/50 rotate-45 scale-y-50" />

            <div className="absolute inset-1 rounded-full bg-gradient-to-br from-violet-500 via-indigo-500 to-blue-500 blur-[1px]" />

            <div className="relative h-3 w-3 rounded-full bg-black shadow-[0_0_12px_rgba(139,92,246,0.9)]" />
          </div>

          <span className="text-2xl font-bold tracking-[0.15em] text-white">
            SPACE<span className="text-violet-400">.</span>
          </span>
        </div>
      </motion.div>

      {/* Page content */}
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="relative z-10 w-full flex justify-center items-center px-4 py-24"
      >
        {children}
      </motion.main>

      {/* Bottom tagline */}
      <div className="absolute bottom-6 left-0 right-0 z-10 text-center">
        <p className="text-[10px] tracking-[0.35em] uppercase text-zinc-600">
          Beyond connections. Beyond boundaries.
        </p>
      </div>
    </div>
  );
}