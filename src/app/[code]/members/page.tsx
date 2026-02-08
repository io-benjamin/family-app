'use client'

import { useParams } from 'next/navigation'
import { useFamily } from '@/lib/hooks/useFamily'
import { MembersList } from '@/components/MembersList'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Loader2, ArrowLeft, Copy, Check, Share2 } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function MembersPage() {
  const params = useParams()
  const code = params.code as string
  const [copied, setCopied] = useState(false)

  const {
    family,
    members,
    loading,
    error,
    respondedMemberIds,
    memberId
  } = useFamily(code)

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

  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-50 via-orange-50 to-yellow-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900">
      <div className="container mx-auto px-4 py-6 max-w-2xl">
        {/* Header */}
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Link href={`/${code}`}>
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                {family.name}
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {members.length} member{members.length !== 1 ? 's' : ''}
              </p>
            </div>
          </div>
        </header>

        {/* Members List */}
        <MembersList
          members={members}
          respondedMemberIds={respondedMemberIds}
          currentMemberId={memberId || undefined}
        />

        {/* Invite Section */}
        <Card className="mt-6">
          <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-200 mb-4">
            Invite Family Members
          </h3>
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            Share this link with anyone you want to join your family circle:
          </p>
          <div className="flex items-center gap-2">
            <div className="flex-1 p-3 bg-slate-100 dark:bg-slate-900 rounded-xl text-sm text-slate-600 dark:text-slate-400 truncate">
              {shareLink}
            </div>
            <Button
              variant="secondary"
              onClick={copyLink}
              className="flex items-center gap-2"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy'}
            </Button>
          </div>
          
          {/* Share buttons */}
          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href={`https://wa.me/?text=Join our family on Family Circle! ${encodeURIComponent(shareLink)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors"
            >
              <span>📱</span> WhatsApp
            </a>
            <a
              href={`sms:?body=Join our family on Family Circle! ${encodeURIComponent(shareLink)}`}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors"
            >
              <span>💬</span> Text Message
            </a>
            <a
              href={`mailto:?subject=Join ${family.name} on Family Circle&body=Join our family on Family Circle! ${encodeURIComponent(shareLink)}`}
              className="inline-flex items-center gap-2 px-4 py-2 bg-slate-500 text-white rounded-xl hover:bg-slate-600 transition-colors"
            >
              <span>📧</span> Email
            </a>
          </div>
        </Card>
      </div>
    </main>
  )
}
