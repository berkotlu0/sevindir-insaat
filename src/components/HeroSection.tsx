'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

function Counter({ target }: { target: number }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const duration = 2000
    const end = target
    if (start === end) return

    const totalMilisecondsStep = Math.max(Math.floor(duration / end), 1)
    const timer = setInterval(() => {
      start += Math.ceil(end / 100)
      if (start >= end) {
        clearInterval(timer)
        setCount(end)
      } else {
        setCount(start)
      }
    }, totalMilisecondsStep)

    return () => clearInterval(timer)
  }, [target])

  return <>{count}</>
}

export default function HeroSection() {
  const stats = [
    { number: 25, suffix: '+', label: 'YILLIK DENEYİM' },
    { number: 85, suffix: '+', label: 'TAMAMLANAN PROJE' },
    { number: 1500, suffix: '+', label: 'MUTLU AİLE' },
  ]

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-between bg-black pt-[120px] overflow-hidden">
      
      {/* 1. ARKA PLAN: Karartma iyice açıldı, görsel netleşti */}
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <Image 
          src="/images/hero-bg.jpg"
          alt="Sevindir İnşaat Mimari Silüet" 
          fill 
          className="object-cover object-center opacity-50 brightness-100 saturate-[0.8]" 
          priority 
        />
        {/* Karartma %15'e kadar düşürüldü */}
        <div className="absolute inset-0 bg-black/15" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/90" />
      </div>

      {/* 2. ORTA ALAN: Başlık ve GARANTİLENMİŞ Butonlar */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 md:px-12 w-full flex-1 flex flex-col items-center justify-center text-center my-auto">
        
        <h1 className="font-display text-4xl md:text-6xl font-bold text-white leading-tight mb-6 max-w-4xl animate-fadeUp">
          Avcılar'ın Güvenli Yarınlarını<br />
          <em className="not-italic text-[#F0B429]">Birlikte İnşa Ediyoruz</em>
        </h1>

        <p className="font-body text-sm md:text-base text-white/80 leading-relaxed max-w-2xl mb-10 animate-fadeUp animation-delay-200">
          2026 Vizyonumuzla, Avcılar'da depreme dayanıklı, modern ve sürdürülebilir yaşam alanları tasarlıyoruz. Sevindir İnşaat güvencesiyle gayrimenkulünüzün değerine değer katın.
        </p>

        <div className="flex gap-4 items-center justify-center flex-wrap animate-fadeUp animation-delay-400">
          
          {/* SIFIR HATA GOLD BUTON (Hex kodu direkt içine gömüldü) */}
          <Link
            href="/iletisim"
            className="inline-flex items-center gap-2 font-body text-[12px] font-semibold uppercase tracking-wider bg-[#F0B429] text-black rounded px-8 py-4 transition-all duration-300 hover:bg-[#D4960C] hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(240,180,41,0.50)] active:translate-y-0"
          >
            Hemen Başvurun
          </Link>

          {/* NETLEŞTİRİLMİŞ SECONDARY BUTON */}
          <Link
            href="/projelerimiz"
            className="inline-flex items-center gap-2 font-body text-[12px] font-medium uppercase tracking-wider bg-black/40 text-white/90 border border-white/40 rounded px-8 py-4 transition-all duration-300 hover:text-white hover:border-white/80 hover:bg-transparent hover:-translate-y-0.5 hover:shadow-[0_0_16px_rgba(255,255,255,0.1)] active:translate-y-0"
          >
            Projelerimizi İnceleyin
          </Link>

        </div>
      </div>

      {/* 3. ALT ALAN: Animasyonlu Sayaç Barı */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 md:px-12 pb-12 mt-12 animate-fadeUp animation-delay-600">
        <div className="grid grid-cols-1 md:grid-cols-3 bg-black-soft border border-white/[0.06] rounded-lg divide-y md:divide-y-0 md:divide-x divide-white/[0.06] shadow-[0_20px_50px_rgba(0,0,0,0.7)] overflow-hidden">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center justify-center p-6 md:p-8 text-center">
              <span className="font-display text-2xl md:text-3xl font-bold text-[#F0B429] mb-2 tracking-wide">
                <Counter target={stat.number} />{stat.suffix}
              </span>
              <span className="font-body text-[10px] md:text-[11px] font-semibold uppercase tracking-widest text-white/45">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}