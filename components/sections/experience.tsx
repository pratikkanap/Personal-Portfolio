"use client";

import { motion } from "framer-motion";
import { experiences } from "@/components/portfolio-data";
import { SectionHeading } from "@/components/ui/section-heading";

export function ExperienceSection() {
  return (
    <section id="experience" className="section-spacing" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="container-shell">
        <SectionHeading title="Experience" subtitle="Hands-on industry exposure in backend development and production-ready API architecture." />

        <div style={{ display: "grid", gap: 20 }}>
          {experiences.map((exp, index) => (
            <motion.article
              key={exp.company}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="glass-card"
              style={{ borderRadius: 22, padding: "2rem" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
                <div>
                  <p style={{ margin: 0, fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--accent)" }}>{exp.role}</p>
                  <h3 style={{ margin: "0.45rem 0 0", fontSize: "1.7rem", letterSpacing: "-0.03em" }}>{exp.company}</h3>
                </div>
                <span style={{ color: "var(--text-muted)", fontSize: 14 }}>{exp.duration}</span>
              </div>

              <ul style={{ margin: "1.2rem 0 0", padding: 0, listStyle: "none", display: "grid", gap: 10 }}>
                {exp.summary.map((item) => (
                  <li key={item} style={{ color: "var(--text-muted)", lineHeight: 1.7, display: "flex", gap: 10 }}>
                    <span style={{ width: 6, height: 6, marginTop: 10, borderRadius: 99, background: "var(--accent)", flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

