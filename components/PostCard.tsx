import Link from "next/link"
import Image from "next/image"
import { Calendar, Clock } from "lucide-react"

interface PostCardProps {
  slug: string
  title: string
  summary: string
  date: string
  category: "Carreira" | "Tecnologia" | "Bem-estar" | "Trabalho"
  image: string
  readTime?: string
}

export default function PostCard({ 
  slug, 
  title, 
  summary, 
  date, 
  category, 
  image,
  readTime = "5 min de leitura" 
}: PostCardProps) {
  const formattedDate = new Date(date).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })

  // Cores para cada categoria
  const categoryColors = {
    "Carreira": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    "Tecnologia": "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
    "Bem-estar": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200", 
    "Trabalho": "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
  }

  return (
    <article className="group rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 hover:border-pink-300 dark:hover:border-pink-600">
      <Link href={`/posts/${slug}`} className="block">
        {/* Imagem com overlay hover */}
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transform group-hover:scale-105 transition duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
          
          {/* Categoria badge */}
          <div className="absolute top-3 left-3">
            <span className={`px-3 py-1 text-xs font-semibold rounded-full ${categoryColors[category]}`}>
              {category}
            </span>
          </div>
        </div>

        {/* Conteúdo do card */}
        <div className="p-6">
          {/* Metadados */}
          <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mb-3">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <time dateTime={date}>{formattedDate}</time>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{readTime}</span>
            </div>
          </div>

          {/* Título */}
          <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors line-clamp-2 leading-tight">
            {title}
          </h3>

          {/* Resumo */}
          <p className="text-gray-600 dark:text-gray-300 line-clamp-3 mb-4 leading-relaxed">
            {summary}
          </p>

          {/* Ler mais */}
          <div className="flex items-center text-pink-600 dark:text-pink-400 font-semibold text-sm group-hover:gap-2 transition-all">
            <span>Ler mais</span>
            <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
          </div>
        </div>
      </Link>
    </article>
  )
}