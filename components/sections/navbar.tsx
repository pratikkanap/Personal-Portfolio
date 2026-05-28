"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems } from "@/components/portfolio-data";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    document.querySelectorAll("section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 60,
        transition: "all 0.3s ease",
        background: scrolled ? "rgba(0,0,0,0.88)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "1px solid transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
      }}
    >
      <nav className="container-shell" style={{ display: "flex", height: 88, alignItems: "center", justifyContent: "space-between" }}>
        <a href="#home" style={{ fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.04em" }}>
          KP<span style={{ color: "var(--accent)" }}>.</span>
        </a>

        <ul className="desktop-nav" style={{ display: "flex", listStyle: "none", gap: 30, margin: 0, padding: 0 }}>
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  style={{
                    position: "relative",
                    fontSize: 14,
                    fontWeight: 500,
                    color: isActive ? "#ffffff" : "var(--text-muted)",
                    letterSpacing: "0.02em",
                    transition: "color 0.25s ease",
                    paddingBottom: 4,
                  }}
                >
                  {item.label}
                  <span
                    style={{
                      position: "absolute",
                      left: 0,
                      bottom: 0,
                      height: 2,
                      width: isActive ? "100%" : 0,
                      background: "var(--accent)",
                      transition: "width 0.25s ease",
                    }}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <button
          className="mobile-nav-btn"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          style={{
            width: 42,
            height: 42,
            borderRadius: 10,
            border: "1px solid rgba(255,255,255,0.14)",
            background: "transparent",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{ overflow: "hidden", borderTop: "1px solid rgba(255,255,255,0.08)", background: "rgba(0,0,0,0.96)" }}
          >
            <ul style={{ listStyle: "none", margin: 0, padding: "1rem" }}>
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    style={{
                      display: "block",
                      padding: "0.75rem 0.5rem",
                      color: "var(--text-muted)",
                      fontSize: 15,
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav {
            display: none !important;
          }
        }
        @media (min-width: 901px) {
          .mobile-nav-btn {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}

