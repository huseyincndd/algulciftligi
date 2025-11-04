'use client';

import Image from "next/image";
import ReelsGallery from "./components/ReelsGallery";
import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Refs for scroll animations
  const aboutRef = useRef(null);
  const valuesRef = useRef(null);
  const productsRef = useRef(null);
  const pricingRef = useRef(null);
  const processRef = useRef(null);
  const testimonialsRef = useRef(null);
  const contactRef = useRef(null);

  const aboutInView = useInView(aboutRef, { once: true, margin: "-100px" });
  const valuesInView = useInView(valuesRef, { once: true, margin: "-100px" });
  const productsInView = useInView(productsRef, { once: true, margin: "-100px" });
  const pricingInView = useInView(pricingRef, { once: true, margin: "-100px" });
  const processInView = useInView(processRef, { once: true, margin: "-100px" });
  const testimonialsInView = useInView(testimonialsRef, { once: true, margin: "-100px" });
  const contactInView = useInView(contactRef, { once: true, margin: "-100px" });

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 w-full bg-white/97 backdrop-blur-2xl z-50 border-b border-gray-200/50 shadow-[0_2px_20px_rgba(0,0,0,0.06)]"
      >
        <div className="max-w-7xl mx-auto px-8 lg:px-12">
          <div className="flex items-center justify-between h-28">
            {/* Logo */}
            <a href="#anasayfa" className="flex items-center gap-5 group">
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-br from-[#6B7B5A]/30 via-[#5A6A49]/20 to-[#4A5A39]/10 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-700 opacity-60 group-hover:opacity-100"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent rounded-3xl"></div>
                <div className="relative w-20 h-20 rounded-3xl overflow-hidden shadow-[0_8px_24px_rgba(107,123,90,0.25)] group-hover:shadow-[0_12px_32px_rgba(107,123,90,0.35)] transition-all duration-500 group-hover:scale-110 ring-2 ring-white/50">
                  <Image
                    src="https://villaqrmenu.b-cdn.net/algul/algullogo.jpg"
                    alt="Algül Çiftliği Logo"
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                    priority
                  />
                </div>
              </div>
              <div className="flex flex-col justify-center">
                <div className="text-3xl font-bold text-[#6B7B5A] group-hover:text-[#5A6A49] transition-colors duration-300 tracking-tight leading-tight">
                  Algül Çiftliği
                </div>
                <div className="text-xs text-gray-600 font-semibold tracking-[0.15em] uppercase mt-1.5 opacity-80">Doğal Ürünler</div>
              </div>
            </a>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-1 bg-white/60 backdrop-blur-sm rounded-2xl p-1.5 shadow-inner border border-gray-100/50">
              <a 
                href="#anasayfa" 
                className="px-6 py-3 text-sm font-semibold text-gray-700 hover:text-[#6B7B5A] rounded-xl transition-all duration-300 relative group overflow-hidden"
              >
                <span className="relative z-10">Ana Sayfa</span>
                <span className="absolute inset-0 bg-gradient-to-br from-[#FAF7F2] via-[#F5F1E8] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></span>
                <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-transparent via-[#6B7B5A]/60 to-transparent group-hover:w-4/5 rounded-full transition-all duration-300"></span>
              </a>
              <a 
                href="#hakkimizda" 
                className="px-6 py-3 text-sm font-semibold text-gray-700 hover:text-[#6B7B5A] rounded-xl transition-all duration-300 relative group overflow-hidden"
              >
                <span className="relative z-10">Hakkımızda</span>
                <span className="absolute inset-0 bg-gradient-to-br from-[#FAF7F2] via-[#F5F1E8] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></span>
                <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-transparent via-[#6B7B5A]/60 to-transparent group-hover:w-4/5 rounded-full transition-all duration-300"></span>
              </a>
              <a 
                href="#urunlerimiz" 
                className="px-6 py-3 text-sm font-semibold text-gray-700 hover:text-[#6B7B5A] rounded-xl transition-all duration-300 relative group overflow-hidden"
              >
                <span className="relative z-10">Ürünlerimiz</span>
                <span className="absolute inset-0 bg-gradient-to-br from-[#FAF7F2] via-[#F5F1E8] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></span>
                <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-transparent via-[#6B7B5A]/60 to-transparent group-hover:w-4/5 rounded-full transition-all duration-300"></span>
              </a>
              <a 
                href="#fiyatlistesi" 
                className="px-6 py-3 text-sm font-semibold text-gray-700 hover:text-[#6B7B5A] rounded-xl transition-all duration-300 relative group overflow-hidden"
              >
                <span className="relative z-10">Fiyat Listesi</span>
                <span className="absolute inset-0 bg-gradient-to-br from-[#FAF7F2] via-[#F5F1E8] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></span>
                <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-transparent via-[#6B7B5A]/60 to-transparent group-hover:w-4/5 rounded-full transition-all duration-300"></span>
              </a>
              <a 
                href="#galeri" 
                className="px-6 py-3 text-sm font-semibold text-gray-700 hover:text-[#6B7B5A] rounded-xl transition-all duration-300 relative group overflow-hidden"
              >
                <span className="relative z-10">Galeri</span>
                <span className="absolute inset-0 bg-gradient-to-br from-[#FAF7F2] via-[#F5F1E8] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></span>
                <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-transparent via-[#6B7B5A]/60 to-transparent group-hover:w-4/5 rounded-full transition-all duration-300"></span>
              </a>
              <a 
                href="#iletisim" 
                className="px-6 py-3 text-sm font-semibold text-gray-700 hover:text-[#6B7B5A] rounded-xl transition-all duration-300 relative group overflow-hidden"
              >
                <span className="relative z-10">İletişim</span>
                <span className="absolute inset-0 bg-gradient-to-br from-[#FAF7F2] via-[#F5F1E8] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></span>
                <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-transparent via-[#6B7B5A]/60 to-transparent group-hover:w-4/5 rounded-full transition-all duration-300"></span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-3 text-gray-700 hover:text-[#6B7B5A] hover:bg-[#FAF7F2] rounded-xl transition-all duration-300 relative z-50"
              aria-label="Menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          <div className={`md:hidden absolute top-full left-0 right-0 bg-white/98 backdrop-blur-2xl border-t border-gray-200/50 shadow-[0_4px_30px_rgba(0,0,0,0.08)] transition-all duration-500 ease-in-out ${
            mobileMenuOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
          }`}>
            <div className="px-6 py-6 space-y-2">
              <a 
                href="#anasayfa" 
                onClick={() => setMobileMenuOpen(false)}
                className="block px-5 py-3.5 text-base font-semibold text-gray-700 hover:text-[#6B7B5A] hover:bg-gradient-to-r hover:from-[#FAF7F2] hover:to-transparent rounded-xl transition-all duration-300 relative group"
              >
                <span className="relative z-10 flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6B7B5A] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  Ana Sayfa
                </span>
                <span className="absolute left-0 top-1/2 transform -translate-y-1/2 w-0 h-full bg-gradient-to-r from-[#FAF7F2] to-transparent group-hover:w-full transition-all duration-300 rounded-xl"></span>
              </a>
              <a 
                href="#hakkimizda" 
                onClick={() => setMobileMenuOpen(false)}
                className="block px-5 py-3.5 text-base font-semibold text-gray-700 hover:text-[#6B7B5A] hover:bg-gradient-to-r hover:from-[#FAF7F2] hover:to-transparent rounded-xl transition-all duration-300 relative group"
              >
                <span className="relative z-10 flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6B7B5A] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  Hakkımızda
                </span>
                <span className="absolute left-0 top-1/2 transform -translate-y-1/2 w-0 h-full bg-gradient-to-r from-[#FAF7F2] to-transparent group-hover:w-full transition-all duration-300 rounded-xl"></span>
              </a>
              <a 
                href="#urunlerimiz" 
                onClick={() => setMobileMenuOpen(false)}
                className="block px-5 py-3.5 text-base font-semibold text-gray-700 hover:text-[#6B7B5A] hover:bg-gradient-to-r hover:from-[#FAF7F2] hover:to-transparent rounded-xl transition-all duration-300 relative group"
              >
                <span className="relative z-10 flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6B7B5A] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  Ürünlerimiz
                </span>
                <span className="absolute left-0 top-1/2 transform -translate-y-1/2 w-0 h-full bg-gradient-to-r from-[#FAF7F2] to-transparent group-hover:w-full transition-all duration-300 rounded-xl"></span>
              </a>
              <a 
                href="#fiyatlistesi" 
                onClick={() => setMobileMenuOpen(false)}
                className="block px-5 py-3.5 text-base font-semibold text-gray-700 hover:text-[#6B7B5A] hover:bg-gradient-to-r hover:from-[#FAF7F2] hover:to-transparent rounded-xl transition-all duration-300 relative group"
              >
                <span className="relative z-10 flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6B7B5A] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  Fiyat Listesi
                </span>
                <span className="absolute left-0 top-1/2 transform -translate-y-1/2 w-0 h-full bg-gradient-to-r from-[#FAF7F2] to-transparent group-hover:w-full transition-all duration-300 rounded-xl"></span>
              </a>
              <a 
                href="#galeri" 
                onClick={() => setMobileMenuOpen(false)}
                className="block px-5 py-3.5 text-base font-semibold text-gray-700 hover:text-[#6B7B5A] hover:bg-gradient-to-r hover:from-[#FAF7F2] hover:to-transparent rounded-xl transition-all duration-300 relative group"
              >
                <span className="relative z-10 flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6B7B5A] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  Galeri
                </span>
                <span className="absolute left-0 top-1/2 transform -translate-y-1/2 w-0 h-full bg-gradient-to-r from-[#FAF7F2] to-transparent group-hover:w-full transition-all duration-300 rounded-xl"></span>
              </a>
              <a 
                href="#iletisim" 
                onClick={() => setMobileMenuOpen(false)}
                className="block px-5 py-3.5 text-base font-semibold text-gray-700 hover:text-[#6B7B5A] hover:bg-gradient-to-r hover:from-[#FAF7F2] hover:to-transparent rounded-xl transition-all duration-300 relative group"
              >
                <span className="relative z-10 flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6B7B5A] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  İletişim
                </span>
                <span className="absolute left-0 top-1/2 transform -translate-y-1/2 w-0 h-full bg-gradient-to-r from-[#FAF7F2] to-transparent group-hover:w-full transition-all duration-300 rounded-xl"></span>
              </a>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="anasayfa" className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
        <Image
            src="https://akcamzeytincilik.com/images/BANNER1.jpg"
            alt="Çiftlik manzarası"
            fill
            className="object-cover brightness-75"
          priority
        />
        </motion.div>
        <div className="relative z-10 text-center text-white px-6 max-w-4xl">
          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            Doğanın En Saf<br />Lezzetleri
          </motion.h1>
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="text-xl md:text-2xl mb-8 opacity-95"
          >
            Manisa topraklarından sofranıza ulaşan el emeği, göz nuru ürünler
          </motion.p>
          <motion.a 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
            whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(107, 123, 90, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            href="#urunlerimiz" 
            className="inline-block bg-[#6B7B5A] text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-[#5A6A49] transition-all"
          >
            Ürünlerimizi Keşfedin
          </motion.a>
        </div>
      </section>

      {/* About Section */}
      <section id="hakkimizda" ref={aboutRef} className="py-24 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={aboutInView ? { x: 0, opacity: 1 } : { x: -50, opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-[#6B7B5A] mb-6">
                Geleneksel Üretim,<br />Modern Kalite
              </h2>
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={aboutInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg text-gray-700 mb-4 leading-relaxed"
              >
                Şehzadeler, Manisa'nın bereketli topraklarında, kuşaklar boyu süren tarım bilgisini 
                modern kalite standartlarıyla birleştiriyoruz.
              </motion.p>
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={aboutInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg text-gray-700 mb-4 leading-relaxed"
              >
                Algül Çiftliği olarak, zeytinyağından bala, domates sosundan erik suyuna kadar 
                tüm ürünlerimizi kendi tarlalarımızda, katkısız ve tamamen doğal yöntemlerle üretiyoruz.
              </motion.p>
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={aboutInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-lg text-gray-700 leading-relaxed"
              >
                Her ürünümüz, ailemizin emeğini ve doğaya olan saygımızı yansıtır.
              </motion.p>
            </motion.div>
            <motion.div 
              initial={{ x: 50, opacity: 0, scale: 0.95 }}
              animate={aboutInView ? { x: 0, opacity: 1, scale: 1 } : { x: 50, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="https://villaqrmenu.b-cdn.net/algul/%F0%9F%8D%83%20Alg%C3%BCl%20%C3%87iftli%C4%9Fi%20-%20Do%C4%9Fal%20%C3%9Cr%C3%BCnlerDal%C4%B1ndan%20sofran%C4%B1za%20uzanan%20%25100%20katk%C4%B1s%C4%B1z%20lezzetler%20%F0%9F%8C%BF%F0%9F%8D%AF%20Do%C4%9Fal%20ba%20(1).jpg"
                alt="Çiftlik"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={valuesRef} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={valuesInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#6B7B5A] mb-4">
              Değerlerimiz
            </h2>
            <p className="text-xl text-gray-600">
              Üretimde benimsediğimiz temel ilkeler
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: "🌱", title: "Organik Üretim", desc: "Kimyasal gübre ve pestisit kullanmadan, tamamen doğal yöntemlerle üretim" },
              { icon: "🤝", title: "El Emeği", desc: "Her aşamada özenle, el emeğiyle ve titizlikle üretilmiş ürünler" },
              { icon: "♻️", title: "Sürdürülebilirlik", desc: "Gelecek nesillere temiz bir dünya bırakmak için çevre dostu üretim" },
              { icon: "✨", title: "Kalite", desc: "Her üründe en yüksek kalite standardı ve hijyen kuralları" }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                animate={valuesInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.03, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                className="text-center p-8 rounded-2xl bg-[#FAF7F2] hover:shadow-lg transition-all"
              >
                <motion.div 
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-20 h-20 mx-auto mb-6 bg-[#6B7B5A] rounded-full flex items-center justify-center text-4xl"
                >
                  {value.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="urunlerimiz" ref={productsRef} className="py-24 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={productsInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#6B7B5A] mb-4">
              Ürünlerimiz
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              El emeği ile üretilmiş, doğal ve sağlıklı ürünlerimiz
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Zeytinyağı */}
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={productsInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
              transition={{ duration: 0.6, delay: 0 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-80">
                <Image
                  src="https://villaqrmenu.b-cdn.net/algul/%F0%9F%8D%83%20Her%20lokmada%20do%C4%9Fay%C4%B1%20hisset!Alg%C3%BCl%20%C3%87iftli%C4%9Fi%E2%80%99nde%20topra%C4%9F%C4%B1n%20bereketi%20sofran%C4%B1za%20ta%C5%9F%C4%B1n%C4%B1yor.Katk%C4%B1s%C4%B1z%2C%20.jpg"
                  alt="Zeytinyağı"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Zeytinyağı</h3>
                <p className="text-gray-200">
                  Soğuk sıkım, filtre edilmemiş, erken hasat zeytinyağı
                </p>
              </div>
            </motion.div>

            {/* Bal */}
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={productsInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-80">
                <Image
                  src="https://villaqrmenu.b-cdn.net/algul/%F0%9F%8D%83%20Alg%C3%BCl%20%C3%87iftli%C4%9Fi%20-%20Do%C4%9Fal%20%C3%9Cr%C3%BCnlerDal%C4%B1ndan%20sofran%C4%B1za%20uzanan%20%25100%20katk%C4%B1s%C4%B1z%20lezzetler%20%F0%9F%8C%BF%F0%9F%8D%AF%20Do%C4%9Fal%20ba%20(1).jpg"
                  alt="Bal"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Doğal Bal</h3>
                <p className="text-gray-200">
                  Katkısız, süzme çiçek balı
                </p>
              </div>
            </motion.div>

            {/* Sirke */}
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={productsInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-80">
                <Image
                  src="https://villaqrmenu.b-cdn.net/algul/%F0%9F%8C%B1%20Do%C4%9Fan%C4%B1n%20ritminde%2C%20eme%C4%9Fin%20izinde...Alg%C3%BCl%20%C3%87iftli%C4%9Fi%E2%80%99nde%20her%20%C3%BCr%C3%BCn%3B%20sevgiyle%20yeti%C5%9Fen%2C%20do%C4%9Fall%C4%B1%C4%9F%C4%B1yla.jpg"
                  alt="Sirke"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Doğal Sirke</h3>
                <p className="text-gray-200">
                  Geleneksel yöntemlerle üretilmiş üzüm sirkesi
                </p>
              </div>
            </motion.div>

            {/* Erik Suyu */}
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={productsInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-80">
                <Image
                  src="https://villaqrmenu.b-cdn.net/algul/%F0%9F%A5%AC%20Do%C4%9Fadan%20gelen%20tazelik%2C%20sofralar%C4%B1n%C4%B1za%20sa%C4%9Fl%C4%B1k%20katar.Alg%C3%BCl%20%C3%87iftli%C4%9Fi%E2%80%99nde%20her%20%C3%BCr%C3%BCn%2C%20topra%C4%9F%C4%B1n%20berek.jpg"
                  alt="Erik"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Erik Suyu</h3>
                <p className="text-gray-200">
                  Manisa'nın ünlü eriklerinden taze sıkılmış
                </p>
              </div>
            </motion.div>

            {/* Domates Sosu */}
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={productsInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-80">
                <Image
                  src="https://www.eatthis.com/wp-content/uploads/sites/4/2019/04/tomato-sauce-in-wooden-bowl.jpg?quality=82&strip=all"
                  alt="Domates"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Domates Sosu</h3>
                <p className="text-gray-200">
                  El yapımı, geleneksel domates sosu
                </p>
              </div>
            </motion.div>

            {/* Extra Product Slot */}
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={productsInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-80">
                <Image
                  src="https://villaqrmenu.b-cdn.net/algul/%F0%9F%8D%83%20Her%20lokmada%20do%C4%9Fay%C4%B1%20hisset!Alg%C3%BCl%20%C3%87iftli%C4%9Fi%E2%80%99nde%20topra%C4%9F%C4%B1n%20bereketi%20sofran%C4%B1za%20ta%C5%9F%C4%B1n%C4%B1yor.Katk%C4%B1s%C4%B1z%2C%20.jpg"
                  alt="Salça"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Ev Yapımı Salça</h3>
                <p className="text-gray-200">
                  Güneşte kurutulmuş biber ve domates salçası
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing List Section */}
      <section id="fiyatlistesi" ref={pricingRef} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={pricingInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#6B7B5A] mb-4">
              Fiyat Listesi
            </h2>
            <p className="text-xl text-gray-600">
              Doğal ürünlerimizin güncel fiyatları
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto space-y-12">
            {/* Meyve Suları */}
            <motion.div 
              initial={{ x: -50, opacity: 0 }}
              animate={pricingInView ? { x: 0, opacity: 1 } : { x: -50, opacity: 0 }}
              transition={{ duration: 0.6, delay: 0 }}
              whileHover={{ scale: 1.02 }}
              className="bg-[#FAF7F2] rounded-2xl p-8 shadow-lg"
            >
              <h3 className="text-2xl font-bold text-[#6B7B5A] mb-6 pb-4 border-b-2 border-[#6B7B5A]/20">
                Meyve Suları
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0">
                  <div>
                    <div className="font-semibold text-gray-800">Angel Erik Suyu</div>
                  </div>
                  <div className="text-lg font-bold text-[#6B7B5A]">617,00 ₺</div>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0">
                  <div>
                    <div className="font-semibold text-gray-800">Angel Ayva Suyu</div>
                  </div>
                  <div className="text-lg font-bold text-[#6B7B5A]">617,00 ₺</div>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0">
                  <div>
                    <div className="font-semibold text-gray-800">Domates Sosu</div>
                    <div className="text-sm text-gray-600 mt-1">(%100 Meyve Suyu - Şeker Katkısız)</div>
                  </div>
                  <div className="text-lg font-bold text-[#6B7B5A]">577,00 ₺</div>
                </div>
              </div>
            </motion.div>

            {/* Zeytinyağı & Pekmez */}
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              animate={pricingInView ? { x: 0, opacity: 1 } : { x: 50, opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-[#FAF7F2] rounded-2xl p-8 shadow-lg"
            >
              <h3 className="text-2xl font-bold text-[#6B7B5A] mb-6 pb-4 border-b-2 border-[#6B7B5A]/20">
                Zeytinyağı & Pekmez
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0">
                  <div>
                    <div className="font-semibold text-gray-800">Hakiki Sızma Zeytinyağı</div>
                  </div>
                  <div className="text-lg font-bold text-[#6B7B5A]">300,00 ₺ / litre</div>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0">
                  <div>
                    <div className="font-semibold text-gray-800">Efes Parası Üzümü Pekmezi</div>
                  </div>
                  <div className="text-lg font-bold text-[#6B7B5A]">500,00 ₺</div>
                </div>
              </div>
            </motion.div>

            {/* Ballar */}
            <motion.div 
              initial={{ x: -50, opacity: 0 }}
              animate={pricingInView ? { x: 0, opacity: 1 } : { x: -50, opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
              className="bg-[#FAF7F2] rounded-2xl p-8 shadow-lg"
            >
              <h3 className="text-2xl font-bold text-[#6B7B5A] mb-6 pb-4 border-b-2 border-[#6B7B5A]/20">
                Ballar
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0">
                  <div className="font-semibold text-gray-800">Çam Balı</div>
                  <div className="text-lg font-bold text-[#6B7B5A]">700,00 ₺</div>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0">
                  <div className="font-semibold text-gray-800">Çiçek Balı</div>
                  <div className="text-lg font-bold text-[#6B7B5A]">900,00 ₺</div>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0">
                  <div className="font-semibold text-gray-800">Diken Balı</div>
                  <div className="text-lg font-bold text-[#6B7B5A]">700,00 ₺</div>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0">
                  <div className="font-semibold text-gray-800">Çörek Otu Balı</div>
                  <div className="text-lg font-bold text-[#6B7B5A]">700,00 ₺</div>
                </div>
              </div>
            </motion.div>

            {/* Sirkeler */}
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              animate={pricingInView ? { x: 0, opacity: 1 } : { x: 50, opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ scale: 1.02 }}
              className="bg-[#FAF7F2] rounded-2xl p-8 shadow-lg"
            >
              <h3 className="text-2xl font-bold text-[#6B7B5A] mb-6 pb-4 border-b-2 border-[#6B7B5A]/20">
                Sirkeler
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0">
                  <div className="font-semibold text-gray-800">Limon Sirkesi</div>
                  <div className="text-lg font-bold text-[#6B7B5A]">350,00 ₺</div>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0">
                  <div className="font-semibold text-gray-800">Elma Sirkesi</div>
                  <div className="text-lg font-bold text-[#6B7B5A]">350,00 ₺</div>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0">
                  <div className="font-semibold text-gray-800">Kiraz Sirkesi</div>
                  <div className="text-lg font-bold text-[#6B7B5A]">350,00 ₺</div>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0">
                  <div className="font-semibold text-gray-800">Gül Sirkesi</div>
                  <div className="text-lg font-bold text-[#6B7B5A]">350,00 ₺</div>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0">
                  <div className="font-semibold text-gray-800">Razaki Üzüm Sirkesi</div>
                  <div className="text-lg font-bold text-[#6B7B5A]">350,00 ₺</div>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0">
                  <div className="font-semibold text-gray-800">Kara Üzüm (Efes Karası) Sirkesi</div>
                  <div className="text-lg font-bold text-[#6B7B5A]">350,00 ₺</div>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0">
                  <div className="font-semibold text-gray-800">Kozalak Sirkesi</div>
                  <div className="text-lg font-bold text-[#6B7B5A]">350,00 ₺</div>
                </div>
              </div>
            </motion.div>

            {/* Diğer Ürünler */}
            <motion.div 
              initial={{ x: -50, opacity: 0 }}
              animate={pricingInView ? { x: 0, opacity: 1 } : { x: -50, opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ scale: 1.02 }}
              className="bg-[#FAF7F2] rounded-2xl p-8 shadow-lg"
            >
              <h3 className="text-2xl font-bold text-[#6B7B5A] mb-6 pb-4 border-b-2 border-[#6B7B5A]/20">
                Diğer Ürünler
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0">
                  <div className="font-semibold text-gray-800">Yeşil Zeytin</div>
                  <div className="text-lg font-bold text-[#6B7B5A]">270,00 ₺</div>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-0">
                  <div className="font-semibold text-gray-800">Üzüm Efes Karası</div>
                  <div className="text-lg font-bold text-[#6B7B5A]">400,00 ₺</div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={pricingInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mt-12"
          >
            <p className="text-gray-600 mb-4">Fiyatlarımız günceldir. Detaylı bilgi için bizimle iletişime geçin.</p>
            <motion.a 
              href="#iletisim"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-[#6B7B5A] text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-[#5A6A49] transition-all"
            >
              İletişime Geçin
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Instagram Reels Gallery Section */}
      <section id="galeri">
        <ReelsGallery />
      </section>

      {/* Production Process Section */}
      <section ref={processRef} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={processInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#6B7B5A] mb-4">
              Üretim Sürecimiz
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tarladan sofraya uzanan kalite yolculuğu
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { 
                img: "https://villaqrmenu.b-cdn.net/algul/%F0%9F%8C%B1%20Do%C4%9Fan%C4%B1n%20ritminde%2C%20eme%C4%9Fin%20izinde...Alg%C3%BCl%20%C3%87iftli%C4%9Fi%E2%80%99nde%20her%20%C3%BCr%C3%BCn%3B%20sevgiyle%20yeti%C5%9Fen%2C%20do%C4%9Fall%C4%B1%C4%9F%C4%B1yla.jpg",
                alt: "Ekim",
                num: "01",
                title: "Ekim",
                desc: "Doğal tohumlar ve organik tarım teknikleri"
              },
              {
                img: "https://villaqrmenu.b-cdn.net/algul/%F0%9F%8D%83%20Alg%C3%BCl%20%C3%87iftli%C4%9Fi%20-%20Do%C4%9Fal%20%C3%9Cr%C3%BCnlerDal%C4%B1ndan%20sofran%C4%B1za%20uzanan%20%25100%20katk%C4%B1s%C4%B1z%20lezzetler%20%F0%9F%8C%BF%F0%9F%8D%AF%20Do%C4%9Fal%20ba%20(1).jpg",
                alt: "Bakım",
                num: "02",
                title: "Bakım",
                desc: "El emeğiyle özenli bakım ve sulama"
              },
              {
                img: "https://villaqrmenu.b-cdn.net/algul/%F0%9F%8D%83%20Her%20lokmada%20do%C4%9Fay%C4%B1%20hisset!Alg%C3%BCl%20%C3%87iftli%C4%9Fi%E2%80%99nde%20topra%C4%9F%C4%B1n%20bereketi%20sofran%C4%B1za%20ta%C5%9F%C4%B1n%C4%B1yor.Katk%C4%B1s%C4%B1z%2C%20.jpg",
                alt: "Hasat",
                num: "03",
                title: "Hasat",
                desc: "Olgunluk zamanında hassas toplama"
              },
              {
                img: "https://villaqrmenu.b-cdn.net/algul/%F0%9F%A5%AC%20Do%C4%9Fadan%20gelen%20tazelik%2C%20sofralar%C4%B1n%C4%B1za%20sa%C4%9Fl%C4%B1k%20katar.Alg%C3%BCl%20%C3%87iftli%C4%9Fi%E2%80%99nde%20her%20%C3%BCr%C3%BCn%2C%20topra%C4%9F%C4%B1n%20berek.jpg",
                alt: "İşleme",
                num: "04",
                title: "İşleme",
                desc: "Geleneksel yöntemlerle doğal işleme"
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                animate={processInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="text-center"
              >
                <motion.div 
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  className="relative w-full aspect-square mb-6 rounded-2xl overflow-hidden shadow-lg"
                >
                  <Image
                    src={step.img}
                    alt={step.alt}
                    fill
                    className="object-cover"
                  />
                </motion.div>
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={processInView ? { scale: 1 } : { scale: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.15 + 0.3, type: "spring", stiffness: 200 }}
                  className="mb-4 text-[#6B7B5A] text-5xl font-bold"
                >
                  {step.num}
                </motion.div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{step.title}</h3>
                <p className="text-gray-600">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Section */}
      <section className="py-24 bg-[#6B7B5A] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            {[
              { value: "100%", title: "Doğal", desc: "Hiçbir katkı maddesi kullanmıyoruz" },
              { value: "30+", title: "Yıllık Deneyim", desc: "Kuşaklar boyu süren tarım bilgisi" },
              { value: "🌱", title: "Çevre Dostu", desc: "Sürdürülebilir tarım uygulamaları" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2, type: "spring", stiffness: 100 }}
                whileHover={{ scale: 1.1, y: -10 }}
              >
                <motion.div 
                  initial={{ y: 20 }}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                  className="text-5xl font-bold mb-4"
                >
                  {stat.value}
                </motion.div>
                <h3 className="text-xl font-semibold mb-2">{stat.title}</h3>
                <p className="text-white/90">{stat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section ref={testimonialsRef} className="py-24 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={testimonialsInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#6B7B5A] mb-4">
              Müşterilerimizin Görüşleri
            </h2>
            <p className="text-xl text-gray-600">
              Ürünlerimizi deneyenlerin yorumları
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                review: "Zeytinyağı gerçekten mükemmel! Soğuk sıkım ve filtresiz olması tadında çok belli oluyor. Ailem çok beğendi.",
                initials: "AK",
                name: "Ayşe K.",
                location: "İzmir"
              },
              {
                review: "Balın kalitesi harika! Katkısız ve doğal olduğu çok belli. Çocuklarıma güvenle veriyorum.",
                initials: "MÇ",
                name: "Mehmet Ç.",
                location: "Manisa"
              },
              {
                review: "Domates sosu ve salçalar harika! Tam annemin yaptığı gibi. Çiftliklerini ziyaret ettim, çok temiz ve düzenli.",
                initials: "ZY",
                name: "Zeynep Y.",
                location: "İstanbul"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0, rotateX: 45 }}
                animate={testimonialsInView ? { y: 0, opacity: 1, rotateX: 0 } : { y: 50, opacity: 0, rotateX: 45 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -10, scale: 1.03, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}
                className="bg-white p-8 rounded-2xl shadow-lg"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <motion.span 
                      key={i}
                      initial={{ scale: 0, rotate: -180 }}
                      animate={testimonialsInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
                      transition={{ duration: 0.4, delay: index * 0.15 + i * 0.1 }}
                      className="text-yellow-400 text-xl"
                    >
                      ★
                    </motion.span>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "{testimonial.review}"
                </p>
                <div className="flex items-center gap-3">
                  <motion.div 
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-12 h-12 bg-[#6B7B5A] rounded-full flex items-center justify-center text-white font-bold"
                  >
                    {testimonial.initials}
                  </motion.div>
                  <div>
                    <div className="font-semibold text-gray-800">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.location}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="iletisim" ref={contactRef} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={contactInView ? { x: 0, opacity: 1 } : { x: -50, opacity: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-[#6B7B5A] mb-6">
                İletişime Geçin
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Adres</h3>
                  <p className="text-lg text-gray-600">
                    Şehzadeler, Manisa<br />
                    Türkiye
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Telefon</h3>
                  <p className="text-lg text-gray-600">
                    +90 (XXX) XXX XX XX
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">E-posta</h3>
                  <p className="text-lg text-gray-600">
                    info@algulciftligi.com
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Çalışma Saatleri</h3>
                  <p className="text-lg text-gray-600">
                    Pazartesi - Cumartesi: 08:00 - 18:00<br />
                    Pazar: Kapalı
                  </p>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ x: 50, opacity: 0, scale: 0.95 }}
              animate={contactInView ? { x: 0, opacity: 1, scale: 1 } : { x: 50, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8 }}
              whileHover={{ scale: 1.02, rotateY: 5 }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
            <Image
                src="https://villaqrmenu.b-cdn.net/algul/%F0%9F%A5%AC%20Do%C4%9Fadan%20gelen%20tazelik%2C%20sofralar%C4%B1n%C4%B1za%20sa%C4%9Fl%C4%B1k%20katar.Alg%C3%BCl%20%C3%87iftli%C4%9Fi%E2%80%99nde%20her%20%C3%BCr%C3%BCn%2C%20topra%C4%9F%C4%B1n%20berek.jpg"
                alt="Manisa manzarası"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-[#2C3A25] text-white py-12"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0 }}
            >
              <h3 className="text-2xl font-bold mb-4">Algül Çiftliği</h3>
              <p className="text-white/80">
                Doğanın en saf lezzetlerini sofranıza taşıyoruz.
              </p>
            </motion.div>
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <h4 className="text-lg font-semibold mb-4">Hızlı Bağlantılar</h4>
              <div className="space-y-2">
                <motion.a whileHover={{ x: 5 }} href="#anasayfa" className="block text-white/80 hover:text-white transition-colors">Ana Sayfa</motion.a>
                <motion.a whileHover={{ x: 5 }} href="#hakkimizda" className="block text-white/80 hover:text-white transition-colors">Hakkımızda</motion.a>
                <motion.a whileHover={{ x: 5 }} href="#urunlerimiz" className="block text-white/80 hover:text-white transition-colors">Ürünlerimiz</motion.a>
                <motion.a whileHover={{ x: 5 }} href="#fiyatlistesi" className="block text-white/80 hover:text-white transition-colors">Fiyat Listesi</motion.a>
                <motion.a whileHover={{ x: 5 }} href="#galeri" className="block text-white/80 hover:text-white transition-colors">Galeri</motion.a>
                <motion.a whileHover={{ x: 5 }} href="#iletisim" className="block text-white/80 hover:text-white transition-colors">İletişim</motion.a>
              </div>
            </motion.div>
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h4 className="text-lg font-semibold mb-4">Bizi Takip Edin</h4>
              <p className="text-white/80 mb-4">
                Sosyal medya hesaplarımızdan yeniliklerimizi takip edebilirsiniz.
              </p>
              <div className="flex gap-4">
                <motion.a 
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                  href="https://instagram.com/algulciftligi" target="_blank" rel="noopener noreferrer" 
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                >
                  IG
                </motion.a>
                <motion.a 
                  whileHover={{ scale: 1.2, rotate: -10 }}
                  whileTap={{ scale: 0.9 }}
                  href="https://facebook.com/algulciftligi" target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                >
                  FB
                </motion.a>
              </div>
            </motion.div>
          </div>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="border-t border-white/20 pt-8 text-center text-white/60"
          >
            <p>&copy; 2025 Algül Çiftliği. Tüm hakları saklıdır.</p>
          </motion.div>
        </div>
      </motion.footer>
    </div>
  );
}
