'use client'

import { useParams, useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useFamily } from '@/lib/hooks/useFamily'
import { PromptCard } from '@/components/PromptCard'
import { ResponseForm } from '@/components/ResponseForm'
import { ResponseCard } from '@/components/ResponseCard'
import { MembersList } from '@/components/MembersList'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Loader2, Users, Share2, Copy, Check } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function FamilyDashboard() {
  const params = useParams()
  const code = params.code as string
  const router = useRouter()
  const [copied, setCopied] = useState(false)

  const {
    family,
    members,
    todayPrompt,
    responses,
    loading,
    error,
    currentMember,
    hasRespondedToday,
    respondedMemberIds,
    submitResponse,
    addReaction,
    addComment,
    memberId
  } = useFamily(code)

  useEffect(() => {
    // If no member ID in localStorage, redirect to join
    if (!loading && !error && !memberId) {
      router.push(`/join/${code}`)
    }
  }, [loading, error, memberId, code, router])

  const shareLink = typeof window !== 'undefined'
    ? `${window.location.origin}/join/${code}`
    : ''

  const copyLink = async () => {
    await navigator.clipboard.writeText(shareLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-rose-50 via-orange-50 to-yellow-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-rose-500" />
      </main>
    )
  }

  if (error || !family) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-rose-50 via-orange-50 to-yellow-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 flex items-center justify-center p-4">
        <Card variant="elevated" className="max-w-md w-full text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Family Not Found
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            {error || 'This family doesn\'t exist.'}
          </p>
          <Link href="/">
            <Button variant="outline">Go Home</Button>
          </Link>
        </Card>
      </main>
    )
  }

  const notRespondedMembers = members.filter(m => !respondedMemberIds.has(m.id))

  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-50 via-orange-50 to-yellow-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900">
      <div className="container mx-auto px-4 py-6 max-w-2xl">
        {/* Header */}
        <header className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {family.name}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {members.length} member{members.length !== 1 ? 's' : ''}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={copyLink}
              className="flex items-center gap-1.5"
            >
              {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
              <span className="hidden sm:inline">Invite</span>
            </Button>
            <Link href={`/${code}/members`}>
              <Button variant="ghost" size="sm" className="flex items-center gap-1.5">
                <Users className="w-4 h-4" />
                <span className="hidden sm:inline">Members</span>
              </Button>
            </Link>
          </div>
        </header>

        {/* Members Status */}
        <div className="mb-6">
          <MembersList
            members={members}
            respondedMemberIds={respondedMemberIds}
            currentMemberId={memberId || undefined}
            compact
          />
        </div>

        {/* Today's Prompt */}
        {todayPrompt && (
          <div className="mb-6">
            <PromptCard prompt={todayPrompt} streak={family.streak} />
          </div>
        )}

        {/* Response Form */}
        <div className="mb-8">
          <ResponseForm
            onSubmit={submitResponse}
            hasResponded={hasRespondedToday}
          />
        </div>

        {/* Waiting for... */}
        {notRespondedMembers.length > 0 && (
          <div className="mb-6 text-center">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Waiting for: {notRespondedMembers.map(m => m.name.split(' ')[0]).join(', ')}
            </p>
          </div>
        )}

        {/* Response Feed */}
        {responses.length > 0 ? (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
              Family Responses
            </h2>
            {responses.map((response) => (
              <ResponseCard
                key={response.id}
                response={response}
                currentMemberId={memberId || undefined}
                onReact={addReaction}
                onComment={addComment}
              />
            ))}
          </div>
        ) : (
          <Card className="text-center py-12 bg-white/50 dark:bg-slate-800/50">
            <p className="text-slate-500 dark:text-slate-400">
              {hasRespondedToday
                ? 'Waiting for family members to respond...'
                : 'Be the first to respond today!'}
            </p>
          </Card>
        )}
      </div>
    </main>
  )
}
