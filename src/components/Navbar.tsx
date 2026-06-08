'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { X, MessageSquare } from 'lucide-react'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  // Yan menü açıkken arkadaki sayfanın kaymasını engelleme
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => { document.body.style.overflow = 'unset' }
  }, [mobileMenuOpen])

  const navLinks = [
    { name: 'ANASAYFA', href: '/' },
    { name: 'HAKKIMIZDA', href: '/hakkimizda' },
    { name: 'PROJELER', href: '/projelerimiz' },
    { name: 'KENTSEL DÖNÜŞÜM', href: '/kentsel-donusum' },
    { name: 'İLETİŞİM', href: '/iletisim' },
  ]

  return (
    <>
      {/* ==================== KESİNTİSİZ TEK PARÇA SİYAH NAVBAR ==================== */}
      <nav className="fixed top-0 inset-x-0 z-50 h-[86px] px-4 md:px-12 flex items-center justify-between bg-black border-b border-white/[0.06] shadow-[0_10px_30px_rgba(0,0,0,0.5)]">

        {/* SOL TARAF: Menü Butonu */}
        <div className="flex-1 flex justify-start">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="flex items-center gap-2 border border-white/10 bg-white/[0.02] px-3 sm:px-5 py-2.5 rounded transition-all duration-300 hover:border-amber/50 hover:bg-white/[0.05] hover:shadow-[0_0_15px_rgba(240,180,41,0.2)] group focus:outline-none cursor-pointer"
          >
            <span className="font-body text-[11px] font-semibold uppercase tracking-widest text-white/80 group-hover:text-amber transition-colors hidden xs:inline sm:inline">
              MENU
            </span>
            <div className="flex flex-col gap-1 w-4">
              <span className="h-0.5 w-full bg-white group-hover:bg-amber transition-all duration-300 rounded-full" />
              <span className="h-0.5 w-full bg-white group-hover:bg-amber transition-all duration-300 rounded-full" />
            </div>
          </button>
        </div>

        {/* ORTA TARAF: Logo */}
        <div className="flex-shrink-0 text-center px-2">
          <Link href="/" className="font-display text-base sm:text-lg md:text-xl font-bold text-white tracking-[0.12em] sm:tracking-[0.2em] transition-all duration-300 hover:text-white/90 whitespace-nowrap">
            SEVİNDİR <span className="text-amber font-normal font-body text-xs sm:text-sm md:text-base tracking-wider sm:tracking-widest">İNŞAAT</span>
          </Link>
        </div>

        {/* SAĞ TARAF: WhatsApp Butonu */}
        <div className="flex-1 flex justify-end">
          <a
            href="https://wa.me/905000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-white/10 bg-white/[0.02] px-3 sm:px-5 py-2.5 rounded text-white/80 transition-all duration-300 hover:text-white hover:border-amber/50 hover:bg-white/[0.05] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(240,180,41,0.25)] focus:outline-none"
          >
            <MessageSquare className="w-4 h-4 text-amber" />
            <span className="font-body text-[11px] font-semibold uppercase tracking-widest hidden sm:inline">
              WHATSAPP HATTI
            </span>
          </a>
        </div>

      </nav>

      {/* ==================== SOLDAN AKAN YAN PANEL (DRAWER) ==================== */}
      <div className={`fixed inset-0 z-[200] transition-all duration-500 ease-in-out ${
        mobileMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'
      }`}>
        
        {/* Karartma Gölgeliği */}
        <div 
          onClick={() => setMobileMenuOpen(false)}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500"
        />

        {/* Soldan Süzülen İçerik Alanı */}
        <div className={`absolute top-0 left-0 bottom-0 w-full max-w-[440px] bg-black-soft border-r border-white/[0.06] p-8 md:p-12 flex flex-col justify-between transition-transform duration-500 ease-in-out shadow-[20px_0_60px_rgba(0,0,0,0.9)] ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>
          
          {/* Panel Üst Bilgi ve Kapat Butonu */}
          <div className="flex justify-between items-center border-b border-white/[0.05] pb-6">
            <span className="font-body text-[10px] font-bold uppercase tracking-widest text-white/30">
              MENU
            </span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 text-white/60 hover:text-white group transition-colors focus:outline-none cursor-pointer"
            >
              <span className="font-body text-[11px] font-semibold uppercase tracking-widest transition-colors group-hover:text-amber">KAPAT</span>
              <X className="w-4 h-4 group-hover:text-amber transition-transform duration-300 group-hover:rotate-90" />
            </button>
          </div>

          {/* Menü Linkleri */}
          <div className="flex flex-col gap-6 my-auto pl-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-display text-3xl md:text-4xl font-bold tracking-wide italic transition-all duration-300 hover:translate-x-4 block ${
                    isActive 
                      ? 'text-amber pl-2 border-l-2 border-amber' 
                      : 'text-white/80 hover:text-amber'
                  }`}
                >
                  {link.name}
                </Link>
              )
            })}
          </div>

          {/* Panel Alt Bilgi Alanı */}
          <div className="border-t border-white/[0.05] pt-6 flex justify-between items-center">
            <p className="font-body text-[10px] font-semibold uppercase tracking-widest text-white/20">
              SEVİNDİR İNŞAAT
            </p>
            <p className="font-body text-[10px] font-semibold uppercase tracking-widest text-amber/40">
              © 2026
            </p>
          </div>

        </div>
      </div>
    </>
  )
}