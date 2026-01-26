"use client";

import { motion } from "motion/react";

interface EnrollmentBadgeProps {
  text: string;
  className?: string;
}

export function EnrollmentBadge({ text, className = "" }: EnrollmentBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`inline-flex items-center px-6 py-3 bg-[#E30613] text-white text-sm font-bold rounded-full shadow-lg ${className}`}
    >
      {text}
    </motion.div>
  );
}