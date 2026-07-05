"use client";

import { motion } from "framer-motion";

const skills = [
  { category: "Veri Bilimi", items: ["Veri Analizi", "Makine Öğrenmesi", "İstatistiksel Modelleme", "Veri Temizleme", "EDA"] },
  { category: "Programlama", items: ["Python", "SQL"] },
  { category: "Kütüphaneler", items: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn"] },
  { category: "Araçlar", items: ["Jupyter Notebook", "Kaggle", "Git", "Excel"] },
  { category: "Sertifikalar", items: ["Miuul Data Scientist Bootcamp", "Google Data Analytics", "IBM Data Science"] }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-gray-50 border-y border-gray-100">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">Uzmanlık & Yetenekler</h2>
            <h3 className="text-3xl font-bold text-brand-900">Teknoloji Yığınım</h3>
          </motion.div>

          <div className="space-y-12">
            {skills.map((skillGroup, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8 items-start"
              >
                <div className="md:col-span-1">
                  <h4 className="text-lg font-bold text-brand-900">{skillGroup.category}</h4>
                </div>
                <div className="md:col-span-3 flex flex-wrap gap-3">
                  {skillGroup.items.map((item, i) => (
                    <span 
                      key={i} 
                      className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
