'use client'

import { Prompt } from '@/types/database'
import { Card } from './ui/Card'
import { Sparkles } from 'lucide-react'

interface PromptCardProps {
  prompt: Prompt
  streak?: number
}

export function PromptCard({ prompt, streak = 0 }: PromptCardProps) {
  return (
    <Card variant="elevated" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-rose-500/10 via-orange-500/5 to-yellow-500/10 dark:from-rose-500/20 dark:via-orange-500/10 dark:to-yellow-500/20" />
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-rose-500 dark:text-rose-400">
            <Sparkles className="w-5 h-5" />
            <span className="text-sm font-medium">Today&apos;s Prompt</span>
          </div>
          {streak > 0 && (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400">
              <span className="text-lg">🔥</span>
              <span className="text-sm font-bold">{streak} day{streak !== 1 ? 's' : ''}</span>
            </div>
          )}
        </div>
        <p className="text-xl md:text-2xl font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
          {prompt.text}
        </p>
      </div>
    </Card>
  )
}
