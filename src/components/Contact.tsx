"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-2xl mx-auto text-center">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-5xl font-bold tracking-tight text-brand-900 mb-6">Birlikte Çalışalım.</h2>
            <p className="text-xl text-gray-500 font-light">
              Yeni projelere ve fırsatlara her zaman açığım. İletişime geçmekten çekinmeyin.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16"
          >
            <a href="mailto:betultgumus@gmail.com" className="flex items-center gap-3 text-lg font-medium text-brand-900 hover:text-gray-500 transition-colors">
              <Mail size={20} />
              betultgumus@gmail.com
            </a>
            <span className="hidden sm:block text-gray-300">|</span>
            <a href="tel:+905385447898" className="flex items-center gap-3 text-lg font-medium text-brand-900 hover:text-gray-500 transition-colors">
              <Phone size={20} />
              +90 538 544 78 98
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <div className="flex gap-4">
              <a href="https://linkedin.com/in/betultgumus" target="_blank" rel="noreferrer" className="w-14 h-14 rounded-full bg-gray-50 flex items-center justify-center text-brand-900 hover:bg-gray-200 transition-colors">
                <FaLinkedin size={24} />
              </a>
              <a href="https://github.com/betultgumus" target="_blank" rel="noreferrer" className="w-14 h-14 rounded-full bg-gray-50 flex items-center justify-center text-brand-900 hover:bg-gray-200 transition-colors">
                <FaGithub size={24} />
              </a>
            </div>
            
            <a href="/Betul_Tuba_Gumus_CV_fotografli.pdf" download="Betul_Tuba_Gumus_CV.pdf" target="_blank" className="px-8 py-4 rounded-full bg-brand-900 text-white font-medium flex items-center gap-2 hover:bg-gray-800 transition-colors">
              <Download size={18} />
              Özgeçmişimi İndir
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
