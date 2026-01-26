"use client";

import { motion } from "motion/react";
import { EnrollmentBadge } from "../../badges/oab-1afase/EnrollmentBadge";
import { OfferButton } from "../../buttons/oab-1afase/OfferButton";
import { BenefitCard } from "./BenefitCard";

interface OfferCardProps {
  badge: string;
  title: string;
  originalPrice: string;
  discountedPrice: string;
  installment: string;
  cta: string;
  benefits: string[];
  className?: string;
  isPopular?: boolean;
  schedule?: string;
}

export function OfferCard({
  badge,
  title,
  originalPrice,
  discountedPrice,
  installment,
  cta,
  benefits,
  className = "",
  isPopular = false,
  schedule = "",
}: OfferCardProps) {
  // Calculate price per day
  const extractNumber = (price: string) => {
    return parseFloat(price.replace(/[^\d,]/g, "").replace(",", "."));
  };

  // Calculate discount percentage
  const calculateDiscount = () => {
    const original = extractNumber(originalPrice);
    const discounted = extractNumber(discountedPrice);
    const percentage = Math.round(((original - discounted) / original) * 100);
    return percentage;
  };

  // Calculate price per day
  const calculatePricePerDay = () => {
    const scheduleNumber = parseInt(schedule);
    if (scheduleNumber === 0) return "";
    const pricePerDay = extractNumber(discountedPrice) / scheduleNumber;
    return pricePerDay.toFixed(2).replace(".", ",");
  };

  const discount = calculateDiscount();
  const pricePerDay = calculatePricePerDay();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: isPopular ? 1.05 : 1.02 }}
      transition={{ duration: 0.5 }}
      className={`max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl p-8 md:p-12 relative ${
        isPopular
          ? "border-2 border-[#E30613] shadow-[0_0_30px_rgba(227,6,19,0.3)]"
          : ""
      } ${className}`}
    >
      {/* Popular Badge */}
      {isPopular && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute -top-4 left-1/2 transform -translate-x-1/2"
        >
          <div className="bg-[#E30613] text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg">
            ⭐ Melhor Custo-Benefício
          </div>
        </motion.div>
      )}

      <div className={`text-center mb-8 ${isPopular ? "mt-4" : ""}`}>
        <EnrollmentBadge text={badge} className="mb-6" />
        <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">
          {title}
        </h2>

        {/* Discount Badge */}
        {discount > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-4 inline-block bg-red-100 text-[#E30613] px-4 py-2 rounded-full font-bold text-sm"
          >
            Economiza {discount}%
          </motion.div>
        )}

        <div className="mb-4">
          <span className="text-lg text-slate-500 line-through mr-4">
            {originalPrice}
          </span>
          <span className="text-4xl md:text-5xl font-bold text-[#E30613]">
            {discountedPrice}
          </span>
        </div>

        {/* Price per day */}
        {pricePerDay && (
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-slate-600 text-sm mb-2 font-semibold"
          >
            R$ {pricePerDay}/dia
          </motion.p>
        )}

        <p className="text-slate-600 text-lg">{installment}</p>
      </div>

      <OfferButton className="mb-8">{cta}</OfferButton>

      <div className="space-y-3">
        {benefits.map((benefit, index) => (
          <BenefitCard key={index} benefit={benefit} />
        ))}
      </div>
    </motion.div>
  );
}