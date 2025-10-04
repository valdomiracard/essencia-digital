"use client"
import { LikeButton } from "./LikeButton"
import { CommentButton } from "./LikeButton" 
import { ShareButton } from "./LikeButton"

interface PostActionsProps {
  postId: string
  title: string
  onCommentClick?: () => void
}

export function PostActions({ postId, title, onCommentClick }: PostActionsProps) {
  return (
    <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
      <LikeButton postId={postId} />
      <CommentButton postId={postId} onCommentClick={onCommentClick} />
      <ShareButton postId={postId} title={title} />
    </div>
  )
}