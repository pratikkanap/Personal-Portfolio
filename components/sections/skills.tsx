"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/components/portfolio-data";
import { SectionHeading } from "@/components/ui/section-heading";

export function SkillsSection() {
  return (
    <section id="skills" className="section-spacing" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="container-shell">
        <SectionHeading title="Skills" subtitle="Core technologies I rely on for backend systems, APIs, and modern web development." />

        <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
          {skillCategories.map((category, index) => (
            <motion.article
              key={category.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="glass-card"
              style={{ borderRadius: 20, padding: "1.25rem" }}
            >
              <p style={{ margin: 0, color: "var(--accent)", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em" }}>{category.icon}</p>
              <h3 style={{ margin: "0.45rem 0 0", fontSize: "1.15rem", letterSpacing: "-0.02em" }}>{category.title}</h3>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      borderRadius: 10,
                      border: "1px solid rgba(255,255,255,0.14)",
                      background: "rgba(0,0,0,0.35)",
                      color: "var(--text-muted)",
                      padding: "0.3rem 0.55rem",
                      fontSize: 12,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

