'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { MapPin, ArrowLeft, Building2, Calendar, ShieldCheck, ArrowRight } from 'lucide-react'

// --- PREMIUM FADE-UP ---
const FadeUp = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
    viewport={{ once: true, margin: "-40px" }}
    className={className}
  >
    {children}
  </motion.div>
)

// Ana sayfadaki mockup verilerin aynısı (İleride Supabase'den beslenecek)
const mockProjects = [
  { id: '1', title: 'Sevindir Premium Evleri', location: 'Avcılar / Merkez', img: '/projeler/1.jpg', year: '2025', area: '14,500 m²', status: 'Tamamlandı', details: 'Avcılar merkezinde modern mimari çizgiler, akıllı ev otomasyonları ve sarsılmaz radye temel mühendisliğiyle yükselen, lüksün yeni tanımı niteliğindeki prestij konut projemiz.' },
  { id: '2', title: 'Gümüşyaka Lüks Konutları', location: 'Avcılar / Gümüşpala', img: '/projeler/2.jpg', year: '2025', area: '8,200 m²', status: 'Tamamlandı', details: 'Göl ve deniz manzarasını mimari bütünlükle birleştiren, geniş peyzaj alanlarına ve elit iç mekan tasarımlarına sahip premium konut yerleşkesi.' },
  { id: '3', title: 'Modern Yaşam Kompleksi', location: 'Avcılar / Denizköşkler', img: '/projeler/3.jpg', year: '2024', area: '11,000 m²', status: 'Tamamlandı', details: 'Denizköşkler sahil şeridine yürüme mesafesinde, kentsel dönüşümün en başarılı örneği olarak yapılandırılan yüksek konfor odaklı rezidans kompleksi.' },
  { id: '4', title: 'Avcılar Kule Rezidans', location: 'Avcılar / Cihangir', img: '/projeler/4.jpg', year: '2024', area: '22,400 m²', status: 'Tamamlandı', details: 'Cihangir bölgesinde panoramik şehir manzarasına hakim, iş ve yaşam alanlarını entegre eden modern dikey mimari şaheseri.' },
  { id: '5', title: 'Ambarlı Sahil Konakları', location: 'Avcılar / Ambarlı', img: '/projeler/5.jpg', year: '2023', area: '9,800 m²', status: 'Tamamlandı', details: 'Ambarlı sahilinin kalbinde yer alan, az katlı yatay mimari konseptiyle tasarlanmış, müstakil lüksü kurumsal güvenceyle sunan konak projesi.' },
]

