"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const navItems = [
  { icon: "📊", label: "Dashboard", id: "dashboard", active: true },
  { icon: "📋", label: "Applications", id: "applications" },
  { icon: "⚡", label: "Ai-Blaze", id: "ai-blaze" },
  { icon: "🔍", label: "Job Search", id: "job-search" },
];

const manageItems = [
  { icon: "⚙️", label: "Settings", id: "settings" },
  { icon: "📤", label: "Export", id: "export" },
];

const statCards = [
  { label: "TOTAL", value: "47", color: "#6366f1", change: "+5" },
  { label: "INTERVIEWS", value: "12", color: "#10b981", change: "+3" },
  { label: "OFFERS", value: "5", color: "#f59e0b", change: "+1" },
  { label: "RESPONSE", value: "26%", color: "#3b82f6", change: "+2%" },
];

const applications = [
  { company: "Google", title: "Frontend Engineer", status: "Interview", statusColor: "#10b981", date: "Apr 9, 2026" },
  { company: "Microsoft", title: "SDE II", status: "Applied", statusColor: "#6366f1", date: "Apr 8, 2026" },
  { company: "Stripe", title: "Full Stack Developer", status: "Offer", statusColor: "#059669", date: "Apr 7, 2026" },
  { company: "Netflix", title: "Senior React Developer", status: "Applied", statusColor: "#6366f1", date: "Apr 6, 2026" },
  { company: "Meta", title: "Product Engineer", status: "Rejected", statusColor: "#ef4444", date: "Apr 5, 2026" },
  { company: "Amazon", title: "SDE I", status: "Interview", statusColor: "#10b981", date: "Apr 4, 2026" },
  { company: "Apple", title: "iOS Developer", status: "Interview Done", statusColor: "#f59e0b", date: "Apr 3, 2026" },
  { company: "Figma", title: "Design Engineer", status: "Applied", statusColor: "#6366f1", date: "Apr 2, 2026" },
];

