import Link from "next/link"
import { Github, Linkedin, Mail, Heart } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container py-10 px-4 md:px-6">
        {/* GRID CONTAINER - ADICIONEI ESTE DIV */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              Essência Digital
            </Link>
            <p className="text-muted-foreground mt-4 max-w-md">
              By Valdomira - Olá, sou a criadora do Essência Digital. Este espaço é dedicado a compartilhar experiências, aprendizados e conteúdos sobre carreira, tecnologia e bem-estar. 
              Meu objetivo é ajudar pessoas a crescerem pessoal e profissionalmente.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Navegação</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/posts" className="text-muted-foreground hover:text-foreground transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                  Sobre
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Conecte-se</h3>
            <div className="flex gap-4">
              <Link 
                href="https://github.com/valdomiracard" 
                className="p-2 bg-muted rounded-lg hover:bg-accent transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </Link>
              <Link 
                href="https://www.linkedin.com/in/valdomiracardoso/"
                className="p-2 bg-muted rounded-lg hover:bg-accent transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </Link>
              <Link 
                href="mailto:contato@essenciadigital.com" 
                className="p-2 bg-muted rounded-lg hover:bg-accent transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
        {/* FIM DO GRID CONTAINER */}

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground flex items-center gap-1 px-4 md:px-0">
            © {currentYear} Essência Digital. Feito com <Heart className="w-4 h-4 text-red-500 fill-current" /> usando Next.js
          </p>
          <div className="flex gap-6 mt-4 md:mt-0 px-4 md:px-0 w-full md:w-auto justify-center md:justify-normal">
            <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacidade
            </Link>
            <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Termos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}