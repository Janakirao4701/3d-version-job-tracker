"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-4"
      style={{
        background: "rgba(5, 5, 16, 0.7)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      <a href="/" className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
          style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)", boxShadow: "0 0 20px rgba(99,102,241,0.3)" }}>
          ✨
        </div>
        <span className="text-base font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>
          Job Tracker<span className="text-xs font-normal ml-1.5 px-1.5 py-0.5 rounded" style={{ background: "rgba(99,102,241,0.15)", color: "#818cf8", fontSize: 10 }}>3D</span>
        </span>
      </a>

      <div className="hidden md:flex items-center gap-8">
        <a href="#features" className="text-sm transition-colors" style={{ color: "var(--text-secondary)" }}>Features</a>
        <a href="#how-it-works" className="text-sm transition-colors" style={{ color: "var(--text-secondary)" }}>How It Works</a>
        <a href="#demo" className="text-sm transition-colors" style={{ color: "var(--text-secondary)" }}>Demo</a>
      </div>

      <div className="flex items-center gap-3">
        <a href="/auth/login"
          className="hidden md:inline-block text-sm px-4 py-2 rounded-lg transition-all"
          style={{ color: "var(--text-secondary)", border: "1px solid var(--glass-border)" }}>
          Sign In
        </a>
        <a href="/auth/login"
          className="text-sm font-semibold px-5 py-2.5 rounded-lg transition-all"
          style={{
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            color: "#fff",
            boxShadow: "0 4px 20px rgba(99,102,241,0.35)"
          }}>
          Get Started →
        </a>
      </div>
    </motion.nav>
  );
}
