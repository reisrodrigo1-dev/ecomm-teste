"use client";

import { motion } from "motion/react";
import { X, Check } from "lucide-react";

interface ComparisonSectionProps {
  others: {
    title: string;
    items: string[];
  };
  meucurso: {
    title: string;
    items: string[];
  };
}

export function ComparisonSection({ others, meucurso }: ComparisonSectionProps) {
  return (
    <section className="py-16 md:py-24 bg-gray-50 w-full">
      <div className="w-full px-4">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center text-slate-800 mb-16"
        >
          Por que escolher o MeuCurso?
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Outros Métodos */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg"
          >
            <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">
              {others.title}
            </h3>
            <div className="space-y-4">
              {others.items.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-3 p-3 bg-red-50 rounded-xl"
                >
                  <div className="flex-shrink-0 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                    <X className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-slate-700">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Método MeuCurso */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-red-600 to-red-800 rounded-2xl p-8 shadow-2xl text-white relative overflow-hidden"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-red-900/20"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-6 text-center">
                {meucurso.title}
              </h3>
              <div className="space-y-4">
                {meucurso.items.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center gap-3 p-3 bg-white/10 rounded-xl backdrop-blur-sm"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: 0.2 + index * 0.1, duration: 0.3 }}
                      className="flex-shrink-0 w-6 h-6 bg-white rounded-full flex items-center justify-center"
                    >
                      <Check className="w-4 h-4 text-red-600" />
                    </motion.div>
                    <span className="font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}