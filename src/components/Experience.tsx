"use client";

import { motion } from "framer-motion";

const timeline = [
  {
    role: "Ekip Lideri",
    company: "YBST Veri Bilimi Ekibi",
    location: "Bandırma",
    date: "Aralık 2025 - Haziran 2026",
    details: [
      "Beko ve GSS açık veri setleri projelerinde iş akışının planlanması ve görev atamalarının yönetilmesi.",
      "Ekip üyelerinin Python ile veri temizleme, EDA ve modelleme süreçlerinin uçtan uca koordine edilmesi.",
      "Haftalık teknik oturumların düzenlenmesi, code review yapılması ve proje takibinin sağlanması.",
      "2026 MII etkinliğinde veri bilim projeleri için ekip organizasyonu ve koordinasyonunun üstlenilmesi."
    ]
  },
  {
    role: "Bilgi Teknolojileri Stajyeri",
    company: "Social Office (TNC Group)",
    location: "Uzaktan",
    date: "Ekim 2025 - Kasım 2025",
    details: [
      "Excel, Python, Photoshop ve AutoCAD uygulamaları üzerinde çeşitli projeler geliştirildi.",
      "Microsoft Excel kullanılarak veri analizleri ve interaktif dashboard tasarımları yapıldı."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-white border-y border-gray-100">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">Deneyim</h2>
            <h3 className="text-3xl font-bold text-brand-900">Kariyer Geçmişim</h3>
          </motion.div>

          <div className="space-y-16 border-l-2 border-gray-100 pl-8 ml-4 md:ml-0 relative">
            {timeline.map((item, index) => (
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
                  <h4 className="text-2xl font-bold text-brand-900">{item.role}</h4>
                  <span className="text-sm font-medium text-gray-400">{item.date}</span>
                </div>
                
                <div className="flex items-center gap-4 mb-6">
                  <h5 className="text-lg font-semibold text-brand-800">{item.company}</h5>
                  <span className="text-sm text-gray-400 bg-gray-50 px-3 py-1 rounded-full">{item.location}</span>
                </div>

                <ul className="space-y-3">
                  {item.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-600 leading-relaxed font-light">
                      <div className="w-1.5 h-1.5 rounded-full bg-gray-300 mt-2.5 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
