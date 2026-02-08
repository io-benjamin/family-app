'use client'

import { Member } from '@/types/database'
import { Avatar } from './ui/Avatar'
import { Card } from './ui/Card'
import { Check } from 'lucide-react'

interface MembersListProps {
  members: Member[]
  respondedMemberIds: Set<string>
  currentMemberId?: string
  compact?: boolean
}

export function MembersList({ members, respondedMemberIds, currentMemberId, compact = false }: MembersListProps) {
  if (compact) {
    return (
      <div className="flex items-center gap-3 overflow-x-auto pb-2">
        {members.map((member) => {
          const hasResponded = respondedMemberIds.has(member.id)
          const isCurrentMember = member.id === currentMemberId

          return (
            <div key={member.id} className="flex flex-col items-center gap-1 min-w-fit">
              <div className="relative">
                <Avatar
                  emoji={member.avatar_emoji}
                  name={member.name}
                  size="md"
                />
                {hasResponded && (
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                )}
              </div>
              <span className={`text-xs truncate max-w-[60px] ${isCurrentMember ? 'font-semibold text-rose-500' : 'text-slate-600 dark:text-slate-400'}`}>
                {isCurrentMember ? 'You' : member.name.split(' ')[0]}
              </span>
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <Card>
      <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-200 mb-4">
        Family Members
      </h3>
      <div className="space-y-3">
        {members.map((member) => {
          const hasResponded = respondedMemberIds.has(member.id)
          const isCurrentMember = member.id === currentMemberId

          return (
            <div
              key={member.id}
              className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900"
            >
              <div className="flex items-center gap-3">
                <Avatar
                  emoji={member.avatar_emoji}
                  name={member.name}
                  size="md"
                />
                <div>
                  <span className={`font-medium ${isCurrentMember ? 'text-rose-500' : 'text-slate-700 dark:text-slate-300'}`}>
                    {member.name} {isCurrentMember && '(You)'}
                  </span>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Joined {new Date(member.joined_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
              {hasResponded && (
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-sm">
                  <Check className="w-4 h-4" />
                  Responded
                </div>
              )}
            </div>
          )
        })}
      </div>
    </Card>
  )
}
