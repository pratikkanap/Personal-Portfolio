"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { aboutPoints } from "@/components/portfolio-data";
import { SectionHeading } from "@/components/ui/section-heading";

export function AboutSection() {
  return (
    <section className="section-spacing">
      <div className="container-shell">
        <SectionHeading
          title="About"
          subtitle="Backend-focused engineer building secure APIs and scalable product systems with practical full stack execution."
        />
        <div style={{ display: "grid", gap: 18, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
          {aboutPoints.map((point, index) => (
            <motion.article
              key={point}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="glass-card"
              style={{ borderRadius: 18, padding: "1.4rem", display: "flex", gap: 12, alignItems: "flex-start" }}
            >
              <CheckCircle2 size={18} style={{ marginTop: 3, color: "var(--accent)", flexShrink: 0 }} />
              <p style={{ margin: 0, color: "var(--text-muted)", lineHeight: 1.75, fontSize: 15 }}>{point}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

