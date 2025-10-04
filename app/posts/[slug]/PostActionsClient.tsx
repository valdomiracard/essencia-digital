"use client"

import { PostActions } from "@/components/LikeButton"

interface PostActionsClientProps {
  postId: string
  title: string
}

export default function PostActionsClient({ postId, title }: PostActionsClientProps) {
  const handleScrollToComments = () => {
    const commentsSection = document.getElementById('comments-section')
    commentsSection?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <PostActions 
      postId={postId}
      title={title}
      onCommentClick={handleScrollToComments}
    />
  )
}