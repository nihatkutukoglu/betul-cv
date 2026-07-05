"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "10+", label: "Veri Bilimi Projesi" },
  { value: "3+", label: "Yapay Zeka Modeli" },
  { value: "5+", label: "Sertifikasyon" },
  { value: "100%", label: "Veri Odaklılık" },
];

export default function QuickStats() {
  return (
    <section className="py-12 border-y border-gray-100 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-gray-100">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="flex flex-col items-center justify-center text-center"
            >
              <h3 className="text-4xl md:text-5xl font-bold tracking-tighter text-brand-900 mb-2">
                {stat.value}
              </h3>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
