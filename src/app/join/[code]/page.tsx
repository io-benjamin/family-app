'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'
import { EmojiPicker } from '@/components/EmojiPicker'
import { createClient } from '@/lib/supabase/client'
import { Family, Member } from '@/types/database'
import { ArrowLeft, Loader2, Users } from 'lucide-react'
import Link from 'next/link'

export default function JoinFamilyPage() {
  const params = useParams()
  const code = params.code as string
  const router = useRouter()

  const [family, setFamily] = useState<Family | null>(null)
  const [yourName, setYourName] = useState('')
  const [emoji, setEmoji] = useState('😊')
  const [isLoading, setIsLoading] = useState(true)
  const [isJoining, setIsJoining] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchFamily = async () => {
      const supabase = createClient()
      const { data, error } = await supabase
        .from('families')
        .select('*')
        .eq('code', code)
        .single()

      if (error || !data) {
        setError('Family not found')
      } else {
        setFamily(data as Family)

        // Check if already a member
        const memberId = localStorage.getItem('family_member_id')
        if (memberId) {
          const { data: member } = await supabase
            .from('members')
            .select('*')
            .eq('id', memberId)
            .eq('family_id', (data as Family).id)
            .single()

          if (member) {
            router.push(`/${code}`)
            return
          }
        }
      }
      setIsLoading(false)
    }

    fetchFamily()
  }, [code, router])

  const handleJoin = async () => {
    if (!yourName.trim() || !family) {
      setError('Please enter your name')
      return
    }

    setIsJoining(true)
    setError('')

    try {
      const supabase = createClient()

      const { data: memberData, error: memberError } = await supabase
        .from('members')
        .insert({
          family_id: family.id,
          name: yourName.trim(),
          avatar_emoji: emoji
        })
        .select()
        .single()

      if (memberError) throw memberError
      const member = memberData as Member

      localStorage.setItem('family_member_id', member.id)
      router.push(`/${code}`)
    } catch (err) {
      console.error(err)
      setError('Something went wrong. Please try again.')
    } finally {
      setIsJoining(false)
    }
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-rose-50 via-orange-50 to-yellow-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-rose-500" />
      </main>
    )
  }

  if (!family) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-rose-50 via-orange-50 to-yellow-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 flex items-center justify-center p-4">
        <Card variant="elevated" className="max-w-md w-full text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Family Not Found
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            This family link doesn&apos;t exist or has expired.
          </p>
          <Link href="/">
            <Button variant="outline">Go Home</Button>
          </Link>
        </Card>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-50 via-orange-50 to-yellow-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <Link href="/" className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>

        <Card variant="elevated">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-500 mb-4">
              <Users className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              Join {family.name}
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              You&apos;ve been invited to connect with family!
            </p>
          </div>

          <div className="space-y-6">
            <Input
              label="Your Name"
              placeholder="What should we call you?"
              value={yourName}
              onChange={(e) => setYourName(e.target.value)}
            />

            <EmojiPicker value={emoji} onChange={setEmoji} />

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <Button
              size="lg"
              className="w-full"
              onClick={handleJoin}
              disabled={isJoining}
            >
              {isJoining ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                'Join Family'
              )}
            </Button>
          </div>
        </Card>
      </div>
    </main>
  )
}
