import type { Metadata } from 'next'
import './globals.css'
import LenisProvider from '@/components/LenisProvider'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'GO24 by Pexpo | Hydrate The Future',
  description: 'Futuristic hydration engineered for every moment. ISI Certified. 24H Cold. 25H Hot. India\'s most premium stainless steel bottle.',
  openGraph: {
    title: 'GO24 | Hydrate The Future',
    description: 'Futuristic hydration engineered for every moment.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-black text-white antialiased">
        <div className="noise" />
        <LenisProvider>
          <Navbar />
          {children}
          <Footer />
        </LenisProvider>
      </body>
    </html>
  )
}