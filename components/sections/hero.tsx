"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { contact, heroRoles, skillCategories } from "@/components/portfolio-data";

const socialLinks = [
  { href: contact.github, label: "GitHub", icon: <Github size={18} /> },
  { href: contact.linkedin, label: "LinkedIn", icon: <Linkedin size={18} /> },
  { href: `mailto:${contact.email}`, label: "Email", icon: <Mail size={18} /> },
];

const marqueeSkills = Array.from(new Set(skillCategories.flatMap((category) => category.skills)));

export function HeroSection() {
  return (
    <section id="home" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "#000" }} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at 50% 45%, rgba(59,130,246,0.18), transparent 45%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "-10%",
          right: "-5%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "rgba(139, 92, 246, 0.12)",
          filter: "blur(120px)",
          pointerEvents: "none",
        }}
      />
      <div className="grain-layer" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />

      <div className="container-shell" style={{ position: "relative", zIndex: 1, paddingTop: 110, paddingBottom: 140, textAlign: "center" }}>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ color: "var(--text-muted)", fontSize: 14, letterSpacing: "0.1em", textTransform: "uppercase" }}
        >
          Hello, I am
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{ marginTop: 12, lineHeight: 0.95, fontWeight: 800, letterSpacing: "-0.05em" }}
        >
          <span style={{ display: "block", fontSize: "clamp(3rem, 11vw, 7.5rem)" }}>KANAP</span>
          <span style={{ display: "block", fontSize: "clamp(3rem, 11vw, 7.5rem)", color: "#71717a" }}>
            PRATIK POPAT<span style={{ color: "var(--accent)" }}>.</span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ marginTop: 26, fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-muted)", fontSize: 13 }}
        >
          {heroRoles.join(" / ")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{ marginTop: 36 }}
        >
          <a
            href="#projects"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              fontSize: 18,
              color: "#fff",
              borderBottom: "1px solid transparent",
              paddingBottom: 4,
              transition: "all 0.25s ease",
            }}
          >
            View Selected Works <ArrowRight size={18} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          style={{ marginTop: 28, display: "flex", alignItems: "center", justifyContent: "center", gap: 26 }}
        >
          {socialLinks.map((item) => (
            <a key={item.label} href={item.href} target={item.label !== "Email" ? "_blank" : undefined} rel="noreferrer" style={{ color: "#71717a", transition: "color 0.25s ease" }} aria-label={item.label}>
              {item.icon}
            </a>
          ))}
        </motion.div>
      </div>

      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, borderTop: "1px solid rgba(255,255,255,0.07)", background: "linear-gradient(to top, rgba(0,0,0,0.95), transparent)", padding: "1rem 0" }}>
        <div className="marquee-wrap" style={{ overflow: "hidden", opacity: 0.85 }}>
          <div className="marquee-track" style={{ display: "flex", width: "max-content", gap: 44 }}>
            {[...marqueeSkills, ...marqueeSkills].map((skill, idx) => (
              <span key={`${skill}-${idx}`} style={{ fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase", letterSpacing: "0.15em", fontSize: 12, color: "#a1a1aa", whiteSpace: "nowrap" }}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SocialCards() {
  return null;
}

