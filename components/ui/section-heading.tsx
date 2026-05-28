"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

type SectionHeadingProps = {
  title: string;
  subtitle: string;
  id?: string;
  children?: ReactNode;
};

export function SectionHeading({ title, subtitle, id, children }: SectionHeadingProps) {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      style={{ textAlign: "center", marginBottom: "3.2rem" }}
    >
      <h2 className="section-title">{title}</h2>
      <p className="section-subtitle">{subtitle}</p>
      {children}
    </motion.div>
  );
}

