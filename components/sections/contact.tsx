"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { contact } from "@/components/portfolio-data";

const items = [
  {
    label: "LinkedIn",
    text: "Connect with me",
    href: contact.linkedin,
    icon: <Linkedin size={22} />,
    accent: "#3B82F6",
  },
  {
    label: "GitHub",
    text: "Check my repos",
    href: contact.github,
    icon: <Github size={22} />,
    accent: "#8B5CF6",
  },
  {
    label: "Email",
    text: contact.email,
    href: `mailto:${contact.email}`,
    icon: <Mail size={22} />,
    accent: "#10B981",
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="section-spacing" style={{ borderTop: "1px solid rgba(255,255,255,0.06)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 0% 100%, rgba(59,130,246,0.12), transparent 42%)" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 100% 100%, rgba(168,85,247,0.12), transparent 42%)" }} />

      <div className="container-shell" style={{ position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          style={{ textAlign: "center", maxWidth: 760, margin: "0 auto 3rem" }}
        >
          <h2 className="section-title">Let&apos;s Connect</h2>
          <p className="section-subtitle" style={{ marginTop: 18 }}>
            Open to opportunities, collaboration, and conversations around backend engineering, architecture, and full stack delivery.
          </p>
          <a
            href={`mailto:${contact.email}`}
            style={{
              marginTop: 30,
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "0.9rem 1.6rem",
              borderRadius: 999,
              background: "#fff",
              color: "#000",
              fontWeight: 700,
            }}
          >
            <Mail size={18} /> Say Hello
          </a>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, maxWidth: 860, margin: "0 auto" }}>
          {items.map((item, index) => (
            <motion.a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="glass-card"
              style={{ borderRadius: 18, padding: "1.3rem", textAlign: "center", borderColor: `${item.accent}45` }}
            >
              <span style={{ width: 44, height: 44, borderRadius: 999, display: "inline-flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.45)", color: "white" }}>
                {item.icon}
              </span>
              <p style={{ margin: "0.8rem 0 0", color: "var(--text-muted)", fontSize: 13 }}>{item.label}</p>
              <p style={{ margin: "0.3rem 0 0", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 6 }}>
                {item.text} <ArrowUpRight size={14} />
              </p>
            </motion.a>
          ))}
        </div>

        <div style={{ maxWidth: 860, margin: "1.7rem auto 0", display: "flex", gap: 18, justifyContent: "center", color: "var(--text-muted)", flexWrap: "wrap", fontSize: 14 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <Phone size={15} /> {contact.phone}
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <MapPin size={15} /> {contact.location}
          </span>
        </div>
      </div>
    </section>
  );
}

