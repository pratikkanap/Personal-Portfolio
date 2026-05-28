"use client";

import { motion } from "framer-motion";
import { achievements } from "@/components/portfolio-data";
import { SectionHeading } from "@/components/ui/section-heading";

const colors = ["#3B82F6", "#8B5CF6", "#10B981", "#F59E0B", "#EC4899", "#EF4444"];

export function AchievementsSection() {
  return (
    <section id="achievements" className="section-spacing" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="container-shell">
        <SectionHeading title="Achievements" subtitle="Milestones that reflect consistency, project ownership, and growth as an engineer." />

        <div style={{ display: "grid", gap: 18, gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))" }}>
          {achievements.map((item, index) => {
            const color = colors[index % colors.length];
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass-card"
                style={{ borderRadius: 20, padding: "1.3rem", borderColor: `${color}40`, position: "relative", overflow: "hidden" }}
              >
                <div style={{ position: "absolute", top: -50, right: -40, width: 120, height: 120, borderRadius: "50%", background: `${color}20`, filter: "blur(28px)" }} />
                <h3 style={{ margin: 0, fontSize: "1.05rem", position: "relative" }}>{item.title}</h3>
                <p style={{ margin: "0.55rem 0 0", color: "var(--text-muted)", lineHeight: 1.65, fontSize: 14, position: "relative" }}>{item.detail}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

