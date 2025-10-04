import PostCard from "@/components/PostCard"
import { getPostsByCategory } from "@/data/postsData"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function TecnologiaPage() {
  const posts = getPostsByCategory("Tecnologia")

  return (
    <div className="container max-w-7xl mx-auto px-4 py-8 animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <Link 
          href="/posts" 
          className="inline-flex items-center gap-2 text-primary hover:underline mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar para todos os posts
        </Link>
        <h1 className="text-3xl font-bold mb-2">Tecnologia</h1>
        <p className="text-muted-foreground text-lg">
          Novidades tecnológicas, tendências, ferramentas e inovações no mundo da programação e desenvolvimento.
        </p>
        <div className="mt-2 text-sm text-gray-500">
          {posts.length} artigo(s) encontrado(s)
        </div>
      </div>

      {/* Posts */}
      {posts.length > 0 ? (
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
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">Nenhum post encontrado na categoria Tecnologia.</p>
          <Link 
            href="/posts" 
            className="inline-flex items-center gap-2 text-primary hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Ver todos os posts
          </Link>
        </div>
      )}
    </div>
  )
}