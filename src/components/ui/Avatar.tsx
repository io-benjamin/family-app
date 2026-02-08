'use client'

import { cn } from '@/lib/utils'

interface AvatarProps {
  emoji?: string
  name?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showOnline?: boolean
  isOnline?: boolean
  className?: string
}

export function Avatar({ emoji, name, size = 'md', showOnline, isOnline, className }: AvatarProps) {
  const initial = name ? name.charAt(0).toUpperCase() : '?'
  
  return (
    <div className={cn('relative inline-flex', className)}>
      <div
        className={cn(
          'flex items-center justify-center rounded-full bg-gradient-to-br from-rose-100 to-orange-100 dark:from-rose-900/30 dark:to-orange-900/30',
          {
            'w-8 h-8 text-lg': size === 'sm',
            'w-10 h-10 text-xl': size === 'md',
            'w-14 h-14 text-3xl': size === 'lg',
            'w-20 h-20 text-5xl': size === 'xl',
          }
        )}
      >
        {emoji || initial}
      </div>
      {showOnline && (
        <div
          className={cn(
            'absolute bottom-0 right-0 rounded-full border-2 border-white dark:border-slate-800',
            isOnline ? 'bg-green-500' : 'bg-slate-300 dark:bg-slate-600',
            {
              'w-2.5 h-2.5': size === 'sm',
              'w-3 h-3': size === 'md',
              'w-4 h-4': size === 'lg' || size === 'xl',
            }
          )}
        />
      )}
    </div>
  )
}
