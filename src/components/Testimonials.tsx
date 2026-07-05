"use client";

import { motion } from "framer-motion";

const references = [
  {
    name: "Deniz Alkan",
    title: "Senior Data Lead, Beko/Arçelik",
    email: "denizalkan95@gmail.com"
  },
  {
    name: "Cemal Yüksel",
    title: "Arş. Gör., Bandırma Onyedi Eylül Üni.",
    email: "cyuksel@bandirma.edu.tr"
  },
  {
    name: "Murat Dinç",
    title: "Microsoft MVP, DİAS Teknoloji",
    email: "mrtdncc@gmail.com"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white border-t border-gray-100">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-5xl mx-auto text-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">Referanslar</h2>
            <h3 className="text-3xl font-bold text-brand-900">Birlikte Çalıştığım Kişiler</h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {references.map((ref, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-gray-50 rounded-3xl border border-gray-100 flex flex-col items-center"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-xl font-bold text-brand-900 shadow-sm mb-6">
                  {ref.name.charAt(0)}
                </div>
                <h4 className="text-lg font-bold text-brand-900 mb-1">{ref.name}</h4>
                <p className="text-sm text-gray-500 font-medium mb-4">{ref.title}</p>
                <a href={`mailto:${ref.email}`} className="text-sm text-gray-400 hover:text-brand-900 transition-colors">
                  {ref.email}
                </a>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
