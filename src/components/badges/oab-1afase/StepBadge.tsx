"use client";

import { motion } from "motion/react";

interface StepBadgeProps {
  step: string;
  className?: string;
}

export function StepBadge({ step, className = "" }: StepBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={`inline-flex items-center px-4 py-2 bg-slate-900 text-white text-sm font-semibold rounded-full ${className}`}
    >
      {step}
    </motion.div>
  );
}