'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

export default function BrandsSection() {
  const logoNumbers = Array.from({ length: 24 }, (_, i) => i + 1)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Yukarıdan aşağıya yağan altın tozları
  const particles = mounted
    ? Array.from({ length: 15 }).map((_, i) => ({
        id: i,
        size: Math.random() * 3 + 2, 
        left: Math.random() * 100, 
        duration: Math.random() * 15 + 10, 
        delay: Math.random() * -20, 
        drift: Math.random() * 100 - 50, 
      })) 
    : []

  return (
    <>
      <motion.section 
        initial={{ opacity: 0 }} 
        whileInView={{ opacity: 1 }} 
        transition={{ duration: 1 }} 
        viewport={{ once: true }} 
        className="w-full py-10 bg-[#111214] border-y border-white/[0.05] overflow-hidden flex flex-col items-center relative"
      >
        {/* ARKA PLAN: Yukarıdan aşağı düşen Gold Tozlar */}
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
                boxShadow: '0 0 12px 2px rgba(240,180,41,0.8)',
              }}
              animate={{
                y: ['0vh', '120vh'], 
                x: [0, p.drift, p.drift / 2], 
                opacity: [0, 0.9, 0.9, 0], 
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

        {/* Arka Plan Dalgası: Açık Gold rengi */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-0 h-60 opacity-[0.05] flex flex-col justify-center items-center pointer-events-none">
          <motion.div
            animate={{ y: [0, -10, 0], transition: { duration: 20, repeat: Infinity, ease: "linear" } }}
            className="w-full h-full bg-transparent flex justify-center items-center absolute"
          >
            <svg viewBox="0 0 1440 320" className="w-full h-full fill-[#F0B429]" preserveAspectRatio="none">
              <path d="M0,160 L1440,160 L1440,200 L0,200 Z" />
              <path d="M0,160 C320,100,640,220,960,160 C1280,100,1600,220,1920,160 L1920,200 L0,200 Z" />
            </svg>
          </motion.div>
        </div>

        {/* BAŞLIK */}
        <span className="font-body text-[10px] md:text-[11px] font-semibold uppercase tracking-widest text-[#F0B429] mb-6 relative z-10 shadow-black drop-shadow-md">
          Çözüm Ortaklarımız ve Kullandığımız Markalar
        </span>
        
        {/* LOGOLARIN KAYDIĞI ALAN */}
        <div className="relative w-full flex items-center bg-transparent z-10">
          {/* HIZ BURADA DÜZELTİLDİ: duration 60'dan 300'e çekildi */}
          <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ repeat: Infinity, ease: "linear", duration: 300 }} className="flex w-max items-center">
            {[...logoNumbers, ...logoNumbers].map((num, index) => (
              <div key={index} className="flex items-center justify-center px-4 md:px-5 group cursor-default">
                <div className="relative w-32 h-16 md:w-56 md:h-24 transition-transform duration-500 hover:scale-110">
                  <Image
                    src={`/logolar/${num}.webp`}
                    alt={`Çözüm Ortağı ${num}`}
                    fill
                    sizes="(max-width: 768px) 200px, 300px"
                    className="object-contain opacity-60 group-hover:opacity-100 transition-all duration-500 filter grayscale group-hover:grayscale-0"
                  />
                </div>
              </div>
            ))}
          </motion.div>
          
          <div className="absolute inset-y-0 left-0 w-24 md:w-56 bg-gradient-to-r from-[#111214] via-[#111214]/80 to-transparent pointer-events-none z-10" />
          <div className="absolute inset-y-0 right-0 w-24 md:w-56 bg-gradient-to-l from-[#111214] via-[#111214]/80 to-transparent pointer-events-none z-10" />
        </div>
      </motion.section>

      <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }} viewport={{ once: true }} className="w-full flex justify-center py-1 bg-transparent">
        <div className="h-[1px] w-2/3 max-w-2xl bg-gradient-to-r from-transparent via-[#F0B429]/30 to-transparent" />
      </motion.div>
    </>
  )
}