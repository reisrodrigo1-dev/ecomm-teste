"use client";

import { motion, useMotionValue, useTransform, animate } from "motion/react";
import { useEffect } from "react";
import { Users, GraduationCap, Trophy } from "lucide-react";

interface AuthorityItem {
  number: string;
  label: string;
  subtitle: string;
  icon: string;
}

interface AuthorityBarProps {
  items: AuthorityItem[];
}

const iconMap = {
  Users,
  GraduationCap,
  Trophy,
};

function AnimatedCounter({ value }: { value: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    if (value.includes("+")) {
      return `+ ${Math.floor(latest).toLocaleString()}`;
    }
    if (value.includes("%")) {
      return `${Math.floor(latest)}%`;
    }
    return Math.floor(latest).toString();
  });

  useEffect(() => {
    const target = parseInt(value.replace(/[+\s%]/g, ""));
    const controls = animate(count, target, { duration: 2 });
    return controls.stop;
  }, [count, value]);

  return <motion.span>{rounded}</motion.span>;
}

export function AuthorityBar({ items }: AuthorityBarProps) {
  return (
    <section className="py-12 bg-gray-50 w-full">
      <div className="w-full px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item, index) => {
            const IconComponent = iconMap[item.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.2, duration: 0.4 }}
                  className="w-16 h-16 bg-[#E30613] rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <IconComponent className="w-8 h-8 text-white" />
                </motion.div>
                <div className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
                  <AnimatedCounter value={item.number} />
                </div>
                <div className="text-lg font-semibold text-slate-800 mb-1">
                  {item.label}
                </div>
                <div className="text-slate-600">{item.subtitle}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}