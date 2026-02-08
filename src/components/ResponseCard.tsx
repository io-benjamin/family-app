'use client'

import { useState } from 'react'
import { ResponseWithDetails } from '@/types/database'
import { Card } from './ui/Card'
import { Avatar } from './ui/Avatar'
import { Button } from './ui/Button'
import { formatRelativeTime } from '@/lib/utils'
import { REACTION_EMOJIS } from '@/lib/prompts'
import { MessageCircle, Send } from 'lucide-react'
import Image from 'next/image'

interface ResponseCardProps {
  response: ResponseWithDetails
  currentMemberId?: string
  onReact: (responseId: string, emoji: string) => Promise<void>
  onComment: (responseId: string, content: string) => Promise<void>
}

export function ResponseCard({ response, currentMemberId, onReact, onComment }: ResponseCardProps) {
  const [showReactions, setShowReactions] = useState(false)
  const [showComments, setShowComments] = useState(false)
  const [newComment, setNewComment] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleReact = async (emoji: string) => {
    await onReact(response.id, emoji)
    setShowReactions(false)
  }

  const handleComment = async () => {
    if (!newComment.trim()) return
    setIsSubmitting(true)
    await onComment(response.id, newComment)
    setNewComment('')
    setIsSubmitting(false)
  }

  // Group reactions by emoji
  const groupedReactions = response.reactions.reduce((acc, r) => {
    if (!acc[r.emoji]) acc[r.emoji] = []
    acc[r.emoji].push(r)
    return acc
  }, {} as Record<string, typeof response.reactions>)

  return (
    <Card className="bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex gap-4">
        <Avatar
          emoji={response.member?.avatar_emoji}
          name={response.member?.name}
          size="md"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              {response.member?.name}
            </span>
            <span className="text-sm text-slate-500 dark:text-slate-400">
              {formatRelativeTime(response.created_at)}
            </span>
          </div>

          {response.content && (
            <p className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap break-words">
              {response.content}
            </p>
          )}

          {response.photo_url && (
            <div className="mt-3">
              <Image
                src={response.photo_url}
                alt="Response photo"
                width={400}
                height={300}
                className="rounded-xl max-w-full h-auto"
              />
            </div>
          )}

          {/* Reactions */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {Object.entries(groupedReactions).map(([emoji, reactions]) => (
              <button
                key={emoji}
                onClick={() => handleReact(emoji)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-sm transition-colors ${
                  reactions.some(r => r.member_id === currentMemberId)
                    ? 'bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                }`}
              >
                <span>{emoji}</span>
                <span>{reactions.length}</span>
              </button>
            ))}

            <div className="relative">
              <button
                onClick={() => setShowReactions(!showReactions)}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400"
              >
                😊
              </button>
              {showReactions && (
                <div className="absolute bottom-full left-0 mb-2 p-2 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 flex flex-wrap gap-1 z-10 w-48">
                  {REACTION_EMOJIS.map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => handleReact(emoji)}
                      className="p-2 text-xl hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center gap-1.5 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400"
            >
              <MessageCircle className="w-4 h-4" />
              {response.comments.length > 0 && (
                <span className="text-sm">{response.comments.length}</span>
              )}
            </button>
          </div>

          {/* Comments */}
          {showComments && (
            <div className="mt-4 space-y-3">
              {response.comments.map((comment) => (
                <div key={comment.id} className="flex gap-2 pl-2 border-l-2 border-slate-200 dark:border-slate-700">
                  <Avatar
                    emoji={comment.member?.avatar_emoji}
                    name={comment.member?.name}
                    size="sm"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        {comment.member?.name}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {formatRelativeTime(comment.created_at)}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {comment.content}
                    </p>
                  </div>
                </div>
              ))}

              <div className="flex gap-2">
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Write a comment..."
                  className="flex-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:outline-none focus:border-rose-400"
                  onKeyDown={(e) => e.key === 'Enter' && handleComment()}
                />
                <Button
                  size="sm"
                  onClick={handleComment}
                  disabled={!newComment.trim() || isSubmitting}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}
