"use client";

import { motion } from "framer-motion";
import { Award, BookOpen } from "lucide-react";

const certifications = [
  {
    title: "Google Yapay Zeka ve Teknoloji Akademisi",
    issuer: "Google",
    date: "Aralık 2025 - Devam Ediyor",
    details: "Google Proje Yönetimi, Web Uygulama Geliştirme ve Derin Öğrenme eğitimleri kapsamında; Ideathon, Hackathon ve Datathon etkinliklerinde aktif proje geliştirme süreci."
  },
  {
    title: "Veri Bilimi ve Makine Öğrenmesi 2026: 100 Günlük Kamp",
    issuer: "Miuul / Vahit Keskin",
    date: "Şubat 2026",
    details: "Keşifçi Veri Analizi (EDA) ve Özellik Mühendisliği süreçlerinin uçtan uca uygulanması; sınıflandırma, regresyon ve kümeleme algoritmalarının geliştirilerek canlıya alınması (Deployment)."
  }
];

export default function Certifications() {
  return (
    <section className="py-24 bg-gray-50 border-t border-gray-100">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">Sertifikalar & Eğitim Kampları</h2>
            <h3 className="text-3xl font-bold text-brand-900">Eğitim ve Başarılar</h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {certifications.map((cert, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm"
              >
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mb-6">
                  <BookOpen size={24} className="text-brand-900" />
                </div>
                <h4 className="text-xl font-bold text-brand-900 mb-2">{cert.title}</h4>
                <div className="flex justify-between items-center mb-4">
                  <p className="text-sm font-semibold text-brand-800">{cert.issuer}</p>
                  <p className="text-xs text-gray-400 font-medium px-3 py-1 bg-gray-50 rounded-full">{cert.date}</p>
                </div>
                <p className="text-gray-600 font-light leading-relaxed">
                  {cert.details}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
