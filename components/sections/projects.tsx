"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { ProjectItem, projects } from "@/components/portfolio-data";
import { SectionHeading } from "@/components/ui/section-heading";

type ProjectsSectionProps = {
  onOpenProject: (project: ProjectItem) => void;
};

export function ProjectsSection({ onOpenProject }: ProjectsSectionProps) {
  return (
    <section id="projects" className="section-spacing">
      <div className="container-shell">
        <SectionHeading title="Projects" subtitle="Selected builds focused on scalable backend services, secure workflows, and meaningful user outcomes." />

        <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="glass-card"
              style={{ borderRadius: 22, padding: "1.5rem", display: "flex", flexDirection: "column" }}
            >
              <h3 style={{ margin: 0, fontSize: "1.45rem", letterSpacing: "-0.03em" }}>{project.name}</h3>
              <p style={{ margin: "0.65rem 0 0", color: "var(--text-muted)", lineHeight: 1.7, fontSize: 15 }}>{project.description}</p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
                {project.stack.map((item) => (
                  <span
                    key={item}
                    style={{
                      border: "1px solid rgba(59,130,246,0.35)",
                      background: "rgba(59,130,246,0.12)",
                      color: "#bfdbfe",
                      padding: "0.25rem 0.6rem",
                      borderRadius: 999,
                      fontSize: 12,
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>

              <ul style={{ margin: "1rem 0 0", padding: 0, listStyle: "none", display: "grid", gap: 8, flex: 1 }}>
                {project.features.slice(0, 3).map((feature) => (
                  <li key={feature} style={{ color: "var(--text-muted)", lineHeight: 1.6, fontSize: 14, display: "flex", gap: 8 }}>
                    <span style={{ width: 5, height: 5, marginTop: 9, borderRadius: 99, background: "var(--accent)", flexShrink: 0 }} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div style={{ display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap" }}>
                <button
                  onClick={() => onOpenProject(project)}
                  style={{
                    border: "1px solid rgba(255,255,255,0.2)",
                    background: "transparent",
                    color: "#fff",
                    padding: "0.58rem 1rem",
                    borderRadius: 999,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    cursor: "pointer",
                  }}
                >
                  Preview <ExternalLink size={14} />
                </button>
                {project.repo ? (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      border: "1px solid rgba(59,130,246,0.45)",
                      background: "rgba(59,130,246,0.12)",
                      color: "#dbeafe",
                      padding: "0.58rem 1rem",
                      borderRadius: 999,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <Github size={14} /> Repository
                  </a>
                ) : null}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

