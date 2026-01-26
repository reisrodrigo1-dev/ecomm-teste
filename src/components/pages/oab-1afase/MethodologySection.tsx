"use client";

import { motion } from "motion/react";
import { StepBadge } from "../../badges/oab-1afase/StepBadge";

interface MethodologyStep {
  tag: string;
  title: string;
  description: string;
  imageAlt: string;
}

interface MethodologySectionProps {
  steps: MethodologyStep[];
}

export function MethodologySection({ steps }: MethodologySectionProps) {
  return (
    <section className="py-16 md:py-24 bg-white w-full">
      <div className="w-full px-4">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center text-slate-800 mb-16"
        >
          Rota de Estudos
        </motion.h2>

        <div className="space-y-16 md:space-y-24">
          {steps.map((step, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`flex flex-col ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                } items-center gap-8 md:gap-12`}
              >
                {/* Content */}
                <div className="flex-1 text-center md:text-left">
                  <StepBadge step={step.tag} className="mb-6" />
                  <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
                    {step.title}
                  </h3>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Image Placeholder */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="flex-1"
                >
                  <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl h-64 md:h-80 flex items-center justify-center shadow-xl">
                    <div className="text-center text-white">
                      <div className="text-lg font-semibold mb-2">
                        {step.imageAlt}
                      </div>
                      <div className="text-slate-300 text-sm">
                        Placeholder para imagem
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}