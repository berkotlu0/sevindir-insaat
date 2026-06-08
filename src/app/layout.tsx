import type { Metadata, Viewport } from 'next'
import { Libre_Baskerville, DM_Sans } from 'next/font/google'
import Navbar from '@/components/Navbar' 
import Footer from '@/components/Footer' // Footer importu çakıldı cavo
import './globals.css'

const libreBaskerville = Libre_Baskerville({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
})

export const metadata: Metadata = {
  title: 'Sevindir İnşaat | Avcılar Kentsel Dönüşüm ve Mimarlık',
  description: 'Avcılar\'ın güvenli yarınlarını modern, lüks ve premium mimari yapılarla birlikte inşa ediyoruz.',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#000000',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr" className={`${libreBaskerville.variable} ${dmSans.variable} scroll-smooth`}>
      <body className="bg-black text-white/90 font-body antialiased overflow-x-hidden selection:bg-[#F0B429]/30 selection:text-[#F0B429]">
        {/* Navbar her sayfada üstte asılı */}
        <Navbar /> 
        
        <main>{children}</main>
        
        {/* Footer'ı tam dediğin yere çaktım cavo */}
        <Footer />
      </body>
    </html>
  )
}