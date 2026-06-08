'use client'

import { useState, useEffect, FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send } from 'lucide-react'

export default function ContactFormSection() {
  const [mounted, setMounted] = useState(false)
  
  // Supabase bağlantısı öncesi hazır form state'leri
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    message: ''
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  // Yukarıdan aşağı yağan narin gold tozlar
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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    // TODO: Buraya ilerde Supabase insert kodunu yazacaksın kanka
    console.log('Supabase için hazır veriler:', formData)
    alert('Mesajınız başarıyla iletildi! (Supabase bağlantısına hazır)')
  }

  return (
    <section className="relative w-full py-20 md:py-28 bg-[#111214] overflow-hidden">
      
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
      <div className="relative z-10 max-w-[1240px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* SOL TARAF: BAŞLIK VE İLETİŞİM BİLGİLERİ (REFERANSA SADIK) */}
        <div className="lg:col-span-5 flex flex-col items-start text-left">
          <span className="font-body text-[11px] font-semibold uppercase tracking-widest text-[#F0B429] mb-4 bg-white/[0.02] border border-white/10 px-3 py-1 rounded">
            İLETİŞİM
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
            BİZE <br />
            <em className="not-italic text-transparent bg-clip-text bg-gradient-to-r from-[#F0B429] to-[#D4960C]">ULAŞIN</em>
          </h2>
          <p className="font-body text-white/50 text-sm md:text-base leading-relaxed mb-10 max-w-md">
            Projelerimiz hakkında bilgi almak veya kentsel dönüşüm sürecinizi başlatmak için form doldurabilir ya da direkt bize ulaşabilirsiniz.
          </p>

          {/* İletişim Kartları Satırları */}
          <div className="flex flex-col gap-6 w-full">
            {/* Telefon */}
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full bg-white/[0.02] border border-white/10 flex items-center justify-center shrink-0 group-hover:border-[#F0B429] group-hover:bg-[#F0B429]/5 transition-all duration-300">
                <Phone className="w-5 h-5 text-white/60 group-hover:text-[#F0B429] transition-colors" />
              </div>
              <div className="flex flex-col">
                <span className="font-body text-[10px] font-bold text-white/30 tracking-widest uppercase">TELEFON</span>
                <a href="tel:+905325959334" className="font-display text-base text-white/90 font-semibold hover:text-[#F0B429] transition-colors mt-0.5">
                  0532 595 9334
                </a>
              </div>
            </div>

            {/* E-Posta */}
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full bg-white/[0.02] border border-white/10 flex items-center justify-center shrink-0 group-hover:border-[#F0B429] group-hover:bg-[#F0B429]/5 transition-all duration-300">
                <Mail className="w-5 h-5 text-white/60 group-hover:text-[#F0B429] transition-colors" />
              </div>
              <div className="flex flex-col">
                <span className="font-body text-[10px] font-bold text-white/30 tracking-widest uppercase">E-POSTA ADRESİ</span>
                <a href="mailto:info@sevindirinsaat.com" className="font-display text-sm text-white/90 font-semibold hover:text-[#F0B429] transition-colors mt-0.5 break-all">
                  info@sevindirinşaat.com
                </a>
              </div>
            </div>

            {/* Adres */}
            <div className="flex items-start gap-4 group">
              <div className="w-12 h-12 rounded-full bg-white/[0.02] border border-white/10 flex items-center justify-center shrink-0 group-hover:border-[#F0B429] group-hover:bg-[#F0B429]/5 transition-all duration-300 mt-1">
                <MapPin className="w-5 h-5 text-white/60 group-hover:text-[#F0B429] transition-colors" />
              </div>
              <div className="flex flex-col">
                <span className="font-body text-[10px] font-bold text-white/30 tracking-widest uppercase">MERKEZ OFİS</span>
                <p className="font-body text-sm text-white/70 leading-relaxed mt-1 max-w-xs">
                  Ambarlı, Cami Sk. No:1/A, 34000 <br />Avcılar/İstanbul, Türkiye
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SAĞ TARAF: PREMIUM FORM ALANI (REFERANSA SADIK) */}
        <div className="lg:col-span-7 w-full">
          <form 
            onSubmit={handleSubmit}
            className="w-full bg-[#181A1F] p-6 md:p-10 rounded-2xl border border-white/[0.05] shadow-[0_30px_60px_rgba(0,0,0,0.6)] flex flex-col gap-6"
          >
            {/* İsim & Soyisim Satırı */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col items-start gap-2">
                <label className="font-body text-[10px] font-bold tracking-widest text-white/40 uppercase">ADINIZ</label>
                <input 
                  type="text" 
                  required
                  placeholder="Örn: Ahmet"
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  className="w-full h-12 bg-black/40 border border-white/10 rounded-lg px-4 font-body text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#F0B429] focus:bg-black/60 transition-all duration-300"
                />
              </div>
              <div className="flex flex-col items-start gap-2">
                <label className="font-body text-[10px] font-bold tracking-widest text-white/40 uppercase">SOYADINIZ</label>
                <input 
                  type="text" 
                  required
                  placeholder="Örn: Yılmaz"
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  className="w-full h-12 bg-black/40 border border-white/10 rounded-lg px-4 font-body text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#F0B429] focus:bg-black/60 transition-all duration-300"
                />
              </div>
            </div>

            {/* Telefon Numarası */}
            <div className="flex flex-col items-start gap-2">
              <label className="font-body text-[10px] font-bold tracking-widest text-white/40 uppercase">TELEFON NUMARANIZ</label>
              <input 
                type="tel" 
                required
                placeholder="Örn: 0555 123 4567"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full h-12 bg-black/40 border border-white/10 rounded-lg px-4 font-body text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#F0B429] focus:bg-black/60 transition-all duration-300"
              />
            </div>

            {/* E-Posta Adresi */}
            <div className="flex flex-col items-start gap-2">
              <label className="font-body text-[10px] font-bold tracking-widest text-white/40 uppercase">E-POSTA ADRESİNİZ</label>
              <input 
                type="email" 
                required
                placeholder="Örn: ahmet@mail.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full h-12 bg-black/40 border border-white/10 rounded-lg px-4 font-body text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#F0B429] focus:bg-black/60 transition-all duration-300"
              />
            </div>

            {/* Mesaj */}
            <div className="flex flex-col items-start gap-2">
              <label className="font-body text-[10px] font-bold tracking-widest text-white/40 uppercase">MESAJINIZ (OPSİYONEL)</label>
              <textarea 
                rows={4}
                placeholder="Projenizden veya kentsel dönüşüm talebinizden kısaca bahsedin..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-black/40 border border-white/10 rounded-lg p-4 font-body text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#F0B429] focus:bg-black/60 transition-all duration-300 resize-none"
              />
            </div>

            {/* JİLET GİBİ KURTARILMIŞ GOLD BUTON */}
            <button 
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 font-body text-[12px] font-semibold uppercase tracking-wider bg-[#F0B429] text-black rounded-lg h-14 transition-all duration-300 hover:bg-[#D4960C] hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(240,180,41,0.4)] active:translate-y-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              HEMEN GÖNDER
            </button>
          </form>
        </div>

      </div>
    </section>
  )
}