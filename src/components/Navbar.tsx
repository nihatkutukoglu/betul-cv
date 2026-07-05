"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { name: "Özet", href: "#about" },
  { name: "Uzmanlık", href: "#skills" },
  { name: "Deneyim", href: "#experience" },
  { name: "Projeler", href: "#projects" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md border-b border-gray-100 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link href="#" className="font-bold text-xl tracking-tighter text-brand-900">
          Betül.
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-500 hover:text-brand-900 transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <div className="flex items-center gap-4">
            <a
              href="/Betul_Tuba_Gumus_CV_fotografli.pdf"
              download="Betul_Tuba_Gumus_CV.pdf"
              className="px-5 py-2 rounded-full bg-white border border-gray-200 text-brand-900 text-sm font-medium hover:bg-gray-50 transition-colors hidden lg:block"
            >
              CV İndir
            </a>
            <a
              href="#contact"
              className="px-5 py-2 rounded-full bg-brand-900 text-white text-sm font-medium hover:bg-gray-800 transition-colors"
            >
              İletişim
            </a>
          </div>
        </nav>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden text-brand-900"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 flex flex-col items-center py-8 gap-6 shadow-xl"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-gray-600 hover:text-brand-900"
            >
              {link.name}
            </Link>
          ))}
          <div className="flex flex-col gap-3 mt-2 w-full px-8">
            <a
              href="/Betul_Tuba_Gumus_CV_fotografli.pdf"
              download="Betul_Tuba_Gumus_CV.pdf"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full px-8 py-3 rounded-full bg-gray-100 text-brand-900 font-medium text-center"
            >
              CV İndir
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full px-8 py-3 rounded-full bg-brand-900 text-white font-medium text-center"
            >
              İletişim
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
