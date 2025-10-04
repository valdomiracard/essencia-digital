import PostCard from "@/components/PostCard"
import { getPostsByCategory } from "@/data/postsData"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function BemEstarPage() {
  const posts = getPostsByCategory("Bem-estar")

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <Link 
          href="/posts" 
          className="inline-flex items-center gap-2 text-primary hover:underline mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar para todos os posts
        </Link>
        <h1 className="text-3xl font-bold mb-2">Bem-estar</h1>
        <p className="text-muted-foreground">
          Dicas para qualidade de vida, saúde mental, equilíbrio e produtividade no ambiente de trabalho.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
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

      {posts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Nenhum post encontrado nesta categoria.</p>
        </div>
      )}
    </div>
  )
}