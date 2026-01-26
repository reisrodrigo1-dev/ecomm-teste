"use client";

import { motion } from "motion/react";

interface OfferButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function OfferButton({ children, onClick, className = "" }: OfferButtonProps) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{
        scale: 1.02,
        background: "linear-gradient(135deg, #E30613 0%, #B00515 100%)",
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className={`w-full py-4 bg-[#E30613] text-white font-bold text-xl rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden ${className}`}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        initial={{ x: "-100%" }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.6 }}
      />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}