export default function ProjectDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  
  // URL'den gelen dinamik ID'yi yakalayıp mockup verimizle eşleştiriyoruz cavo
  const project = mockProjects.find((p) => p.id === params.id)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Eğer URL'deki ID mockup havuzunda yoksa ana listeye geri fırlat kanka
  if (!project) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center text-center p-6">
        <p className="text-white/40 font-body mb-4">Proje bulunamadı.</p>
        <Link href="/projelerimiz" className="text-[#F0B429] underline font-body text-sm">Galeriye Dön</Link>
      </div>
    )
  }

  const particles = mounted
    ? Array.from({ length: 15 }).map((_, i) => ({
        id: i,
        size: Math.random() * 3 + 1.5, 
        left: Math.random() * 100, 
        duration: Math.random() * 22 + 15, 
        delay: Math.random() * -20, 
        drift: Math.random() * 40 - 20, 
      })) 
    : []

  return (
    <div className="w-full min-h-screen bg-[#0a0a0a] text-white overflow-hidden relative pt-32 md:pt-40 pb-20">
      
      {/* KESİNTİSİZ AKAN GOLD TOZLAR */}
      <div className="fixed inset-0 h-full w-full z-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <motion.div key={p.id} className="absolute rounded-full bg-[#F0B429]"
            style={{ width: p.size, height: p.size, left: `${p.left}%`, top: '-5%', boxShadow: '0 0 14px 2.5px rgba(240,180,41,0.6)' }}
            animate={{ y: ['0vh', '110vh'], x: [0, p.drift, 0], opacity: [0, 0.85, 0.85, 0] }}
            transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'linear' }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-[1140px] mx-auto px-6">
        
        {/* Geri Dönüş Linki */}
        <div className="mb-8">
          <button 
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-white/40 hover:text-[#F0B429] transition-colors uppercase bg-white/[0.01] border border-white/5 px-4 py-2 rounded-lg cursor-pointer"
          >
            <ArrowLeft size={14} /> GALERİYE GERİ DÖN
          </button>
        </div>

        {/* PROJE BAŞLIK ALANI */}
        <div className="mb-12 text-left">
          <FadeUp>
            <div className="flex items-center gap-1.5 text-[#F0B429] text-xs font-bold tracking-widest uppercase mb-3">
              <MapPin size={14} /> {project.location}
            </div>
            <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white">
              {project.title}
            </h1>
          </FadeUp>
        </div>

        {/* İKİ KOLONLU PREMIUM DETAY GRID'I */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Sol Kolon: Büyük Sinematik Görsel */}
          <div className="lg:col-span-7">
            <FadeUp>
              <div className="relative h-[320px] sm:h-[450px] rounded-2xl overflow-hidden border border-white/[0.06] shadow-2xl bg-[#111214]">
                <Image 
                  src={project.img} 
                  alt={project.title}
                  fill
                  priority
                  className="object-cover brightness-95 saturate-[0.95]"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              </div>
            </FadeUp>
          </div>

          {/* Sağ Kolon: Teknik Kart Verileri ve Açıklama Metni */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <FadeUp delay={0.1}>
              <div className="bg-[#111214]/50 border border-white/[0.04] p-6 md:p-8 rounded-2xl shadow-xl flex flex-col gap-6">
                <h3 className="font-display text-lg font-bold text-white uppercase tracking-wide border-b border-white/[0.05] pb-3">
                  Proje Özellikleri
                </h3>
                
                {/* Künye Satırları */}
                <div className="grid grid-cols-2 gap-y-4 gap-x-2">
                  <div className="flex items-center gap-2.5">
                    <Calendar className="w-4 h-4 text-[#F0B429] shrink-0" />
                    <div>
                      <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest">Teslim Yılı</p>
                      <p className="text-sm font-semibold text-white/90">{project.year}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Building2 className="w-4 h-4 text-[#F0B429] shrink-0" />
                    <div>
                      <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest">Toplam Alan</p>
                      <p className="text-sm font-semibold text-white/90">{project.area}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 col-span-2">
                    <ShieldCheck className="w-4 h-4 text-[#F0B429] shrink-0" />
                    <div>
                      <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest">Durum</p>
                      <p className="text-sm font-semibold text-emerald-400">{project.status}</p>
                    </div>
                  </div>
                </div>

                <div className="w-full h-[1px] bg-white/[0.05]" />

                {/* Açıklama */}
                <div>
                  <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest mb-2">PROJE DETAYLARI</p>
                  <p className="font-body text-white/60 text-sm leading-relaxed font-light text-justify">
                    {project.details}
                  </p>
                </div>
              </div>
            </FadeUp>

            {/* Alt Katman Hızlı Aksiyon Kutusu */}
            <FadeUp delay={0.2}>
              <div className="p-6 bg-gradient-to-r from-[#111214] to-black border border-white/[0.03] rounded-xl flex items-center justify-between shadow-md">
                <p className="font-body text-xs text-white/40 max-w-[200px]">Benzer konut talepleri ve kentsel dönüşüm için bilgi alın.</p>
                <Link href="/iletisim">
                  <button className="h-11 px-5 bg-[#F0B429] hover:bg-[#D4960C] text-black font-bold text-[11px] uppercase tracking-widest rounded-lg flex items-center gap-2 transition-all hover:-translate-y-0.5 shadow-xl cursor-pointer">
                    İletişime Geç <ArrowRight size={14} />
                  </button>
                </Link>
              </div>
            </FadeUp>
          </div>

        </div>

      </div>
    </div>
  )
}