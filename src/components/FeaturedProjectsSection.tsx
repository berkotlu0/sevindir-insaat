'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react'

export default function FeaturedProjectsSection() {
  const [mounted, setMounted] = useState(false)
  const carouselRef = useRef<HTMLDivElement>(null)
  const [maxDrag, setMaxDrag] = useState(0)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (carouselRef.current) {
      const scrollWidth = carouselRef.current.scrollWidth
      const offsetWidth = carouselRef.current.offsetWidth
      setMaxDrag(scrollWidth - offsetWidth)
    }
  }, [mounted])

  // Düşen gold tozlar
  const particles = mounted
    ? Array.from({ length: 12 }).map((_, i) => ({
        id: i,
        size: Math.random() * 3 + 1.5, 
        left: Math.random() * 100, 
        duration: Math.random() * 22 + 18, 
        delay: Math.random() * -20, 
        drift: Math.random() * 40 - 20, 
      })) 
    : []

  // Mock projelerimiz (id alanları dinamik rota /projeler/[id] ile senkronize kanka)
  const projects = [
    { id: '1', title: 'Sevindir Premium Evleri', location: 'Avcılar / Merkez', img: '/projeler/1.jpg' },
    { id: '2', title: 'Gümüşyaka Lüks Konutları', location: 'Avcılar / Gümüşpala', img: '/projeler/2.jpg' },
    { id: '3', title: 'Modern Yaşam Kompleksi', location: 'Avcılar / Denizköşkler', img: '/projeler/3.jpg' },
    { id: '4', title: 'Avcılar Kule Rezidans', location: 'Avcılar / Cihangir', img: '/projeler/4.jpg' },
    { id: '5', title: 'Ambarlı Sahil Konakları', location: 'Avcılar / Ambarlı', img: '/projeler/5.jpg' },
  ]

  const handleScroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = 340 
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  return (
    <section className="relative w-full py-16 md:py-24 bg-[#111214] overflow-hidden border-b border-white/[0.05]">
      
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

      {/* ==================== 2. İÇERİK & CAROUSEL BAŞLIĞI ==================== */}
      <div className="relative z-10 max-w-[1240px] mx-auto px-4 md:px-8 w-full">
        
        {/* Başlık Alanı ve Sağ/Sol Kontrol Okları */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div className="flex flex-col items-start text-left">
            <span className="font-body text-[11px] font-semibold uppercase tracking-widest text-[#F0B429] mb-3 block">
              PORTFOLYO
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight">
              Öne Çıkan <em className="not-italic text-transparent bg-clip-text bg-gradient-to-r from-[#F0B429] to-[#D4960C]">Projelerimiz</em>
            </h2>
          </div>

          {/* Premium Minimal Kontrol Butonları */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleScroll('left')}
              className="w-10 h-10 border border-white/10 rounded bg-white/[0.02] text-white/70 hover:text-[#F0B429] hover:border-[#F0B429]/40 flex items-center justify-center transition-all duration-300 focus:outline-none cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => handleScroll('right')}
              className="w-10 h-10 border border-white/10 rounded bg-white/[0.02] text-white/70 hover:text-[#F0B429] hover:border-[#F0B429]/40 flex items-center justify-center transition-all duration-300 focus:outline-none cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* CAROUSEL KART ALANI */}
        <div
          ref={carouselRef}
          className="w-full overflow-x-auto scrollbar-none flex gap-4 md:gap-5 pb-6 cursor-grab active:cursor-grabbing snap-x snap-mandatory"
          style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch', touchAction: 'pan-x' }}
        >
          {projects.map((project) => (
            // Div yerine Link sarmalı çakıldı, tasarımın sıhhati milimetrik korundu cavo
            <Link 
              href={`/projeler/${project.id}`}
              key={project.id}
              className="relative w-[290px] sm:w-[320px] md:w-[360px] h-[440px] rounded-xl overflow-hidden border border-white/[0.06] flex-shrink-0 snap-start group transition-all duration-500 hover:border-[#F0B429]/40 hover:shadow-[0_20px_40px_rgba(0,0,0,0.8)] bg-black-soft block"
            >
              {/* Görsel Katmanı */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <Image
                  src={project.img}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 300px, 400px"
                  className="object-cover brightness-[0.85] saturate-[0.9] transition-transform duration-700 ease-out group-hover:scale-105 group-hover:brightness-95 group-hover:saturate-100"
                />
              </div>

              {/* Lüks Karartma Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none z-10" />

              {/* Proje Detayları (Kartın Sol Altı) */}
              <div className="absolute bottom-0 inset-x-0 p-6 md:p-8 z-20 flex flex-col items-start">
                
                {/* Konum Etiketi */}
                <div className="flex items-center gap-1.5 transform translate-y-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 mb-2">
                  <MapPin className="w-3.5 h-3.5 text-[#F0B429]" />
                  <span className="font-body text-[11px] font-bold tracking-widest text-[#F0B429] uppercase">
                    {project.location}
                  </span>
                </div>

                {/* Proje Başlığı */}
                <h3 className="font-display text-xl md:text-2xl text-white font-bold tracking-wide transition-transform duration-500 group-hover:-translate-y-1">
                  {project.title}
                </h3>

                {/* Projeyi İncele Link Yazısı */}
                <span className="mt-4 font-body text-[10px] font-bold tracking-widest text-white/40 group-hover:text-white transition-colors duration-300 uppercase">
                  Projeyi İncele →
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  )
}