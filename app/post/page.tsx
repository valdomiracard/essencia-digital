import PostCard from "@/components/PostCard"
import { getRecentPosts, getAllCategories } from "@/data/postsData"
import Link from "next/link"

export default function PostsPage() {
  const posts = getRecentPosts()
  const categories = getAllCategories()

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Todos os Posts</h1>
        <p className="text-muted-foreground mb-6">
          Explore todos os artigos publicados no blog, organizados por categoria.
        </p>

        {/* Filtros por Categoria */}
        <div className="flex flex-wrap gap-2 mb-8">
          <Link
            href="/posts"
            className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium"
          >
            Todos
          </Link>
          {categories.map((category) => (
            <Link
              key={category}
              href={`/posts/${category.toLowerCase()}`}
              className="px-4 py-2 bg-muted text-muted-foreground hover:bg-accent rounded-full text-sm font-medium transition-colors"
            >
              {category}
            </Link>
          ))}
        </div>
      </div>

      {/* Grid de Posts */}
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
          <p className="text-muted-foreground">Nenhum post encontrado.</p>
        </div>
      )}
    </div>
  )
}