"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-1/2 flex flex-col items-start"
          >
            <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-gray-100 text-gray-600 text-sm font-medium tracking-wide">
              Yönetim Bilişim Sistemleri
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-[5rem] font-bold tracking-tight text-brand-900 leading-[1.05] mb-6">
              Veri ile <br />
              Geleceği <br />
              Şekillendir.
            </h1>
            
            <p className="text-xl text-gray-500 font-light leading-relaxed mb-10 max-w-lg">
              Yapay Zekâ ve Veri Analitiği alanlarında değer yaratan, ölçülebilir ve ölçeklenebilir çözümler üretiyorum.
            </p>
            
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <a href="#projects" className="px-8 py-4 rounded-full bg-brand-900 text-white font-medium flex items-center gap-2 hover:bg-gray-800 transition-colors">
                Projeleri İncele
                <ArrowRight size={18} />
              </a>
              
              <a href="/Betul_Tuba_Gumus_CV_fotografli.pdf" download="Betul_Tuba_Gumus_CV.pdf" target="_blank" className="px-8 py-4 rounded-full bg-white border border-gray-200 text-brand-900 font-medium flex items-center gap-2 hover:bg-gray-50 transition-colors">
                <Download size={18} />
                CV İndir
              </a>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="w-full lg:w-1/2 flex justify-center lg:justify-end"
          >
            <div className="relative w-[300px] h-[400px] md:w-[400px] md:h-[500px] rounded-3xl overflow-hidden bg-gray-100">
               <Image 
                  src="/profile.png" 
                  alt="Betül Tuba Gümüş" 
                  fill
                  className="object-cover object-top mix-blend-multiply opacity-90"
                  priority
               />
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
