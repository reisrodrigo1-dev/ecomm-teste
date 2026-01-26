"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";

interface BenefitCardProps {
  benefit: string;
  className?: string;
}

export function BenefitCard({ benefit, className = "" }: BenefitCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.4 }}
      className={`flex items-center gap-3 p-4 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ${className}`}
    >
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ delay: 0.2, duration: 0.3 }}
        className="flex-shrink-0 w-6 h-6 bg-[#E30613] rounded-full flex items-center justify-center"
      >
        <Check className="w-4 h-4 text-white" />
      </motion.div>
      <span className="text-slate-800 font-medium">{benefit}</span>
    </motion.div>
  );
}