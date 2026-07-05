"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">Hakkımda</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-brand-900 leading-snug">
              Merhaba, ben Betül. Bursa'da yaşayan, verilerin ardındaki hikayeleri bulmayı seven bir Veri Bilimi ve Yapay Zekâ tutkunuyum.
            </h3>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-16">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-6"
            >
              <h4 className="text-xl font-bold text-brand-900">Özet</h4>
              <p className="text-gray-600 leading-relaxed text-lg font-light">
                Veri analizi ve yapay zekâ alanlarında Python ve SQL kullanarak projeler geliştiren tutkulu bir Yönetim Bilişim Sistemleri öğrencisiyim. Gerçek veri setleri üzerinde veri analizi, tahminleme modelleri ve karar destek sistemleri oluşturarak iş problemlerine ölçülebilir çözümler ürettim.
              </p>
              <p className="text-gray-600 leading-relaxed text-lg font-light">
                Veri odaklı karar alma süreçlerine katkı sağlayacak Data Analytics ve AI rollerinde değer üretmeyi ve her geçen gün kendimi geliştirmeyi hedefliyorum.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h4 className="text-xl font-bold text-brand-900 mb-2">Eğitim</h4>
                <p className="text-lg text-gray-600 font-light">Yönetim Bilişim Sistemleri</p>
              </div>
              
              <div>
                <h4 className="text-xl font-bold text-brand-900 mb-2">Konum</h4>
                <p className="text-lg text-gray-600 font-light">Bursa, Türkiye</p>
              </div>

              <div>
                <h4 className="text-xl font-bold text-brand-900 mb-2">İlgi Alanları</h4>
                <p className="text-lg text-gray-600 font-light">Makine Öğrenmesi, Veri Bilimi, Derin Öğrenme, İş Zekası</p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
