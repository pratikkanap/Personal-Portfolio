"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { ProjectItem } from "@/components/portfolio-data";

type ProjectModalProps = {
  project: ProjectItem | null;
  onClose: () => void;
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 80,
            background: "rgba(0,0,0,0.75)",
            backdropFilter: "blur(4px)",
            padding: "1rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            onClick={(event) => event.stopPropagation()}
            className="glass-card"
            style={{ width: "min(760px, 100%)", borderRadius: 24, padding: "1.5rem" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
              <div>
                <h3 style={{ margin: 0, fontSize: "1.8rem", letterSpacing: "-0.03em" }}>{project.name}</h3>
                <p style={{ margin: "0.5rem 0 0", color: "var(--text-muted)", lineHeight: 1.7 }}>{project.description}</p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close project preview"
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.2)",
                  background: "transparent",
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 16 }}>
              {project.stack.map((tech) => (
                <span key={tech} style={{ borderRadius: 999, border: "1px solid rgba(59,130,246,0.4)", background: "rgba(59,130,246,0.12)", color: "#dbeafe", padding: "0.25rem 0.65rem", fontSize: 12 }}>
                  {tech}
                </span>
              ))}
            </div>

            <ul style={{ margin: "1rem 0 0", padding: 0, listStyle: "none", display: "grid", gap: 10 }}>
              {project.features.map((item) => (
                <li key={item} style={{ color: "var(--text-muted)", display: "flex", gap: 10, lineHeight: 1.7 }}>
                  <span style={{ width: 6, height: 6, marginTop: 10, borderRadius: 99, background: "var(--accent)", flexShrink: 0 }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {project.repo ? (
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                style={{
                  marginTop: 20,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.2)",
                  padding: "0.6rem 1rem",
                  color: "white",
                }}
              >
                View Repository <ExternalLink size={14} />
              </a>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

