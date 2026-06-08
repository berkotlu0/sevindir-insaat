'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowUp } from 'lucide-react'

export default function Footer() {
  const [activePopup, setActivePopup] = useState<'kvkk' | 'cerez' | null>(null)
  const [showScrollButton, setShowScrollButton] = useState(false)

  // Sayfa kaydırıldıkça yukarı çık butonunun akıllıca belirmesi
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollButton(true)
      } else {
        setShowScrollButton(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative w-full bg-black border-t border-white/[0.05] pt-16 pb-8 overflow-hidden select-none">
      
      {/* ==================== 1. DEV ARKA PLAN FİLİGRANI (TAM ORTALI & KESİNTİSİZ) ==================== */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <h2 className="font-display text-[12vw] font-black uppercase tracking-[0.03em] text-white/[0.02] whitespace-nowrap select-none select-none">
          SEVİNDİR İNŞAAT
        </h2>
      </div>

      {/* ==================== 2. ANA FOOTER İÇERİĞİ ==================== */}
      <div className="relative z-10 max-w-[1240px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-5 pb-12 items-start">
          
          {/* Sol Kolon: Logo ve Yeni Estetik Vizyon Metni */}
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <div className="flex items-center gap-2">
              <span className="font-display text-xl font-bold tracking-wider text-white uppercase">
                SEVİNDİR <span className="text-[#F0B429]">İNŞAAT</span>
              </span>
            </div>
            {/* Eskisi uçuruldu; lüks ve vizyoner yeni açıklama eklendi */}
            <p className="font-body text-xs md:text-[13px] text-white/40 leading-relaxed max-w-sm text-left">
              Geleceğin mimarisini güvenli temellerle buluşturuyor, Avcılar&apos;da lüks ve estetiğin zirvesini temsil eden premium yaşam alanlarına imza atıyoruz.
            </p>
            
            {/* Sosyal Medya */}
            <div className="flex items-center gap-3 mt-1">
              <a href="#" className="w-8 h-8 rounded-full bg-white/[0.02] border border-white/10 flex items-center justify-center text-white/50 hover:text-[#F0B429] hover:border-[#F0B429]/40 transition-all duration-300">
                <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/[0.02] border border-white/10 flex items-center justify-center text-white/50 hover:text-[#F0B429] hover:border-[#F0B429]/40 transition-all duration-300">
                <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Orta Kolon: Sayfalar */}
          <div className="md:col-span-3 flex flex-col items-start gap-3">
            <span className="font-body text-[10px] font-bold tracking-widest text-white/30 uppercase">SAYFALAR</span>
            <div className="flex flex-col items-start gap-2.5">
              <Link href="/hakkimizda" className="font-body text-xs text-white/50 hover:text-[#F0B429] transition-colors">Hakkımızda</Link>
              <Link href="/projelerimiz" className="font-body text-xs text-white/50 hover:text-[#F0B429] transition-colors">Projeler</Link>
              <Link href="/iletisim" className="font-body text-xs text-white/50 hover:text-[#F0B429] transition-colors">İletişim</Link>
            </div>
          </div>

          {/* Sağ Kolon: İletişim */}
          <div className="md:col-span-4 flex flex-col items-start gap-3">
            <span className="font-body text-[10px] font-bold tracking-widest text-white/30 uppercase">İLETİŞİM</span>
            <div className="flex flex-col items-start gap-2 text-left">
              <p className="font-body text-xs text-white/50 leading-relaxed">
                <span className="text-white/30 font-medium">E-Posta:</span> info@sevindirinsaat.com
              </p>
              <p className="font-body text-xs text-white/50 leading-relaxed">
                <span className="text-white/30 font-medium">Telefon:</span> 0532 595 9334
              </p>
            </div>
          </div>

        </div>

        {/* İnce Alt Çizgi */}
        <div className="w-full h-[1px] bg-white/[0.05] mb-6" />

        {/* ==================== 3. EN ALT BAR: TELİF, HUKUKİ LİNKLER VE B&S LOGO ==================== */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
          
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2 font-body text-[11px] text-white/30">
            <span>© 2026 Sevindir İnşaat. Tüm hakları saklıdır.</span>
            <button type="button" onClick={() => setActivePopup('kvkk')} className="hover:text-[#F0B429] transition-colors cursor-pointer">KVKK</button>
            <button type="button" onClick={() => setActivePopup('cerez')} className="hover:text-[#F0B429] transition-colors cursor-pointer">Çerez Politikası</button>
          </div>

          {/* B&S MEDIA İMZASI - Artık Üst Üste Binme Durumu Tamamen Bitti */}
          <div className="shrink-0">
            <a 
              href="https://bnsmedia.co" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group flex flex-col items-end gap-0.5 relative no-underline select-none"
            >
              <span className="text-[7px] tracking-[0.4em] text-white/20 uppercase font-body group-hover:text-[#F0B429] transition-colors duration-500">
                Digital Architecture by
              </span>
              <div className="flex items-center gap-3">
                <div className="hidden md:block w-0 h-[1px] bg-[#F0B429] transition-all duration-500 ease-in-out group-hover:w-12" />
                <span className="font-display text-xl text-white/30 group-hover:text-white transition-all duration-500 tracking-[0.08em] uppercase italic font-light">
                  B&S <span className="text-white/20 group-hover:text-[#F0B429] transition-colors duration-500 not-italic font-normal">Media</span>
                </span>
              </div>
              <div className="overflow-hidden h-2.5">
                <span className="block text-[6px] tracking-[0.5em] text-white/0 uppercase font-body translate-y-full group-hover:translate-y-0 group-hover:text-white/20 transition-all duration-700 ease-out">
                  Designed to Define
                </span>
              </div>
            </a>
          </div>

        </div>
      </div>

      {/* ==================== 4. AKILLI & FIXED YUKARI ÇIKMA BUTONU ==================== */}
      {/* Sadece sayfa aşağı kayınca sağ en köşede beliren, lüks asansör buton düzeni */}
      <button 
        type="button"
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 w-10 h-10 rounded-full bg-[#111214]/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/50 hover:text-[#F0B429] hover:border-[#F0B429]/40 transition-all duration-500 cursor-pointer focus:outline-none z-50 shadow-2xl ${
          showScrollButton ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4 animate-pulse" />
      </button>

      {/* ==================== 5. MINIMAL POPUP MODAL SİSTEMİ ==================== */}
      {activePopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#111214] border border-white/[0.08] p-6 md:p-8 rounded-xl max-w-xl w-full relative max-h-[80vh] overflow-y-auto shadow-2xl">
            <h3 className="font-display text-xl font-bold text-white mb-4">
              {activePopup === 'kvkk' ? 'KVKK Aydınlatma Metni' : 'Çerez Politikası'}
            </h3>
            <div className="font-body text-xs md:text-sm text-white/50 leading-relaxed space-y-3 text-left">
              {activePopup === 'kvkk' ? (
                <>
                  <p>Sevindir İnşaat olarak kişisel verilerinizin güvenliği konusunda azami hassasiyet göstermekteyiz. 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca, verileriniz hukuka ve dürüstlük kurallarına uygun olarak işlenmektedir.</p>
                  <p>Verileriniz, kentsel dönüşüm başvurularınızın değerlendirilmesi ve sizlerle sağlıklı kurumsal iletişim kurulabilmesi amacıyla güvenli altyapımızda muhafaza edilir.</p>
                </>
              ) : (
                <>
                  <p>Web sitemiz, kullanıcı deneyiminizi iyileştirmek, site performansını analiz etmek ve lüks konut portföyümüzü ilgi alanlarınıza göre özelleştirmek amacıyla çerezler (cookies) kullanmaktadır.</p>
                  <p>Sitemizi kullanmaya devam ederek kurumsal çerez politikamıza ve tarayıcı tercihlerinize uygun veri saklama süreçlerine onay vermiş sayılırsınız.</p>
                </>
              )}
            </div>
            <button 
              type="button"
              onClick={() => setActivePopup(null)}
              className="mt-6 w-full font-body text-[11px] font-semibold tracking-wider uppercase h-10 bg-white/5 text-white hover:bg-[#F0B429] hover:text-black rounded transition-all duration-300 cursor-pointer"
            >
              KAPAT
            </button>
          </div>
        </div>
      )}

    </footer>
  )
}