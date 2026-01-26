"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { OfferCard } from "../../cards/oab-1afase/OfferCard";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../../ui/tabs";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../ui/carousel";

interface Offer {
  exam: string;
  schedule: string;
  modality: string;
  badge: string;
  title: string;
  originalPrice: string;
  discountedPrice: string;
  installment: string;
  cta: string;
  benefits: string[];
}

interface OfferSectionProps {
  offers: Offer[];
}

export function OfferSection({ offers }: OfferSectionProps) {
  const [selectedExam, setSelectedExam] = useState<string | null>(null);

  // Group offers by exam
  const groupedOffers = offers.reduce((acc, offer) => {
    if (!acc[offer.exam]) {
      acc[offer.exam] = [];
    }
    acc[offer.exam].push(offer);
    return acc;
  }, {} as Record<string, Offer[]>);

  // Get available exams
  const availableExams = Object.keys(groupedOffers).sort();

  // If no exam is selected, show exam selection
  if (!selectedExam) {
    return (
      <section className="py-16 md:py-24 bg-[#0F172A] w-full">
        <div className="w-full px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 max-w-7xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Garanta Sua Vaga
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-12">
              Qual exame você prestará?
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center max-w-4xl mx-auto">
              {availableExams.map((exam) => (
                <motion.button
                  key={exam}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedExam(exam)}
                  className="px-8 py-4 bg-[#E30613] hover:bg-[#c70410] text-white font-bold text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 min-w-[200px]"
                >
                  {exam}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  // Show selected exam carousel
  const examOffers = groupedOffers[selectedExam] || [];
  const modalityGroups = examOffers.reduce((acc, offer) => {
    if (!acc[offer.modality]) {
      acc[offer.modality] = [];
    }
    acc[offer.modality].push(offer);
    return acc;
  }, {} as Record<string, Offer[]>);

  return (
    <section className="py-16 md:py-24 bg-[#0F172A] w-full">
      <div className="w-full px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 max-w-7xl mx-auto"
        >
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setSelectedExam(null)}
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
          >
            ← Voltar
          </motion.button>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Garanta Sua Vaga
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Não perca essa oportunidade única de aprovação na OAB 1ª Fase
          </p>
        </motion.div>

        <div className="mb-16 w-full">
          <h3 className="text-2xl font-bold text-white mb-8 text-center max-w-7xl mx-auto">
            {selectedExam}
          </h3>

          <div className="max-w-7xl mx-auto">
            <Tabs defaultValue="Online" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="Online">Online</TabsTrigger>
                <TabsTrigger value="Presencial">Presencial</TabsTrigger>
              </TabsList>

              {Object.entries(modalityGroups).map(([modality, modalityOffers]) => (
                <TabsContent key={modality} value={modality} className="mt-6">
                  <Carousel
                    opts={{
                      align: "start",
                      loop: true,
                    }}
                    className="w-full"
                  >
                    <CarouselContent className="-ml-2 md:-ml-4">
                      {modalityOffers.map((offer, index) => (
                        <CarouselItem
                          key={`${offer.exam}-${offer.schedule}-${offer.modality}`}
                          className="pl-2 md:pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
                        >
                          <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                          >
                            <OfferCard
                              badge={offer.badge}
                              title={offer.title}
                              originalPrice={offer.originalPrice}
                              discountedPrice={offer.discountedPrice}
                              installment={offer.installment}
                              cta={offer.cta}
                              benefits={offer.benefits}
                              isPopular={offer.schedule === "90 dias"}
                              schedule={offer.schedule}
                            />
                          </motion.div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="hidden sm:flex -left-12" />
                    <CarouselNext className="hidden sm:flex -right-12" />
                  </Carousel>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  );
}