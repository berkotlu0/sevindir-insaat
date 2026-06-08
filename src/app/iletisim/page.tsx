'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Loader2, CheckCircle2 } from 'lucide-react'

const FadeUp = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, delay, ease: "easeOut" }}
    viewport={{ once: true, margin: "-60px" }}
    className={className}
  >
    {children}
  </motion.div>
)

export default function ContactPage() {
  const [mounted, setMounted] = useState(false)
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", project: "Kentsel Dönüşüm", message: "" })
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

  useEffect(() => { setMounted(true) }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")
    // Supabase entegrasyonu buraya gelecek cavo
    await new Promise(resolve => setTimeout(resolve, 2000))
    setStatus("success")
  }

  const particles = mounted
    ? Array.from({ length: 15 }).map((_, i) => ({
        id: i,
        size: Math.random() * 3 + 1.5, 
        left: Math.random() * 100, 
        duration: Math.random() * 20 + 15, 
        delay: Math.random() * -20, 
        drift: Math.random() * 40 - 20, 
      })) 
    : []

  return (
    <div className="w-full min-h-screen bg-[#0a0a0a] text-white relative overflow-x-hidden pt-28 pb-0">
      
      {/* ==================== GOLD TOZLAR (SAYFA BOYU) ==================== */}
      <div className="fixed inset-0 h-full w-full z-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <motion.div key={p.id} className="absolute rounded-full bg-[#F0B429]"
            style={{ width: p.size, height: p.size, left: `${p.left}%`, top: '-5%', boxShadow: '0 0 14px 2.5px rgba(240,180,41,0.6)' }}
            animate={{ y: ['0vh', '110vh'], x: [0, p.drift, 0], opacity: [0, 0.8, 0.8, 0] }}
            transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'linear' }}
          />
        ))}
      </div>

      {/* ==================== HERO BÖLÜMÜ ==================== */}
      <section className="relative z-10 text-center py-16">
        <FadeUp>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded border border-white/10 bg-white/[0.02] mb-6 shadow-2xl">
            <span className="text-[#F0B429] text-[11px] font-bold tracking-[0.25em] uppercase">İLETİŞİM</span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tight mb-8">
            Sizinle <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F0B429] to-[#D4960C]">Tanışmak</span> İstiyoruz
          </h1>
        </FadeUp>
      </section>

      {/* ==================== İLETİŞİM BİLGİLERİ & FORM ==================== */}
      <section className="relative z-10 max-w-[1200px] mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* İletişim Bilgileri */}
          <div className="flex flex-col gap-6">
            <FadeUp>
              <h2 className="text-2xl font-display font-bold mb-6">Bize Ulaşın</h2>
              
              {/* Telefon */}
              <a href="tel:+905325959334" className="flex items-center gap-5 p-6 rounded-2xl bg-[#111214]/50 border border-white/[0.05] hover:border-[#F0B429]/30 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-[#F0B429]"><Phone className="w-5 h-5" /></div>
                <div>
                  <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Telefon</p>
                  <p className="text-lg font-semibold text-white group-hover:text-[#F0B429] transition-colors">0532 595 9334</p>
                </div>
              </a>

              {/* Mail */}
              <a href="mailto:info@sevindirinşaat.com" className="flex items-center gap-5 p-6 rounded-2xl bg-[#111214]/50 border border-white/[0.05] hover:border-[#F0B429]/30 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-[#F0B429]"><Mail className="w-5 h-5" /></div>
                <div>
                  <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">E-Posta</p>
                  <p className="text-sm font-semibold text-white group-hover:text-[#F0B429] transition-colors break-all">info@sevindirinşaat.com</p>
                </div>
              </a>

              {/* Adres */}
              <div className="flex items-start gap-5 p-6 rounded-2xl bg-[#111214]/50 border border-white/[0.05] hover:border-[#F0B429]/30 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-[#F0B429]"><MapPin className="w-5 h-5" /></div>
                <div>
                  <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Merkez Ofis</p>
                  <p className="text-lg font-semibold text-white">Ambarlı, Cami Sk. No:1/A</p>
                  <p className="text-sm text-white/50">34000 Avcılar/İstanbul, Türkiye</p>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* İletişim Formu */}
          <FadeUp delay={0.2}>
            <form onSubmit={handleSubmit} className="bg-[#111214]/50 p-8 md:p-10 rounded-2xl border border-white/[0.05] shadow-2xl flex flex-col gap-5">
              <h3 className="text-xl font-bold mb-4">Mesaj Gönderin</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input required type="text" name="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="Ad Soyad" className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-5 py-4 text-sm focus:border-[#F0B429] outline-none transition-all" />
                <input required type="tel" name="phone" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} placeholder="Telefon" className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-5 py-4 text-sm focus:border-[#F0B429] outline-none transition-all" />
              </div>
              <input required type="email" name="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} placeholder="E-Posta" className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-5 py-4 text-sm focus:border-[#F0B429] outline-none transition-all" />
              <textarea required name="message" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} rows={4} placeholder="Mesajınız..." className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg p-5 text-sm focus:border-[#F0B429] outline-none transition-all resize-none" />
              
              <button disabled={status === "loading"} className="w-full py-4 bg-[#F0B429] text-black font-bold text-[12px] uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 hover:bg-[#D4960C] transition-all">
                {status === "loading" ? <Loader2 className="animate-spin" /> : status === "success" ? <CheckCircle2 /> : "HEMEN GÖNDER"}
              </button>
            </form>
          </FadeUp>
        </div>
      </section>

      {/* ==================== HARİTA BÖLÜMÜ ==================== */}
      <section className="relative z-10 w-full py-20 border-t border-white/[0.05]">
        <div className="max-w-[1200px] mx-auto px-6">
          <FadeUp>
            <div className="w-full h-[400px] rounded-2xl overflow-hidden border border-white/[0.05] grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-700">
               {/* Buraya Google Maps embed kodunu koyabilirsin kanka */}
               <div className="w-full h-full bg-[#111214] flex items-center justify-center text-white/20">Harita Yükleniyor...</div>
            </div>
          </FadeUp>
        </div>
      </section>


    </div>
  )
}