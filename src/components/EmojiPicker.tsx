'use client'

import { EMOJI_OPTIONS } from '@/lib/prompts'

interface EmojiPickerProps {
  value: string
  onChange: (emoji: string) => void
}

export function EmojiPicker({ value, onChange }: EmojiPickerProps) {
  return (
    <div className="space-y-3">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-rose-100 to-orange-100 dark:from-rose-900/30 dark:to-orange-900/30 text-5xl mb-2">
          {value || '👤'}
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400">Pick your avatar</p>
      </div>
      <div className="flex flex-wrap justify-center gap-2 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl max-h-40 overflow-y-auto">
        {EMOJI_OPTIONS.map((emoji) => (
          <button
            key={emoji}
            onClick={() => onChange(emoji)}
            className={`w-10 h-10 text-2xl rounded-lg transition-all ${
              value === emoji
                ? 'bg-rose-100 dark:bg-rose-900/50 scale-110'
                : 'hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  )
}
