"use client";

import { motion } from "framer-motion";
import { education } from "@/components/portfolio-data";
import { SectionHeading } from "@/components/ui/section-heading";

export function EducationSection() {
  return (
    <section className="section-spacing">
      <div className="container-shell">
        <SectionHeading title="Education" subtitle="Academic journey that built my software engineering foundations and practical mindset." />

        <div style={{ maxWidth: 860, margin: "0 auto", display: "grid", gap: 14 }}>
          {education.map((item, index) => (
            <motion.article
              key={`${item.title}-${item.institute}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="glass-card"
              style={{ borderRadius: 16, padding: "1rem 1.2rem" }}
            >
              <h3 style={{ margin: 0, fontSize: "1.1rem", letterSpacing: "-0.02em" }}>{item.title}</h3>
              <p style={{ margin: "0.35rem 0 0", color: "#93c5fd", fontSize: 14 }}>{item.institute}</p>
              <p style={{ margin: "0.5rem 0 0", color: "var(--text-muted)", fontSize: 14, lineHeight: 1.6 }}>{item.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

