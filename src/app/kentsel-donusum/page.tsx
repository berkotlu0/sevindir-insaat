'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { 
  Search, FileCheck, PencilRuler, Gavel, 
  Hammer, Key, ShieldCheck, ArrowRight, ArrowDown, ChevronRight
} from 'lucide-react'

// --- PREMIUM FADE-UP ANİMASYONU ---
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

export default function KentselDonusumPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Sayfa boyu kesintisiz akacak narin gold tozlar (Global scope için)
  const particles = mounted
    ? Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        size: Math.random() * 3 + 1.5, 
        left: Math.random() * 100, 
        duration: Math.random() * 25 + 15, 
        delay: Math.random() * -30, 
        drift: Math.random() * 40 - 20, 
      })) 
    : []

  const steps = [
    { title: "Ön İnceleme ve Değerlendirme", desc: "Yapının mevcut durumu teknik açıdan incelenir, arsa ve bağımsız bölüm bilgileri değerlendirilir, hak sahiplerine süreç hakkında gerekli bilgilendirme yapılır.", icon: <Search className="w-5 h-5" /> },
    { title: "Teknik İnceleme ve Risk Tespiti", desc: "Binanın teknik durumu değerlendirilir, gerekli analizler yapılır ve dönüşüm sürecine esas oluşturacak teknik raporlar hazırlanır.", icon: <FileCheck className="w-5 h-5" /> },
    { title: "Projelendirme ve Uzlaşma", desc: "Hak sahipleriyle mutabakat sağlanmasının ardından mimari, statik ve ilgili mühendislik projeleri en üst segment standartlarda hazırlanır.", icon: <PencilRuler className="w-5 h-5" /> },
    { title: "Ruhsat ve Yasal İşlemler", desc: "Belediye, tapu ve ilgili kurumlar nezdindeki resmi başvurular tamamlanır; gerekli tüm kurumsal izin ve ruhsat süreçleri yürütülür.", icon: <Gavel className="w-5 h-5" /> },
    { title: "Yıkım ve Yeniden İnşa", desc: "Mevcut yapının kontrollü yıkımı gerçekleştirilir, ardından onaylı projelere ve deprem yönetmeliği şartnamelerine uygun olarak inşaata başlanır.", icon: <Hammer className="w-5 h-5" /> },
    { title: "Eksiksiz Teslim Süreci", desc: "İnşaat bitiminde tüm kalite kontrolleri yapılır. Ortak alanlar ve daireler kullanıma hazır şekilde hak sahiplerine teslim edilir.", icon: <Key className="w-5 h-5" /> },
  ]

  const carouselImages = ["/projeler/1.jpg", "/projeler/2.jpg", "/projeler/3.jpg", "/projeler/4.jpg"]

  return (
    // BÜTÜNSEL TASARIM: Tek parça derin mat siyah arka plan
    <div className="w-full min-h-screen bg-[#0a0a0a] text-white relative overflow-x-hidden">
      
      {/* ==================== TÜM SAYFAYI HİZALAYAN KESİNTİSİZ GOLD TOZ KUTUSU ==================== */}
      <div className="fixed inset-0 h-full w-full z-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-[#F0B429]"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.left}%`,
              top: '-5%',
              boxShadow: '0 0 14px 2.5px rgba(240,180,41,0.6)',
            }}
            animate={{
              y: ['0vh', '110vh'], 
              x: [0, p.drift, p.drift * -1, 0], 
              opacity: [0, 0.85, 0.85, 0], 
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

      <div className="relative z-10 pt-36 md:pt-44 pb-20">
        
        {/* ============ 1. BAŞLIK ALANI ============ */}
        <section className="text-center px-6 mb-24">
          <FadeUp>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded border border-white/10 bg-white/[0.02] mb-6 shadow-2xl">
              <ShieldCheck className="w-4 h-4 text-[#F0B429]" />
              <span className="text-[#F0B429] text-[11px] font-bold tracking-[0.25em] uppercase">GÜVENLİ GELECEK</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight mb-8">
              Kentsel <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F0B429] to-[#D4960C]">Dönüşüm</span>
            </h1>
            <p className="font-body text-white/60 text-base md:text-xl max-w-3xl mx-auto leading-relaxed font-light">
              Sevindir İnşaat olarak, mevcut riskli yapılarınızı teknik yeterlilik, şeffaf süreç yönetimi ve sağlam mühendislik çözümleriyle modern, lüks ve güvenli yaşam alanlarına dönüştürüyoruz.
            </p>
          </FadeUp>
        </section>

        {/* ============ 2. SÜREÇ ADIMLARI ============ */}
        <section className="py-16 md:py-24">
          <div className="max-w-[1200px] mx-auto px-6">
            <FadeUp>
              <div className="flex flex-col items-center text-center mb-20">
                <span className="text-[#F0B429] font-bold text-[11px] tracking-[0.4em] uppercase mb-4">ADIM ADIM</span>
                <h2 className="font-display text-3xl md:text-5xl font-bold uppercase tracking-wide">Dönüşüm Süreci</h2>
                <div className="w-16 h-[1px] bg-[#F0B429]/50 mt-6" />
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {steps.map((step, idx) => (
                <FadeUp key={idx} delay={idx * 0.1}>
                  <div className="group relative p-8 rounded-2xl bg-[#111214]/50 backdrop-blur-md border border-white/[0.04] transition-all duration-400 hover:border-[#F0B429]/30 shadow-xl cursor-default h-full">
                    <span className="absolute top-4 right-5 text-white/[0.02] font-display text-6xl font-bold leading-none group-hover:text-[#F0B429]/5 transition-colors">{String(idx + 1).padStart(2, "0")}</span>
                    <div className="flex items-center gap-4 mb-5">
                      <div className="w-11 h-11 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-white/70 group-hover:bg-[#F0B429]/10 group-hover:text-[#F0B429] transition-all duration-500">
                        {step.icon}
                      </div>
                    </div>
                    <h3 className="text-lg font-display text-white font-bold tracking-wide mb-3 group-hover:text-[#F0B429] transition-colors">{step.title}</h3>
                    <p className="text-white/40 text-sm leading-relaxed font-light group-hover:text-white/60 transition-colors">{step.desc}</p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* ============ 3. SÜZÜLEN PROJE ŞERİDİ ============ */}
        <section className="py-16 overflow-hidden">
          <div className="container mx-auto px-6 max-w-5xl mb-12 text-center">
            <FadeUp>
              <span className="text-[#F0B429] font-bold text-[11px] tracking-[0.4em] uppercase mb-4 block">PORTFOLYO</span>
              <h2 className="font-display text-3xl md:text-5xl font-bold uppercase tracking-wide">Dönüşüm Projelerimiz</h2>
            </FadeUp>
          </div>

          <div className="relative w-full flex items-center">
            <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ repeat: Infinity, ease: "linear", duration: 40 }} className="flex w-max gap-5">
              {[...carouselImages, ...carouselImages, ...carouselImages].map((img, idx) => (
                <div key={idx} className="relative w-[360px] h-[250px] rounded-2xl overflow-hidden flex-shrink-0 group cursor-pointer border border-white/[0.06] hover:border-[#F0B429]/40 transition-all duration-500 shadow-2xl bg-[#111214]">
                  <Image src={img} alt="Proje" fill sizes="400px" className="object-cover brightness-90 transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent z-10" />
                  <div className="absolute bottom-5 left-5 z-20">
                    <span className="text-white font-display text-xl font-bold tracking-wide">Proje {(idx % 4) + 1}</span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ============ 4. ÖZET PANELİ ============ */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-6">
            <FadeUp>
              <div className="p-10 md:p-16 rounded-2xl bg-[#111214]/50 border border-white/[0.05] backdrop-blur-3xl text-center shadow-2xl">
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-6 uppercase">
                  Güvenli Yapılar, Kalıcı Çözümler
                </h2>
                <p className="font-body text-white/50 text-base md:text-lg mb-10 max-w-2xl mx-auto">
                  Sürecin her aşamasını titizlikle yönetiyoruz. Değer üreten sürdürülebilir bir gelecek için bizimle iletişime geçin.
                </p>
                <Link href="/iletisim">
                  <button className="px-12 py-4 bg-[#F0B429] hover:bg-[#D4960C] text-black rounded-lg font-bold text-[12px] uppercase tracking-widest transition-all hover:-translate-y-0.5 shadow-[0_0_30px_rgba(240,180,41,0.3)] flex items-center gap-2.5 mx-auto">
                    ÜCRETSİZ KEŞİF TALEP ET <ArrowRight className="w-4 h-4" />
                  </button>
                </Link>
              </div>
            </FadeUp>
          </div>
        </section>

      </div>
    </div>
  )
}