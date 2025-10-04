"use client"
import { useState } from "react"
import { Send, User } from "lucide-react"

interface Comment {
  id: string
  text: string
  timestamp: Date
  author: string
}

export function CommentsBox({ postId }: { postId: string }) {
  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Carregar comentários do localStorage
  const loadComments = () => {
    if (typeof window === 'undefined') return []
    const stored = localStorage.getItem(`comments-${postId}`)
    return stored ? JSON.parse(stored) : []
  }

  // Salvar comentários no localStorage
  const saveComments = (updatedComments: Comment[]) => {
    if (typeof window === 'undefined') return
    localStorage.setItem(`comments-${postId}`, JSON.stringify(updatedComments))
  }

  const handleAddComment = async () => {
    if (!newComment.trim() || isSubmitting) return

    setIsSubmitting(true)
    
    const comment: Comment = {
      id: Date.now().toString(),
      text: newComment.trim(),
      timestamp: new Date(),
      author: "Usuário" // Em um app real, pegaria do contexto de autenticação
    }

    const updatedComments = [comment, ...comments]
    setComments(updatedComments)
    saveComments(updatedComments)
    setNewComment("")
    setIsSubmitting(false)
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleAddComment()
    }
  }

  // Carregar comentários ao montar o componente
  useState(() => {
    setComments(loadComments())
  })

  return (
    <section
      id="comments-section"
      className="mt-8 p-6 border rounded-xl bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 shadow-sm"
      aria-labelledby="comments-heading"
    >
      <h3 
        id="comments-heading"
        className="font-semibold text-xl mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2"
      >
        <User className="w-5 h-5" />
        Comentários ({comments.length})
      </h3>

      {/* Formulário de comentário */}
      <div className="flex gap-3 mb-6">
        <div className="flex-1">
          <label htmlFor="comment-input" className="sr-only">
            Escreva um comentário...
          </label>
          <input
            id="comment-input"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Escreva um comentário..."
            disabled={isSubmitting}
            className="w-full p-3 border rounded-lg dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition disabled:opacity-50"
            aria-label="Campo para escrever comentário"
          />
        </div>
        <button
          onClick={handleAddComment}
          disabled={!newComment.trim() || isSubmitting}
          className="px-4 py-2 bg-pink-600 hover:bg-pink-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-lg font-medium transition flex items-center gap-2"
          aria-label="Enviar comentário"
        >
          <Send className="w-4 h-4" />
          Enviar
        </button>
      </div>

      {/* Lista de comentários */}
      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-400 py-8">
            Nenhum comentário ainda. Seja o primeiro a comentar!
          </p>
        ) : (
          comments.map((comment) => (
            <article
              key={comment.id}
              className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700"
            >
              {/* Avatar */}
              <div 
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-purple-600 text-white font-bold flex-shrink-0"
                aria-label={`Avatar do ${comment.author}`}
              >
                {comment.author.charAt(0).toUpperCase()}
              </div>
              
              {/* Conteúdo do comentário */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-gray-800 dark:text-gray-200">
                    {comment.author}
                  </span>
                  <time 
                    className="text-xs text-gray-500 dark:text-gray-400"
                    dateTime={comment.timestamp.toISOString()}
                  >
                    {comment.timestamp.toLocaleDateString('pt-BR', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric'
                    })} às {comment.timestamp.toLocaleTimeString('pt-BR', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </time>
                </div>
                <p className="text-gray-700 dark:text-gray-300 break-words">
                  {comment.text}
                </p>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  )
}