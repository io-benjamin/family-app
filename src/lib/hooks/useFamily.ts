'use client'

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Family, Member, Prompt, ResponseWithDetails, Reaction, Comment } from '@/types/database'

const MEMBER_STORAGE_KEY = 'family_member_id'

export function useMemberId() {
  const [memberId, setMemberId] = useState<string | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem(MEMBER_STORAGE_KEY)
    if (stored) {
      setMemberId(stored)
    }
  }, [])

  const saveMemberId = (id: string) => {
    localStorage.setItem(MEMBER_STORAGE_KEY, id)
    setMemberId(id)
  }

  const clearMemberId = () => {
    localStorage.removeItem(MEMBER_STORAGE_KEY)
    setMemberId(null)
  }

  return { memberId, saveMemberId, clearMemberId }
}

export function useFamily(code: string) {
  const [family, setFamily] = useState<Family | null>(null)
  const [members, setMembers] = useState<Member[]>([])
  const [todayPrompt, setTodayPrompt] = useState<Prompt | null>(null)
  const [responses, setResponses] = useState<ResponseWithDetails[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { memberId, saveMemberId } = useMemberId()

  const supabase = createClient()

  const fetchFamily = useCallback(async () => {
    const { data: familyData, error: familyError } = await supabase
      .from('families')
      .select('*')
      .eq('code', code)
      .single()

    if (familyError) {
      setError('Family not found')
      setLoading(false)
      return null
    }

    setFamily(familyData as Family)
    return familyData as Family
  }, [code, supabase])

  const fetchMembers = useCallback(async (familyId: string) => {
    const { data } = await supabase
      .from('members')
      .select('*')
      .eq('family_id', familyId)
      .order('joined_at', { ascending: true })

    if (data) setMembers(data as Member[])
  }, [supabase])

  const fetchTodayPrompt = useCallback(async () => {
    const today = new Date().toISOString().split('T')[0]
    
    // First try to get a prompt used today
    const { data: todayData } = await supabase
      .from('prompts')
      .select('*')
      .eq('used_date', today)
      .single()

    let prompt = todayData as Prompt | null

    if (!prompt) {
      // Get a random unused prompt
      const { data: unusedPrompts } = await supabase
        .from('prompts')
        .select('*')
        .is('used_date', null)
        .limit(1)

      if (unusedPrompts && unusedPrompts.length > 0) {
        prompt = unusedPrompts[0] as Prompt
        // Mark it as used today
        await supabase
          .from('prompts')
          .update({ used_date: today })
          .eq('id', prompt.id)
      } else {
        // All prompts used, reset and get one
        await supabase
          .from('prompts')
          .update({ used_date: null })
          .not('id', 'eq', '00000000-0000-0000-0000-000000000000')
        
        const { data: resetPrompts } = await supabase
          .from('prompts')
          .select('*')
          .limit(1)
        
        if (resetPrompts && resetPrompts.length > 0) {
          prompt = resetPrompts[0] as Prompt
          await supabase
            .from('prompts')
            .update({ used_date: today })
            .eq('id', prompt.id)
        }
      }
    }

    setTodayPrompt(prompt)
  }, [supabase])

  const fetchResponses = useCallback(async (familyId: string, promptId: string) => {
    const { data: responsesData } = await supabase
      .from('responses')
      .select(`
        *,
        member:members(*)
      `)
      .eq('family_id', familyId)
      .eq('prompt_id', promptId)
      .order('created_at', { ascending: false })

    if (responsesData) {
      // Fetch reactions and comments separately
      const enrichedResponses = await Promise.all(
        (responsesData as unknown[]).map(async (response: unknown) => {
          const r = response as { id: string; member: Member }
          
          const { data: reactions } = await supabase
            .from('reactions')
            .select('*, member:members(*)')
            .eq('response_id', r.id)
          
          const { data: comments } = await supabase
            .from('comments')
            .select('*, member:members(*)')
            .eq('response_id', r.id)
            .order('created_at', { ascending: true })
          
          return {
            ...r,
            reactions: (reactions || []) as (Reaction & { member: Member })[],
            comments: (comments || []) as (Comment & { member: Member })[]
          }
        })
      )
      
      setResponses(enrichedResponses as ResponseWithDetails[])
    }
  }, [supabase])

  const refreshData = useCallback(async () => {
    const familyData = await fetchFamily()
    if (familyData) {
      await fetchMembers(familyData.id)
      await fetchTodayPrompt()
    }
    setLoading(false)
  }, [fetchFamily, fetchMembers, fetchTodayPrompt])

  useEffect(() => {
    refreshData()
  }, [refreshData])

  useEffect(() => {
    if (family && todayPrompt) {
      fetchResponses(family.id, todayPrompt.id)
    }
  }, [family, todayPrompt, fetchResponses])

  // Real-time subscriptions
  useEffect(() => {
    if (!family) return

    const channel = supabase
      .channel('family-updates')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'responses', filter: `family_id=eq.${family.id}` },
        () => {
          if (todayPrompt) fetchResponses(family.id, todayPrompt.id)
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'reactions' },
        () => {
          if (todayPrompt) fetchResponses(family.id, todayPrompt.id)
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'comments' },
        () => {
          if (todayPrompt) fetchResponses(family.id, todayPrompt.id)
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'members', filter: `family_id=eq.${family.id}` },
        () => fetchMembers(family.id)
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [family, todayPrompt, fetchResponses, fetchMembers, supabase])

  const submitResponse = async (content: string, photoUrl?: string) => {
    if (!family || !todayPrompt || !memberId) return

    const { error } = await supabase.from('responses').insert({
      family_id: family.id,
      member_id: memberId,
      prompt_id: todayPrompt.id,
      content,
      photo_url: photoUrl || null
    })

    if (!error) {
      // Update streak
      const today = new Date().toISOString().split('T')[0]
      const lastActivity = family.last_activity_date
      let newStreak = family.streak

      if (lastActivity) {
        const lastDate = new Date(lastActivity)
        const todayDate = new Date(today)
        const diffDays = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24))
        
        if (diffDays === 1) {
          newStreak = family.streak + 1
        } else if (diffDays > 1) {
          newStreak = 1
        }
      } else {
        newStreak = 1
      }

      await supabase
        .from('families')
        .update({ streak: newStreak, last_activity_date: today })
        .eq('id', family.id)

      fetchResponses(family.id, todayPrompt.id)
      fetchFamily()
    }
  }

  const addReaction = async (responseId: string, emoji: string) => {
    if (!memberId) return

    // Check if already reacted with this emoji
    const { data: existing } = await supabase
      .from('reactions')
      .select('*')
      .eq('response_id', responseId)
      .eq('member_id', memberId)
      .eq('emoji', emoji)
      .single()

    if (existing) {
      // Remove reaction
      await supabase.from('reactions').delete().eq('id', (existing as Reaction).id)
    } else {
      // Add reaction
      await supabase.from('reactions').insert({
        response_id: responseId,
        member_id: memberId,
        emoji
      })
    }
  }

  const addComment = async (responseId: string, content: string) => {
    if (!memberId || !content.trim()) return

    await supabase.from('comments').insert({
      response_id: responseId,
      member_id: memberId,
      content: content.trim()
    })
  }

  const currentMember = members.find(m => m.id === memberId)
  const hasRespondedToday = responses.some(r => r.member_id === memberId)
  const respondedMemberIds = new Set(responses.map(r => r.member_id))

  return {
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
    saveMemberId,
    memberId
  }
}
