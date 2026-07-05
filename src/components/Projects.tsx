"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Activity, TrendingUp, BarChart3 } from "lucide-react";

const projects = [
  {
    title: "Türkiye 7578 sayılı Kanun Kapsamında Karar Destek Sistemi (ANIVIA)",
    description: "1 Mayıs 2026'da yürürlüğe giren 7578 sayılı Kanun kapsamında, dijital platformlardaki oyunların yasal uyumluluk durumunun tespiti ve risk analizlerinin yapılması amacıyla geliştirilmiş kapsamlı karar destek sistemi. Selenium ve BeautifulSoup kullanılarak popüler oyun platformlarından ham veri çekilmiş, veri temizleme ve ön işleme adımları uygulanmıştır.",
    highlights: [
      { title: "Oyun Ekseni (Risk Sınıflandırması):", text: "Tematik içerikler (şiddet, korku vb.) XGBoost Sınıflandırma Algoritması ile taranarak yeni oyun yasası mevzuatına göre risk seviyeleri ayrıştırılmıştır. Model tehlikeli oyunları %85 (recall) oranında tahmin etmektedir." },
      { title: "Oyuncu Ekseni (Hibrit Model):", text: "Kullanıcı davranışları niyet, finansal hacim ve psikososyal yıkım boyutlarına göre K-Means ile kümelenerek 4 ana persona keşfedilmiş; yeni kullanıcılar Random Forest ile gerçek zamanlı sınıflandırılmıştır." },
      { title: "Veli Ekseni (Skorlama & Segmentasyon):", text: "Ebeveyn yaklaşımları literatür tabanlı faktör ağırlıkları ile puanlanarak 100 üzerinden 'Ebeveyn Denetim Skoru' üretilmiştir." }
    ],
    tech: ["Python", "XGBoost", "Random Forest", "K-Means", "Selenium", "BeautifulSoup"],
    link: "https://github.com/betultgumus",
    visualIcon: Activity
  },
  {
    title: "Beko Segmentasyon Analizi",
    description: "Selenium kullanılarak Beko web sitesinden dinamik ürün verileri çekilmiş; özellik mühendisliği (feature engineering) ile ürün skorlaması yapılmıştır. K-Means algoritması ile ürünler fiyat/performans temelli 6 stratejik segmente ayrılmış ve analiz sonuçları Streamlit ile interaktif bir dashboard'a dönüştürülmüştür.",
    highlights: [
      { title: "Veri Çekme & Özellik Mühendisliği:", text: "Selenium ile dinamik veriler toplanıp zenginleştirildi." },
      { title: "Kümeleme & Dashboard:", text: "K-Means ile 6 segmente ayrılan ürünler Streamlit üzerinden görselleştirildi." }
    ],
    tech: ["Python", "K-Means", "Selenium", "Streamlit", "Scikit-learn"],
    link: "https://github.com/betultgumus",
    visualIcon: TrendingUp
  },
  {
    title: "Türkiye Dijital Oyun Pazarında Fiyat Analizi",
    description: "Selenium ve BeautifulSoup kullanılarak oyun platformlarından veri çekilmiş, veriler temizlenerek anlamlı hale getirilmiştir. Regresyon modelleri kullanılarak dinamik oyun fiyatlarının tahminlemesi gerçekleştirilmiştir.",
    highlights: [
      { title: "Web Scraping:", text: "Oyun platformlarından Selenium ve BeautifulSoup ile ham veri elde edildi." },
      { title: "Tahmin Modeli:", text: "Regresyon teknikleri kullanılarak dinamik fiyat tahmini sağlandı." }
    ],
    tech: ["Python", "Linear Regression", "BeautifulSoup", "Selenium"],
    link: "https://github.com/betultgumus",
    visualIcon: BarChart3
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">Projeler</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-brand-900">Son Çalışmalarım</h3>
          </motion.div>

          <div className="space-y-24 md:space-y-32">
            {projects.map((project, index) => {
              const Icon = project.visualIcon;
              return (
                <div key={index} className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
                  
                  {/* Visual Side (Apple style clean card) */}
                  <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="w-full lg:w-5/12 h-[350px] md:h-[450px] bg-gray-50 rounded-3xl border border-gray-100 flex flex-col items-center justify-center relative overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-100/50" />
                    
                    {/* Animated Icon / Mock Graphic */}
                    <motion.div 
                      animate={{ y: [-5, 5, -5] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="z-10 p-6 bg-white rounded-2xl shadow-sm mb-6"
                    >
                      <Icon size={48} className="text-brand-900" strokeWidth={1.5} />
                    </motion.div>
                    
                    <div className="z-10 text-center px-8">
                      <h4 className="font-bold text-brand-900 mb-2">{project.title.split(" (")[0]}</h4>
                      <p className="text-xs text-gray-400 font-mono">System Analytics Preview</p>
                    </div>

                    {/* Minimal decorative bars */}
                    <div className="absolute bottom-0 left-0 w-full flex items-end justify-center gap-2 px-12 pb-8 opacity-40">
                      {[40, 70, 45, 90, 60, 80, 50].map((h, i) => (
                        <div key={i} className="w-8 bg-gray-300 rounded-t-sm" style={{ height: `${h}px` }} />
                      ))}
                    </div>
                  </motion.div>

                  {/* Content Side */}
                  <motion.div 
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="w-full lg:w-7/12"
                  >
                    <h3 className="text-2xl md:text-3xl font-bold text-brand-900 mb-6 leading-tight">
                      {project.title}
                    </h3>
                    
                    <p className="text-gray-600 text-lg leading-relaxed font-light mb-8">
                      {project.description}
                    </p>

                    <div className="space-y-4 mb-10">
                      {project.highlights.map((highlight, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-brand-900 mt-2.5 flex-shrink-0" />
                          <p className="text-gray-600 leading-relaxed font-light">
                            <strong className="text-brand-900 font-semibold">{highlight.title}</strong> {highlight.text}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map((t, i) => (
                        <span key={i} className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-600">
                          {t}
                        </span>
                      ))}
                    </div>

                    {project.link !== "#" && (
                      <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-brand-900 font-bold hover:text-gray-500 transition-colors">
                        Projeyi İncele <ArrowUpRight size={18} />
                      </a>
                    )}
                  </motion.div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