export default function DashboardPage() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [isDarkMode, setIsDarkMode] = useState(false);

  const bg = isDarkMode ? "#09090b" : "#f4f4f5";
  const cardBg = isDarkMode ? "#18181b" : "#ffffff";
  const textPrimary = isDarkMode ? "#fafafa" : "#18181b";
  const textSecondary = isDarkMode ? "#a1a1aa" : "#71717a";
  const textMuted = isDarkMode ? "#52525b" : "#a1a1aa";

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: bg, fontFamily: "'Outfit', sans-serif" }}>
      {/* ── Sidebar ── */}
      <motion.aside
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-56 flex-shrink-0 flex flex-col"
        style={{ background: "#0c0c0f" }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-5 py-5" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
            style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
          >
            ✨
          </div>
          <span className="text-sm font-bold" style={{ color: "#fafafa" }}>Job Tracker</span>
        </div>

        {/* User */}
        <div className="flex items-center gap-3 px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: "linear-gradient(135deg, #6366f1, #a78bfa)", color: "#fff" }}>
            JK
          </div>
          <div>
            <p className="text-xs font-medium" style={{ color: "#e4e4e7" }}>Janakirao</p>
            <p className="text-[10px]" style={{ color: "#52525b", fontFamily: "var(--font-mono)" }}>user@email.com</p>
          </div>
        </div>

        {/* Nav */}
        <div className="flex-1 px-3 py-4">
          <p className="text-[9px] font-bold tracking-wider px-3 mb-2" style={{ color: "#3f3f46", fontFamily: "var(--font-mono)" }}>MAIN</p>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs mb-0.5 transition-all"
              style={{
                background: currentPage === item.id ? "rgba(99,102,241,0.1)" : "transparent",
                color: currentPage === item.id ? "#e0e7ff" : "#71717a",
                fontWeight: currentPage === item.id ? 600 : 400,
                borderLeft: currentPage === item.id ? "3px solid #6366f1" : "3px solid transparent",
              }}
            >
              <span>{item.icon}</span> {item.label}
            </button>
          ))}

          <p className="text-[9px] font-bold tracking-wider px-3 mt-6 mb-2" style={{ color: "#3f3f46", fontFamily: "var(--font-mono)" }}>MANAGE</p>
          {manageItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs mb-0.5 transition-all"
              style={{
                background: currentPage === item.id ? "rgba(99,102,241,0.1)" : "transparent",
                color: currentPage === item.id ? "#e0e7ff" : "#71717a",
              }}
            >
              <span>{item.icon}</span> {item.label}
            </button>
          ))}
        </div>

        {/* Theme + Sign out */}
        <div className="px-3 pb-4 flex flex-col gap-2">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="w-full py-2 rounded-lg text-xs transition-all"
            style={{ background: "rgba(255,255,255,0.03)", color: "#71717a", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            {isDarkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
          <button
            className="w-full py-2 rounded-lg text-xs transition-all"
            style={{ color: "#dc2626", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            Sign Out
          </button>
        </div>
      </motion.aside>

      {/* ── Main Content ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header
          className="flex items-center justify-between px-6 py-3 flex-shrink-0"
          style={{ background: isDarkMode ? "rgba(24,24,27,0.8)" : "rgba(255,255,255,0.65)", borderBottom: `1px solid ${isDarkMode ? "#27272a" : "#e4e4e7"}`, backdropFilter: "blur(8px)" }}
        >
          <h1 className="text-lg font-bold" style={{ color: textPrimary }}>Dashboard</h1>
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-bold px-3 py-1 rounded-full" style={{ color: "#6366f1", background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.2)", fontFamily: "var(--font-mono)" }}>
              47 apps
            </span>
            <button className="text-xs px-3 py-1.5 rounded-lg" style={{ color: textSecondary, border: `1px solid ${isDarkMode ? "#27272a" : "#e4e4e7"}` }}>
              ↻ Refresh
            </button>
          </div>
        </header>

        {/* Content */}
        <motion.main
          key={currentPage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex-1 overflow-y-auto p-6"
        >
          {/* Stat Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {statCards.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="p-4 rounded-2xl"
                style={{ background: cardBg, border: `1px solid ${isDarkMode ? "#27272a" : "#e4e4e7"}` }}
              >
                <div className="text-[9px] font-bold tracking-wider mb-2" style={{ color: textMuted, fontFamily: "var(--font-mono)" }}>
                  {stat.label}
                </div>
                <div className="flex items-end justify-between">
                  <span className="text-3xl font-bold" style={{ color: stat.color }}>{stat.value}</span>
                  <span className="text-xs font-medium px-1.5 py-0.5 rounded" style={{ color: "#10b981", background: "rgba(16,185,129,0.08)" }}>
                    {stat.change}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Applications Table */}
          <div className="rounded-2xl overflow-hidden" style={{ background: cardBg, border: `1px solid ${isDarkMode ? "#27272a" : "#e4e4e7"}` }}>
            <div className="flex items-center justify-between px-5 py-3" style={{ borderBottom: `1px solid ${isDarkMode ? "#27272a" : "#f4f4f5"}` }}>
              <span className="text-sm font-semibold" style={{ color: textPrimary }}>Recent Applications</span>
              <div className="flex gap-1 p-0.5 rounded-lg" style={{ background: isDarkMode ? "#27272a" : "#fafafa" }}>
                <button className="text-[10px] font-semibold px-3 py-1 rounded-md" style={{ background: cardBg, color: "#6366f1" }}>Table</button>
                <button className="text-[10px] px-3 py-1 rounded-md" style={{ color: textMuted }}>Kanban</button>
              </div>
            </div>

            {/* Header */}
            <div className="grid grid-cols-12 px-5 py-2 text-[9px] font-bold tracking-wider" style={{ background: isDarkMode ? "#111" : "#fafafa", color: textMuted, fontFamily: "var(--font-mono)" }}>
              <span className="col-span-3">COMPANY</span>
              <span className="col-span-3">JOB TITLE</span>
              <span className="col-span-2">STATUS</span>
              <span className="col-span-2">DATE</span>
              <span className="col-span-2">ACTIONS</span>
            </div>

            {/* Rows */}
            {applications.map((app, i) => (
              <motion.div
                key={app.company}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className="grid grid-cols-12 px-5 py-3 items-center text-xs transition-colors"
                style={{ borderTop: `1px solid ${isDarkMode ? "#1a1a1a" : "#f4f4f5"}` }}
                onMouseEnter={(e) => { e.currentTarget.style.background = isDarkMode ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.01)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
              >
                <span className="col-span-3 font-medium" style={{ color: textPrimary }}>{app.company}</span>
                <span className="col-span-3" style={{ color: textSecondary }}>{app.title}</span>
                <span className="col-span-2">
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full" style={{ background: app.statusColor + "15", color: app.statusColor }}>
                    {app.status}
                  </span>
                </span>
                <span className="col-span-2" style={{ color: textMuted }}>{app.date}</span>
                <span className="col-span-2">
                  <button className="text-[10px] font-semibold px-2.5 py-1 rounded-md" style={{ background: "rgba(99,102,241,0.08)", color: "#6366f1" }}>
                    View ↗
                  </button>
                </span>
              </motion.div>
            ))}
          </div>
        </motion.main>
      </div>
    </div>
  );
}
