"use client";

import { motion } from "motion/react";

interface HeroButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function HeroButton({ children, onClick, className = "" }: HeroButtonProps) {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{
        scale: 1.05,
        boxShadow: "0 0 20px rgba(227, 6, 19, 0.4)",
      }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className={`px-8 py-4 bg-[#E30613] text-white font-bold text-lg rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 ${className}`}
    >
      {children}
    </motion.button>
  );
}