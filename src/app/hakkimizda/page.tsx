'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Building2, Users, Target, Eye, ShieldCheck, HardHat, CalendarCheck2 } from 'lucide-react'

// --- ÖLÇEĞİ BÜYÜTÜLMÜŞ PREMIUM FADE-UP ANİMASYONU ---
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

export default function AboutPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Tüm sayfada kesintisiz akacak narin gold tozlar
  const particles = mounted
    ? Array.from({ length: 15 }).map((_, i) => ({
        id: i,
        size: Math.random() * 3 + 1.5, 
        left: Math.random() * 100, 
        duration: Math.random() * 18 + 14, 
        delay: Math.random() * -20, 
        drift: Math.random() * 40 - 20, 
      })) 
    : []

  const principles = [
    { icon: <ShieldCheck className="w-6 h-6"/>, title: "Güven", desc: "Temelinde dürüstlük, kurumsal şeffaflık ve sıfır hata payı yatan sarsılmaz bir bağ." },
    { icon: <Building2 className="w-6 h-6"/>, title: "Mükemmeliyetçilik", desc: "Her lüks yaşam alanında kurumsal inşaat standartlarının çok üzerine çıkma çabası." },
    { icon: <Users className="w-6 h-6"/>, title: "Müşteri Odaklılık", desc: "Hak sahiplerinin hayallerini ve tüm gelecek beklentilerini projelerimizin tam merkezine koyma." },
    { icon: <HardHat className="w-6 h-6"/>, title: "Sürdürülebilirlik", desc: "Gelecek nesillere daha güvenli, depreme tam dayanımlı ve prestijli çevreler bırakma bilinci." },
  ]

  return (
    // TEK PARÇA GÖVDE: Eski hero kaldırıldı, paddingler dengelendi ve direkt Kimiz Biz ile başlıyor.
    <div className="w-full min-h-screen bg-[#0a0a0a] text-white overflow-hidden relative pt-36 md:pt-44 pb-20">
      
      {/* ==================== TÜM SAYFAYI KAPSAYAN KESİNTİSİZ GOLD TOZLAR ==================== */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-[#F0B429]"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.left}%`,
              top: '-2%',
              boxShadow: '0 0 14px 2.5px rgba(240,180,41,0.6)',
            }}
            animate={{
              y: ['0vh', '120vh'], 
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

      {/* ==================== 1. KİMİZ BİZ? BÖLÜMÜ (DOĞRUDAN BAŞLANGIÇ) ==================== */}
      <section className="relative w-full py-12 md:py-16 z-10">
        <div className="max-w-[900px] mx-auto px-6">
          <FadeUp className="flex flex-col items-center text-center">
            <span className="font-body text-[12px] font-bold uppercase tracking-widest text-[#F0B429] mb-4 bg-white/[0.02] border border-white/10 px-3 py-1 rounded">
              KURUMSAL PROFİL
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-bold uppercase mb-6 tracking-tight">
              Kimiz Biz?
            </h1>
            <div className="w-16 h-[1px] bg-[#F0B429]/50 mb-12"></div>
            
            {/* Büyük ölçekli premium metin alanı */}
            <div className="space-y-8 font-body text-white/70 text-base md:text-[19px] leading-relaxed text-left md:text-center font-light">
              <p>
                Sevindir İnşaat olarak, kurulduğumuz günden bu yana inşaat ve mühendislik sektöründe edindiğimiz köklü tecrübe ile kentsel dönüşüm alanında premium çözümler sunmaktayız.
              </p>
              <p>
                Kalite, sarsılmaz güven ve privileges zamanında teslim ilkelerini merkeze alarak; Avcılar bölgesindeki eski ve riskli yapıları modern, deprem yönetmeliklerine tam uyumlu ve estetik açıdan değer kazanan premium yaşam alanlarına dönüştürüyoruz.
              </p>
              <p>
                Her projede nihai amacımız; kat sahiplerinin ve çözüm ortaklarımızın mutlak memnuniyetini esas alarak, tüm yasal ve mimari süreçleri tam bir şeffaflık ve kurumsal planlamayla yönetmektir.
              </p>
              <p className="font-display text-xl md:text-3xl text-white font-bold mt-14 italic text-center tracking-wide">
                &ldquo;Sadece binalar değil, yarınlar için <span className="text-[#F0B429] not-italic">güven inşa ediyoruz.</span>&rdquo;
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ==================== 2. İLKELER & SAYAÇLAR BÖLÜMÜ ==================== */}
      <section className="relative w-full py-16 md:py-24 z-10">
        <div className="max-w-[1200px] mx-auto px-6">
          
          <FadeUp>
            <div className="flex flex-col items-center text-center mb-20">
              <span className="text-[#F0B429] font-bold text-[11px] tracking-[0.4em] uppercase mb-4">DEĞERLERİMİZ</span>
              <h2 className="font-display text-3xl md:text-5xl font-bold uppercase mb-12">
                Bizi Biz Yapan İlkeler
              </h2>
              
              {/* Premium Büyük Sayaç Rozetleri */}
              <div className="flex flex-wrap items-center gap-6 justify-center w-full">
                <div className="flex items-center gap-4 p-2 pr-8 bg-white/[0.02] border border-white/[0.06] rounded-full transition-all duration-300 hover:border-[#F0B429]/30 group cursor-default">
                  <div className="w-11 h-11 rounded-full bg-white/[0.02] border border-white/10 flex items-center justify-center text-white/70 group-hover:bg-[#F0B429]/10 group-hover:text-[#F0B429] group-hover:border-[#F0B429]/40 transition-all duration-300">
                    <Building2 className="w-5 h-5"/>
                  </div>
                  <div className="text-left">
                    <p className="text-white text-base md:text-lg font-bold tracking-tight">25+</p>
                    <p className="text-white/30 text-[10px] tracking-wider uppercase font-bold">Tamamlanan Proje</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-2 pr-8 bg-white/[0.02] border border-white/[0.06] rounded-full transition-all duration-300 hover:border-[#F0B429]/30 group cursor-default">
                  <div className="w-11 h-11 rounded-full bg-white/[0.02] border border-white/10 flex items-center justify-center text-white/70 group-hover:bg-[#F0B429]/10 group-hover:text-[#F0B429] group-hover:border-[#F0B429]/40 transition-all duration-300">
                    <Users className="w-5 h-5"/>
                  </div>
                  <div className="text-left">
                    <p className="text-white text-base md:text-lg font-bold tracking-tight">1.500+</p>
                    <p className="text-white/30 text-[10px] tracking-wider uppercase font-bold">Mutlu Yaşam Alanı</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-2 pr-8 bg-white/[0.02] border border-white/[0.06] rounded-full transition-all duration-300 hover:border-[#F0B429]/30 group cursor-default">
                  <div className="w-11 h-11 rounded-full bg-white/[0.02] border border-white/10 flex items-center justify-center text-white/70 group-hover:bg-[#F0B429]/10 group-hover:text-[#F0B429] group-hover:border-[#F0B429]/40 transition-all duration-300">
                    <CalendarCheck2 className="w-5 h-5"/>
                  </div>
                  <div className="text-left">
                    <p className="text-white text-base md:text-lg font-bold tracking-tight">Çeyrek Asır</p>
                    <p className="text-white/30 text-[10px] tracking-wider uppercase font-bold">Sektörel Tecrübe</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Değer Kartları Alanı */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
            {principles.map((p, idx) => (
              <FadeUp key={idx} delay={idx * 0.1}>
                <div className="p-8 rounded-2xl bg-[#111214]/50 backdrop-blur-md border border-white/[0.04] flex flex-col items-center text-center group hover:border-[#F0B429]/30 transition-all duration-400 h-full cursor-default shadow-xl">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-white/60 mb-6 group-hover:border-[#F0B429] group-hover:bg-[#F0B429]/10 group-hover:text-[#F0B429] transition-all duration-400">
                    {p.icon}
                  </div>
                  <h3 className="font-display text-xl text-white font-bold mb-3 tracking-wide group-hover:text-[#F0B429] transition-colors duration-300">
                    {p.title}
                  </h3>
                  <p className="font-body text-white/40 text-[14px] leading-relaxed group-hover:text-white/60 transition-colors duration-300">
                    {p.desc}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>

        </div>
      </section>

      {/* ==================== 3. VİZYON & MİSYON BÖLÜMÜ ==================== */}
      <section className="relative w-full py-16 md:py-24 z-10">
        <div className="max-w-[1140px] mx-auto px-6">
          
          <FadeUp>
            <div className="flex flex-col items-center text-center mb-20">
              <span className="text-[#F0B429] font-bold text-[11px] tracking-[0.4em] uppercase mb-4">KURUMSAL BAKIŞIMIZ</span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-none uppercase">
                VİZYON <span className="text-white/30">&</span> MİSYON
              </h2>
            </div>
          </FadeUp>

          {/* Vizyon & Misyon İkili Kart Düzeni */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* VİZYON KARTU */}
            <FadeUp>
              <div className="p-10 md:p-12 rounded-2xl bg-[#111214]/50 backdrop-blur-md border border-white/[0.04] shadow-2xl hover:border-[#F0B429]/30 transition-all duration-400 h-full group cursor-default">
                <div className="w-14 h-14 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-[#F0B429] mb-8 group-hover:bg-[#F0B429]/10 transition-all duration-400">
                  <Target className="w-7 h-7"/>
                </div>
                <h3 className="font-display text-2xl md:text-3xl text-white font-bold mb-5 group-hover:text-[#F0B429] transition-colors duration-300">Vizyonumuz</h3>
                <div className="font-body text-white/50 text-base leading-relaxed space-y-4 group-hover:text-white/70 transition-colors duration-400 font-light">
                  <p>
                    Kentsel dönüşüm ve premium konut sektöründe güvenilirliği, şeffaflığı og yüksek mimari kalite anlayışı ile öne çıkan; modern, depreme tam dayanıklı yapılar üreten öncü marka olmak.
                  </p>
                  <p>
                    Faaliyet yürüttüğümüz tüm lokasyonlarda yaşam kalitesini maksimuma çıkaran, çevre dostu ve estetik odaklı sürdürülebilir lüks projelerle inşaat sektörüne yön vermek.
                  </p>
                </div>
              </div>
            </FadeUp>
            
            {/* MİSYON KARTU */}
            <FadeUp delay={0.15}>
              <div className="p-10 md:p-12 rounded-2xl bg-[#111214]/50 backdrop-blur-md border border-white/[0.04] shadow-2xl hover:border-[#F0B429]/30 transition-all duration-400 h-full group cursor-default">
                <div className="w-14 h-14 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-[#F0B429] mb-8 group-hover:bg-[#F0B429]/10 transition-all duration-400">
                  <Eye className="w-7 h-7"/>
                </div>
                <h3 className="font-display text-2xl md:text-3xl text-white font-bold mb-5 group-hover:text-[#F0B429] transition-colors duration-300">Misyonumuz</h3>
                <div className="font-body text-white/50 text-base leading-relaxed space-y-4 group-hover:text-white/70 transition-colors duration-400 font-light">
                  <p>
                    Sektördeki çeyrek asırlık tecrübemiz ışığında; kentsel dönüşüm periyodunu tüm kat sahipleri için hukuki ve teknik açıdan güvenli, pürüzsüz ve şeffaf bir sürece bağlamak.
                  </p>
                  <p>
                    Fikir aşamasından anahtar teslim anına kadar her etabını büyük bir mühendislik titizliğiyle yürüterek, müşterilerimize konforlu, sarsılmaz ve yüksek finansal değere sahip premium alanlar sunmak.
                  </p>
                </div>
              </div>
            </FadeUp>

          </div>
        </div>
      </section>

    </div>
  )
}