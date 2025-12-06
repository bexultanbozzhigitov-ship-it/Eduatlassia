import type { Metadata } from 'next'
import { Poppins, Space_Grotesk, Montserrat } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins'
})

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk'
})

const montserrat = Montserrat({ 
  subsets: ['latin', 'cyrillic'],
  weight: ['800', '900'],
  variable: '--font-montserrat'
})

export const metadata: Metadata = {
  title: 'EduAtlassia | Каталог университетов Казахстана',
  description: 'Интеллектуальный каталог университетов Республики Казахстан с AI-ассистентом для подбора идеального образования',
  keywords: 'университеты, Казахстан, образование, поступление, AI, вузы',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" className={`${poppins.variable} ${spaceGrotesk.variable} ${montserrat.variable}`}>
      <body className="font-sans antialiased">
        {/* Фоновые частицы */}
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="floating-shape w-[400px] h-[400px] top-[10%] right-[5%] bg-gradient-to-r from-amber-500 to-yellow-600" style={{animationDelay: '0s'}} />
          <div className="floating-shape w-[300px] h-[300px] bottom-[20%] left-[10%] bg-gradient-to-r from-orange-500 to-amber-500" style={{animationDelay: '-5s'}} />
          <div className="floating-shape w-[250px] h-[250px] top-[50%] right-[20%] bg-gradient-to-r from-yellow-500 to-orange-500" style={{animationDelay: '-10s'}} />
        </div>
        
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
