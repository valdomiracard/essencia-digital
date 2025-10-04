import { notFound } from "next/navigation"
import Image from "next/image"
import { posts, getPostBySlug } from "@/data/postsData"
import { CommentsBox } from "@/components/CommentsBox"
import { Calendar, Clock, User } from "lucide-react"

// ✅ Client Component para as ações interativas
import PostActions from "./PostActionsClient"

// ✅ Geração estática para melhor performance
export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

// ✅ Metadata dinâmica para SEO
export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)
  
  if (!post) {
    return {
      title: "Post Não Encontrado",
      description: "O post que você está procurando não existe.",
    }
  }

  return {
    title: `${post.title} | MeuBlog`,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: 'article',
      publishedTime: post.date,
      images: [post.image],
    },
  }
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)

  if (!post) return notFound()

  const formattedDate = new Date(post.date).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Cabeçalho do Post */}
      <header className="mb-8">
        {/* Categoria */}
        <div className="flex items-center justify-between mb-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200">
            {post.category}
          </span>
          
          {/* Tempo de leitura */}
          {post.readTime && (
            <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
              <Clock className="w-4 h-4" />
              <span>{post.readTime}</span>
            </div>
          )}
        </div>

        {/* Título */}
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
          {post.title}
        </h1>

        {/* Metadados */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-6">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <time dateTime={post.date}>{formattedDate}</time>
          </div>
          
          {post.author && (
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>Por {post.author}</span>
            </div>
          )}
        </div>

        {/* Imagem de capa */}
        <div className="relative h-80 sm:h-96 w-full rounded-2xl overflow-hidden shadow-lg mb-6">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
          />
        </div>

        {/* Resumo */}
        <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6 border-l-4 border-pink-500 pl-4 italic">
          {post.summary}
        </p>
      </header>

      {/* Conteúdo do Post */}
      <section className="prose prose-lg dark:prose-invert max-w-none mb-12">
        <div 
          dangerouslySetInnerHTML={{ __html: post.content }}
          className="
            prose-headings:font-bold
            prose-h1:text-3xl
            prose-h2:text-2xl
            prose-h3:text-xl
            prose-p:text-gray-700 dark:prose-p:text-gray-300
            prose-a:text-pink-600 dark:prose-a:text-pink-400
            prose-a:no-underline hover:prose-a:underline
            prose-blockquote:border-pink-500
            prose-blockquote:bg-gray-50 dark:prose-blockquote:bg-gray-800
            prose-ul:list-disc
            prose-ol:list-decimal
            prose-li:marker:text-pink-500
            prose-strong:text-gray-900 dark:prose-strong:text-white
            prose-code:bg-gray-100 dark:prose-code:bg-gray-800
            prose-code:px-1 prose-code:py-0.5 prose-code:rounded
            prose-pre:bg-gray-900 prose-pre:text-gray-100
          "
        />
      </section>

      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <section className="mb-8">
          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">
            Tags
          </h3>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm"
              >
                #{tag}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Ações do Post - Agora como Client Component */}
      <PostActions 
        postId={post.slug}
        title={post.title}
      />

      {/* Seção de Comentários */}
      <CommentsBox postId={post.slug} />
    </article>
  )
}