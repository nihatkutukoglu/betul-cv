"use client";

import { motion } from "framer-motion";

const educationData = [
  {
    school: "Bandırma Onyedi Eylül Üniversitesi",
    degree: "Yönetim Bilişim Sistemleri (Lisans)",
    date: "09/2023 - 06/2027",
    location: "Balıkesir",
    gpa: "3,27 / 4,00",
    details: "İlgili Dersler: Veri Tabanı Yönetim Sistemleri, İstatistik, Veri Madenciliği, Yapay Zekâ Uygulamaları, Makine Öğrenmesi, Sağlıkta Yapay Zeka"
  },
  {
    school: "Anadolu Üniversitesi",
    degree: "Coğrafi Bilgi Sistemleri (Ön Lisans - Açıköğretim)",
    date: "10/2024 - 09/2026",
    location: "Uzaktan",
    gpa: "2,72 / 4,00",
    details: ""
  }
];

export default function Education() {
  return (
    <section className="py-24 bg-gray-50 border-y border-gray-100">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">Eğitim</h2>
            <h3 className="text-3xl font-bold text-brand-900">Akademik Geçmişim</h3>
          </motion.div>

          <div className="space-y-12 border-l-2 border-gray-200 pl-8 ml-4 md:ml-0 relative">
            {educationData.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[43px] top-1.5 w-5 h-5 rounded-full border-4 border-white bg-brand-900" />
                
                <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 mb-2">
                  <h4 className="text-2xl font-bold text-brand-900">{item.school}</h4>
                  <span className="text-sm font-medium text-gray-400">{item.date}</span>
                </div>
                
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <h5 className="text-lg font-semibold text-brand-800">{item.degree}</h5>
                  <span className="text-sm text-gray-500 font-medium px-3 py-1 bg-white border border-gray-200 rounded-full">GANO: {item.gpa}</span>
                  {item.location !== "Uzaktan" && (
                    <span className="text-sm text-gray-400">{item.location}</span>
                  )}
                </div>

                {item.details && (
                  <p className="text-gray-600 leading-relaxed font-light text-sm">
                    {item.details}
                  </p>
                )}
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
