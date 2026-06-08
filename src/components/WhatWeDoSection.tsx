'use client'

import { useState, useEffect } from 'react'
import { motion, Variants } from 'framer-motion'
import { Building2, Compass, HardHat, ShieldCheck } from 'lucide-react'

export default function WhatWeDoSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Yukarıdan aşağı yağan altın tozları
  const particles = mounted
    ? Array.from({ length: 12 }).map((_, i) => ({
        id: i,
        size: Math.random() * 3 + 2, 
        left: Math.random() * 100, 
        duration: Math.random() * 20 + 15, 
        delay: Math.random() * -20, 
        drift: Math.random() * 50 - 25, 
      })) 
    : []

  const services = [
    {
      id: 1,
      title: 'Kentsel Dönüşüm',
      description: 'Avcılar bölgesindeki eski ve riskli yapılarınızı, en güncel deprem yönetmeliğine uygun, modern, lüks ve güvenli yaşam alanlarına dönüştürüyoruz.',
      icon: Building2,
    },
    {
      id: 2,
      title: 'Premium Mimari',
      description: 'Estetik ve fonksiyonelliği bir araya getiren premium mimari projeler çiziyor, yaşam alanlarınıza lüks ve modern bir kurumsal kimlik kazandırıyoruz.',
      icon: Compass,
    },
    {
      id: 3,
      title: 'Mühendislik',
      description: 'Zemin analizinden anahtar teslime kadar tüm inşaat süreçlerini, sıfır hata toleransı ve en yüksek kalite standartlarında yönetiyoruz.',
      icon: HardHat,
    },
    {
      id: 4,
      title: 'Süreç Yönetimi',
      description: 'Kat karşılığı sözleşmeler, hukuki süreçler ve kentsel dönüşüm teşvikleri konusunda hak sahiplerine şeffaf ve güvenilir danışmanlık sağlıyoruz.',
      icon: ShieldCheck,
    },
  ]

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15, 
      },
    },
  }

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.5, ease: "easeOut" } 
    },
  }

  return (
    <section className="relative w-full py-16 md:py-24 bg-black overflow-hidden border-b border-white/[0.05]">
      
      {/* ==================== 1. ARKA PLAN & YAĞAN ALTIN TOZLARI ==================== */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#181A1F] via-black to-black opacity-80" />
        
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-[#F0B429]"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.left}%`,
              top: '-10%', 
              boxShadow: '0 0 15px 3px rgba(240,180,41,0.6)',
            }}
            animate={{
              y: ['0vh', '120vh'], 
              x: [0, p.drift, p.drift * -1, 0], 
              opacity: [0, 0.7, 0.7, 0], 
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* ==================== 2. İÇERİK ALANI ==================== */}
      <div className="relative z-10 max-w-[1240px] mx-auto px-4 md:px-8">
        
        {/* Başlık Alanı */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12 md:mb-16"
        >
          <span className="font-body text-[11px] font-semibold uppercase tracking-widest text-[#F0B429] mb-3 block">
            HİZMETLERİMİZ
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white leading-tight">
            Neler <em className="not-italic text-transparent bg-clip-text bg-gradient-to-r from-[#F0B429] to-[#D4960C]">Yapıyoruz?</em>
          </h2>
        </motion.div>

        {/* KARTLARIN YAN YANA GELDİĞİ 4'LÜ GRID ALANI */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          // Mobilde tek kolon, tablet ve üstünde yan yana 4 kolon yaptık kanka!
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5"
        >
          {services.map((service) => {
            const Icon = service.icon
            return (
              <motion.div 
                key={service.id}
                variants={cardVariants}
                whileHover={{ scale: 1.03, translateY: -4 }}
                className="group relative bg-[#111214] p-6 md:p-8 rounded-xl border border-white/[0.04] transition-all duration-300 hover:border-[#F0B429]/40 overflow-hidden flex flex-col justify-between h-full"
              >
                {/* İnce Gold Işıma Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#F0B429]/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />

                <div className="relative z-10 flex flex-col items-start h-full">
                  {/* İkon Kutusu */}
                  <div className="w-11 h-11 rounded-lg bg-white/[0.02] border border-white/10 flex items-center justify-center mb-5 group-hover:border-[#F0B429] group-hover:bg-[#F0B429]/10 transition-all duration-500">
                    <Icon className="w-5 h-5 text-white/70 group-hover:text-[#F0B429] transition-colors duration-500" />
                  </div>
                  
                  {/* Başlık */}
                  <h3 className="font-display text-lg md:text-xl text-white font-bold mb-3 group-hover:text-[#F0B429] transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  {/* Açıklama */}
                  <p className="font-body text-white/50 text-xs md:text-[13px] leading-relaxed group-hover:text-white/70 transition-colors duration-300">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

      </div>
    </section>
  )
}