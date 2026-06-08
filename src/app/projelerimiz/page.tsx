'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, MapPin, Construction, ArrowUpRight } from 'lucide-react'
import { supabase } from '@/lib/supabase'

// --- ÖLÇEĞİ BÜYÜTÜLMÜŞ PREMIUM FADE-UP ---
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

// --- PROJE KARTI BİLEŞENİ ---
const ProjectCard = ({ project }: { project: any }) => {
  const [currentIdx, setCurrentIdx] = useState(0)
  const images = Array.isArray(project.images) ? project.images : [project.img]

  const next = (e: React.MouseEvent) => {
    e.preventDefault()
    setCurrentIdx((prev) => (prev + 1) % images.length)
  }

  const prev = (e: React.MouseEvent) => {
    e.preventDefault()
    setCurrentIdx((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <Link href={`/projelerimiz/${project.id}`} className="block group">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative bg-[#111214]/40 border border-white/[0.04] rounded-2xl overflow-hidden hover:border-[#F0B429]/40 transition-all duration-500 shadow-xl h-full flex flex-col justify-between"
      >
        {/* SİNEMATİK GÖRSEL ALANI */}
        <div className="relative h-[380px] w-full overflow-hidden bg-black-soft">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIdx}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="relative w-full h-full"
            >
              <Image 
                src={images[currentIdx]} 
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-103 brightness-90 group-hover:brightness-100"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </motion.div>
          </AnimatePresence>

          {/* Alttan Yukarı Vuran Lüks Gölge */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90 pointer-events-none" />

          {/* OK KONTROLLERİ */}
          {images.length > 1 && (
            <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button type="button" onClick={prev} className="p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white hover:bg-[#F0B429] hover:text-black transition-colors cursor-pointer">
                <ChevronLeft size={18} />
              </button>
              <button type="button" onClick={next} className="p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white hover:bg-[#F0B429] hover:text-black transition-colors cursor-pointer">
                <ChevronRight size={18} />
              </button>
            </div>
          )}

          {/* GÖRSEL SAYACI */}
          <div className="absolute bottom-5 right-5 px-3 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10 text-[9px] font-bold text-white/80 uppercase tracking-widest z-20">
            {currentIdx + 1} / {images.length}
          </div>
        </div>

        {/* İÇERİK BİLGİLERİ */}
        <div className="p-6 md:p-8 flex flex-col justify-between flex-grow">
          <div>
            <div className="flex items-center gap-1.5 text-[#F0B429] text-[11px] font-bold tracking-widest uppercase mb-3">
              <MapPin size={13} /> {project.location}
            </div>
            <h3 className="text-xl md:text-2xl font-display font-bold text-white tracking-wide mb-4 transition-colors group-hover:text-[#F0B429]">
              {project.title}
            </h3>
            <p className="font-body text-white/40 text-xs md:text-sm leading-relaxed font-light line-clamp-3">
              {project.description}
            </p>
          </div>

          {/* Kart Altı Premium Detay Çizgisi */}
          <div className="mt-6 pt-5 border-t border-white/[0.04] flex items-center justify-between">
            <span className="font-body text-[11px] font-bold tracking-widest text-white/30 uppercase group-hover:text-white transition-colors">
              PROJEYİ İNCELE →
            </span>
            <div className="w-8 h-8 rounded-full bg-white/[0.02] border border-white/10 flex items-center justify-center text-white/40 group-hover:border-[#F0B429] group-hover:text-[#F0B429] transition-all group-hover:rotate-45">
              <ArrowUpRight size={16} />
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    async function getProjects() {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false })

      // Veritabanı boş olsa bile ana sayfadaki o meşhur 5 projenin mockup listesini tam kadro basıyoruz cavo
      if (!error && data && data.length > 0) {
        setProjects(data)
      } else {
        setProjects([
          { id: '1', title: 'Sevindir Premium Evleri', location: 'Avcılar / Merkez', description: 'Avcılar merkezinde modern mimari çizgiler ve sarsılmaz deprem dayanımıyla yükselen, lüksün yeni tanımı konut projemiz.', img: '/projeler/1.jpg', images: ['/projeler/1.jpg', '/projeler/2.jpg'] },
          { id: '2', title: 'Gümüşyaka Lüks Konutları', location: 'Avcılar / Gümüşpala', description: 'Göl ve deniz manzarasını bir arada sunan, geniş sosyal alanlara sahip premium villa ve konut yerleşkesi.', img: '/projeler/2.jpg', images: ['/projeler/2.jpg'] },
          { id: '3', title: 'Modern Yaşam Kompleksi', location: 'Avcılar / Denizköşkler', description: 'Denizköşkler sahil şeridine yürüme mesafesinde, akıllı ev sistemleriyle donatılmış, kentsel dönüşümün şaheseri.', img: '/projeler/3.jpg', images: ['/projeler/3.jpg'] },
          { id: '4', title: 'Avcılar Kule Rezidans', location: 'Avcılar / Cihangir', description: 'Cihangir bölgesinde panoramik şehir manzarasına hakim, iş ve lüks yaşam alanlarını entegre eden modern dikey mimari.', img: '/projeler/4.jpg', images: ['/projeler/4.jpg'] },
          { id: '5', title: 'Ambarlı Sahil Konakları', location: 'Avcılar / Ambarlı', description: 'Az katlı yatay mimari konseptiyle tasarlanmış, müstakil sahil lüksünü kurumsal güvenceyle sunan seçkin konak projesi.', img: '/projeler/5.jpg', images: ['/projeler/5.jpg'] },
        ])
      }
      setLoading(false)
    }
    getProjects()
  }, [])

  // Sayfa boyu durmaksızın yağan gold tozlar
  const particles = mounted
    ? Array.from({ length: 18 }).map((_, i) => ({
        id: i,
        size: Math.random() * 3 + 1.5, 
        left: Math.random() * 100, 
        duration: Math.random() * 24 + 16, 
        delay: Math.random() * -25, 
        drift: Math.random() * 40 - 20, 
      })) 
    : []

  return (
    <div className="w-full min-h-screen bg-[#0a0a0a] text-white overflow-hidden relative pt-36 md:pt-44 pb-24">
      
      {/* ==================== KESİNTİSİZ AKAN GOLD TOZLAR ==================== */}
      <div className="fixed inset-0 h-full w-full z-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <motion.div key={p.id} className="absolute rounded-full bg-[#F0B429]"
            style={{ width: p.size, height: p.size, left: `${p.left}%`, top: '-5%', boxShadow: '0 0 14px 2.5px rgba(240,180,41,0.6)' }}
            animate={{ y: ['0vh', '110vh'], x: [0, p.drift, 0], opacity: [0, 0.85, 0.85, 0] }}
            transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'linear' }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-8">
        
        {/* Başlık Grubu */}
        <div className="text-center mb-16 md:mb-24">
          <FadeUp>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded border border-white/10 bg-white/[0.02] mb-6 shadow-2xl">
              <Construction className="w-4 h-4 text-[#F0B429]" />
              <span className="text-[#F0B429] text-[11px] font-bold tracking-[0.25em] uppercase">MİMARİ PORTFOLYO</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight">
              Proje <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F0B429] to-[#D4960C]">Galerimiz</span>
            </h1>
          </FadeUp>
        </div>

        {/* 5'Lİ PREMIUM KART GRID ALANI */}
        {loading ? (
          <div className="text-center text-[#F0B429] font-display text-xl animate-pulse py-20">Projeler Senkronize Ediliyor...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-[1240px] mx-auto w-full">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}

      </div>
    </div>
  )
}