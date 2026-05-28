"use client";

export function Footer() {
  return (
    <footer style={{ borderTop: "1px solid rgba(255,255,255,0.08)", padding: "1.7rem 0", background: "#0a0a0a" }}>
      <div className="container-shell" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap", color: "#71717a", fontSize: 14 }}>
        <p style={{ margin: 0 }}>(c) {new Date().getFullYear()} Kanap Pratik Popat. All rights reserved.</p>
        <p style={{ margin: 0 }}>
          Built with <span style={{ color: "#fff" }}>Next.js</span>
        </p>
      </div>
    </footer>
  );
}

