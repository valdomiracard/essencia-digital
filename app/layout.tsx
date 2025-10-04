import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer" 
import "./globals.css"
import { Inter, Poppins } from 'next/font/google'
import { ThemeProvider } from "@/components/ThemeProvider"


const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata = {
  title: {
    default: "Essência Digital | Desenvolvimento, Carreira e Tecnologia",
    template: "%s | Essência Digital"
  },
  description: "Blog pessoal sobre desenvolvimento web, carreira em tecnologia, bem-estar e produtividade. Descubra conteúdos diversos e muito mais.",
  keywords: ["blog", "tecnologia", "carreira", "desenvolvimento web", "bem estar e muito mais"],
  authors: [{ name: "Valdomira Cardoso" }],
  creator: "Valdomira Cardoso",
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://essenciadigital.com',
    title: 'EssênciaDigital | Desenvolvimento, Carreira e Tecnologia',
    description: 'Blog pessoal sobre desenvolvimento web, carreira em tecnologia e bem-estar.',
    siteName: 'Essência Digital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Essência Digital',
    description: 'Blog pessoal sobre desenvolvimento web, carreira em tecnologia e bem-estar.',
    creator: '@valdomiracardoso',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} antialiased`}>
        <ThemeProvider>
          <div className="min-h-screen flex flex-col bg-background text-foreground">
            <Navbar />
            <main className="flex-1 px-4 sm:px-6 lg:px-8"> {/* ✅ AQUI - padding lateral */}
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}