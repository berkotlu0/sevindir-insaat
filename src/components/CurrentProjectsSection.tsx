'use client'

import { useState, useEffect } from 'react'
import { motion, Variants } from 'framer-motion'
import Image from 'next/image'
import { MapPin } from 'lucide-react'

// Çubukla beraber senkronize sayacak mini sayaç bileşeni
function ProgressCounter({ target }: { target: number }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const duration = 1500 // Çubuk dolma süresiyle aynı (1.5 saniye)
    const end = target
    if (start === end) return

    const totalSteps = Math.max(Math.floor(duration / end), 1)
    const timer = setInterval(() => {
      start += 1
      if (start >= end) {
        clearInterval(timer)
        setCount(end)
      } else {
        setCount(start)
      }
    }, totalSteps)

    return () => clearInterval(timer)
  }, [target])

  return <>{count}</>
}

export default function CurrentProjectsSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Yukarıdan aşağı süzülen gold tozlar
  const particles = mounted
    ? Array.from({ length: 10 }).map((_, i) => ({
        id: i,
        size: Math.random() * 2.5 + 1.5, 
        left: Math.random() * 100, 
        duration: Math.random() * 20 + 15, 
        delay: Math.random() * -20, 
        drift: Math.random() * 40 - 20, 
      })) 
    : []

  // Şantiyedeki devam eden 2 projenin mock verisi
  const ongoingProjects = [
    {
      id: 1,
      title: 'Sevindir Marina Evleri',
      location: 'Avcılar / Ambarlı',
      img: '/devam/1.jpg',
      percentage: 45,
    },
    {
      id: 2,
      title: 'Avcılar Vizyon Rezidans',
      location: 'Avcılar / Merkez',
      img: '/devam/2.jpg',
      percentage: 70,
    },
  ]

  return (
    <section className="relative w-full py-16 md:py-24 bg-black overflow-hidden border-b border-white/[0.05]">
      
      {/* ==================== 1. ARKA PLAN & YAĞAN GOLD TOZLAR ==================== */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-[#F0B429]"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.left}%`,
              top: '-10%',
              boxShadow: '0 0 12px 2px rgba(240,180,41,0.5)',
            }}
            animate={{
              y: ['0vh', '120vh'], 
              x: [0, p.drift, p.drift * -1, 0], 
              opacity: [0, 0.8, 0.8, 0], 
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      {/* ==================== 2. İÇERİK ALANI ==================== */}
      <div className="relative z-10 max-w-[1240px] mx-auto px-4 md:px-8 w-full">
        
        {/* Başlık Kısımı */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="font-body text-[11px] font-semibold uppercase tracking-widest text-[#F0B429] mb-3 block">
            ŞANTİYE GÜNCEL DURUM
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight">
            Devam Eden <em className="not-italic text-transparent bg-clip-text bg-gradient-to-r from-[#F0B429] to-[#D4960C]">Projelerimiz</em>
          </h2>
        </div>

        {/* 2 KOLONLU JİLET GİBİ GRID ALANI */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-[1040px] mx-auto">
          {ongoingProjects.map((project) => (
            <div 
              key={project.id}
              className="relative h-[460px] rounded-2xl overflow-hidden border border-white/[0.06] group transition-all duration-500 hover:border-[#F0B429]/40 hover:shadow-[0_25px_50px_rgba(0,0,0,0.9)] bg-black-soft"
            >
              {/* Arka Plan Şantiye Görseli */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <Image
                  src={project.img}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover brightness-[0.80] saturate-[0.85] transition-transform duration-700 ease-out group-hover:scale-103 group-hover:brightness-[0.85]"
                />
              </div>

              {/* Alttan Yukarı Karartma Filtresi */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none z-10" />

              {/* Üst Bilgi Kartı (Sadece Sol Üstte Temiz Bir Alan) */}
              <div className="absolute top-5 left-5 z-20 bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#F0B429] animate-pulse" />
                <span className="font-body text-[10px] font-bold tracking-wider text-white/90 uppercase">INŞAAT SÜRÜYOR</span>
              </div>

              {/* ==================== PREMIUM YÜZDELİK PANEL (REFERANSA SADIK) ==================== */}
              <div className="absolute bottom-5 inset-x-5 p-5 md:p-6 z-20 bg-[#111214]/85 backdrop-blur-md border border-white/[0.06] rounded-xl flex flex-col gap-4 shadow-2xl transition-colors duration-400 group-hover:border-[#F0B429]/30">
                
                {/* Üst Satır: Başlık, Konum ve Sağda Büyük Yüzde */}
                <div className="flex justify-between items-start gap-4">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-lg md:text-xl text-white font-bold tracking-wide">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-1 text-white/40">
                      <MapPin className="w-3.5 h-3.5 text-[#F0B429]" />
                      <span className="font-body text-[11px] font-semibold tracking-wider">{project.location}</span>
                    </div>
                  </div>
                  
                  {/* Canlı Akacak Yüzde Değeri */}
                  <div className="flex flex-col items-end shrink-0">
                    <span className="font-display text-2xl md:text-3xl font-bold text-[#F0B429] tracking-tight">
                      %<ProgressCounter target={project.percentage} />
                    </span>
                    <span className="font-body text-[9px] font-bold tracking-widest text-white/30 uppercase">Tamamlandı</span>
                  </div>
                </div>

                {/* Alt Satır: Animasyonlu Gold Çubuk Yuvası */}
                <div className="relative w-full h-[6px] bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${project.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-[#F0B429] to-[#D4960C] rounded-full relative"
                    style={{
                      boxShadow: '0 0 10px rgba(240,180,41,0.5)'
                    }}
                  />
                </div>

              </div>
              {/* ================================================================================= */}

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}