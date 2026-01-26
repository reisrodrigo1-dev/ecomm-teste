"use client";

import { motion } from "motion/react";
import { HeroButton } from "../../buttons/oab-1afase/HeroButton";

interface HeroSectionProps {
  headline: string;
  highlight: string;
  subtitle: string;
  cta: string;
}

export function HeroSection({ headline, highlight, subtitle, cta }: HeroSectionProps) {
  const parts = headline.split(highlight);

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-slate-50 to-white w-full">
      <div className="w-full px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-5xl lg:text-6xl font-bold text-slate-800 mb-6 leading-tight"
        >
          {parts[0]}
          <span className="text-[#E30613]">{highlight}</span>
          {parts[1]}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-600 mb-12 max-w-4xl mx-auto leading-relaxed"
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <HeroButton>{cta}</HeroButton>
        </motion.div>

        {/* BIPE Platform Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-2xl shadow-2xl p-8 border">
            <div className="bg-gradient-to-br from-gray-100 to-gray-300 rounded-xl h-64 md:h-80 flex items-center justify-center">
              <div className="text-center">
                <div className="text-slate-500 font-semibold mb-2">Plataforma BIPE</div>
                <div className="text-slate-400 text-sm">Dashboard com gráficos de desempenho</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}