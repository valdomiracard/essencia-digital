import PostCard from "@/components/PostCard"
import { getRecentPosts } from "@/data/postsData"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

export default function Home() {
  const recentPosts = getRecentPosts(6)

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="text-center py-16 bg-gradient-to-br from-background via-background to-muted/30 rounded-3xl mb-16">
        {/* ✅ Container adicionado - mantém todo o conteúdo original */}
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Bem-vindo ao Blog Esseência Digital</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Descubra Conteúdos sobre{" "}
              <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Tecnologia & Carreira
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
              Explore artigos sobre desenvolvimento web, crescimento profissional, bem-estar 
              e muito mais. Aprenda com experiências reais e descubra novas perspectivas.
            </p>
          </div>
        </div>
      </section>

      
      <section className="mb-16">
       
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-2">Posts Recentes</h2>
              <p className="text-muted-foreground">
                Confira os últimos artigos publicados
              </p>
            </div>
            <Link 
              href="/posts" 
              className="hidden sm:inline-flex items-center gap-2 text-primary hover:underline font-semibold"
            >
              Ver todos
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {recentPosts.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {recentPosts.map((post) => (
                <PostCard 
                  key={post.slug}
                  slug={post.slug}
                  title={post.title}
                  summary={post.summary}
                  date={post.date}
                  category={post.category}
                  image={post.image}
                  readTime={post.readTime}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Nenhum post encontrado.</p>
            </div>
          )}

          <div className="flex sm:hidden justify-center mt-8">
            <Link 
              href="/posts" 
              className="inline-flex items-center gap-2 px-6 py-3 border border-border rounded-full font-semibold hover:bg-accent transition-all"
            >
              Ver todos os posts
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-muted/50 rounded-2xl py-8 mb-16">
        <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Vamos Conversar?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Tem alguma dúvida, sugestão ou quer colaborar? 
            Fique à vontade para entrar em contato!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-all"
            >
              Entrar em Contato
            </Link>
            <Link 
              href="/about"
              className="inline-flex items-center justify-center px-6 py-3 border border-border rounded-full font-semibold hover:bg-accent transition-all"
            >
              Conhecer Mais
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}