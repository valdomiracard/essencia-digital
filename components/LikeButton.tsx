"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Heart, MessageCircle, Share2 } from "lucide-react"

// ---------- LIKE BUTTON ----------
export function LikeButton({ postId }: { postId: string }) {
  const [likes, setLikes] = useState(0)
  const [liked, setLiked] = useState(false)

  useEffect(() => {
    const storedLikes = localStorage.getItem(`likes-${postId}`)
    const hasLiked = localStorage.getItem(`hasLiked-${postId}`)
    
    if (storedLikes) {
      setLikes(Number(storedLikes))
    }
    if (hasLiked === 'true') {
      setLiked(true)
    }
  }, [postId])

  const handleLike = () => {
    const newLikes = liked ? likes - 1 : likes + 1
    setLikes(newLikes)
    setLiked(!liked)
    
    localStorage.setItem(`likes-${postId}`, String(newLikes))
    localStorage.setItem(`hasLiked-${postId}`, String(!liked))
  }

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={handleLike}
      aria-label={liked ? "Remover curtida" : "Curtir este post"}
      className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
        liked 
          ? "bg-pink-600 text-white shadow-lg shadow-pink-500/25" 
          : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-pink-500 hover:text-white"
      }`}
    >
      <motion.div
        animate={{ scale: liked ? [1, 1.2, 1] : 1 }}
        transition={{ duration: 0.3 }}
      >
        <Heart className={`w-5 h-5 ${liked ? "fill-current" : ""}`} />
      </motion.div>
      <span className="font-semibold">{likes}</span>
    </motion.button>
  )
}

// ---------- COMMENT BUTTON ----------
export function CommentButton({ postId, onCommentClick }: { 
  postId: string
  onCommentClick?: () => void 
}) {
  const [commentsCount, setCommentsCount] = useState(0)

  useEffect(() => {
    const storedComments = localStorage.getItem(`comments-${postId}`)
    if (storedComments) {
      const comments = JSON.parse(storedComments)
      setCommentsCount(comments.length)
    }
  }, [postId])

  const handleComment = () => {
    if (onCommentClick) {
      onCommentClick()
    } else {
      // Scroll para a seção de comentários
      const commentsSection = document.getElementById('comments-section')
      commentsSection?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={handleComment}
      aria-label="Comentar este post"
      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-blue-500 hover:text-white transition-all"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="font-semibold">{commentsCount}</span>
    </motion.button>
  )
}

// ---------- SHARE BUTTON ----------
export function ShareButton({ postId, title }: { 
  postId: string
  title: string 
}) {
  const handleShare = async () => {
    const url = `${window.location.origin}/posts/${postId}`
    const shareText = `Confira: ${title}`

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'MeuBlog',
          text: shareText,
          url: url,
        })
      } catch (error) {
        console.log('Compartilhamento cancelado')
      }
    } else {
      // Fallback para copiar link
      try {
        await navigator.clipboard.writeText(url)
        alert("Link copiado para a área de transferência! 📋")
      } catch (error) {
        // Fallback mais antigo
        const textArea = document.createElement('textarea')
        textArea.value = url
        document.body.appendChild(textArea)
        textArea.select()
        document.execCommand('copy')
        document.body.removeChild(textArea)
        alert("Link copiado para a área de transferência! 📋")
      }
    }
  }

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={handleShare}
      aria-label="Compartilhar este post"
      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-green-500 hover:text-white transition-all"
    >
      <Share2 className="w-5 h-5" />
      <span className="font-semibold">Compartilhar</span>
    </motion.button>
  )
}

// ---------- ACTION BAR COMPLETA ----------
export function PostActions({ 
  postId, 
  title,
  onCommentClick 
}: { 
  postId: string
  title: string
  onCommentClick?: () => void 
}) {
  return (
    <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
      <LikeButton postId={postId} />
      <CommentButton postId={postId} onCommentClick={onCommentClick} />
      <ShareButton postId={postId} title={title} />
    </div>
  )
}