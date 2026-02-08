'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'
import { EmojiPicker } from '@/components/EmojiPicker'
import { createClient } from '@/lib/supabase/client'
import { generateFamilyCode } from '@/lib/prompts'
import { Family, Member } from '@/types/database'
import { ArrowLeft, Loader2, Copy, Check, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function CreateFamilyPage() {
  const [step, setStep] = useState<'create' | 'success'>('create')
  const [familyName, setFamilyName] = useState('')
  const [yourName, setYourName] = useState('')
  const [emoji, setEmoji] = useState('😊')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [familyCode, setFamilyCode] = useState('')
  const [copied, setCopied] = useState(false)
  const router = useRouter()

  const handleCreate = async () => {
    if (!familyName.trim() || !yourName.trim()) {
      setError('Please fill in all fields')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const supabase = createClient()
      const code = generateFamilyCode()

      // Create family
      const { data: familyData, error: familyError } = await supabase
        .from('families')
        .insert({
          name: familyName.trim(),
          code,
          streak: 0
        })
        .select()
        .single()

      if (familyError) throw familyError
      const family = familyData as Family

      // Create member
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

      // Save member ID to localStorage
      localStorage.setItem('family_member_id', member.id)
      
      setFamilyCode(code)
      setStep('success')
    } catch (err) {
      console.error(err)
      setError('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const shareLink = typeof window !== 'undefined' 
    ? `${window.location.origin}/join/${familyCode}`
    : ''

  const copyLink = async () => {
    await navigator.clipboard.writeText(shareLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (step === 'success') {
    return (
      <main className="min-h-screen bg-gradient-to-br from-rose-50 via-orange-50 to-yellow-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 flex items-center justify-center p-4">
        <Card variant="elevated" className="max-w-md w-full">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 text-4xl mb-4">
              🎉
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              {familyName} is ready!
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Share this link with your family to invite them
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 p-4 bg-slate-100 dark:bg-slate-900 rounded-xl">
              <input
                type="text"
                value={shareLink}
                readOnly
                className="flex-1 bg-transparent text-sm text-slate-700 dark:text-slate-300 outline-none truncate"
              />
              <Button
                variant="secondary"
                size="sm"
                onClick={copyLink}
                className="flex-shrink-0"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>

            <Button
              size="lg"
              className="w-full"
              onClick={() => router.push(`/${familyCode}`)}
            >
              Go to Family Dashboard
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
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
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              Create Your Family Circle
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Start connecting with the people who matter most
            </p>
          </div>

          <div className="space-y-6">
            <Input
              label="Family Name"
              placeholder="The Smith Family"
              value={familyName}
              onChange={(e) => setFamilyName(e.target.value)}
            />

            <Input
              label="Your Name"
              placeholder="How your family knows you"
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
              onClick={handleCreate}
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                'Create Family Circle'
              )}
            </Button>
          </div>
        </Card>
      </div>
    </main>
  )
}
