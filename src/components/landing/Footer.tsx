export default function Footer() {
  return (
    <footer className="relative py-12 px-6 md:px-10" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center text-xs"
            style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
          >
            ✨
          </div>
          <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
            Job Tracker 3D
          </span>
        </div>

        <div className="flex items-center gap-6">
          <a href="/privacy" className="text-xs transition-colors" style={{ color: "var(--text-muted)" }}>
            Privacy Policy
          </a>
          <a href="/about" className="text-xs transition-colors" style={{ color: "var(--text-muted)" }}>
            About
          </a>
          <a href="https://github.com/Janakirao4701" target="_blank" className="text-xs transition-colors" style={{ color: "var(--text-muted)" }}>
            GitHub
          </a>
        </div>

        <p className="text-xs" style={{ color: "var(--text-muted)" }}>
          © {new Date().getFullYear()} Janakirao. Built with ❤️
        </p>
      </div>
    </footer>
  );
}
