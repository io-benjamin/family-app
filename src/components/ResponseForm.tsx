'use client'

import { useState, useRef } from 'react'
import { Button } from './ui/Button'
import { Card } from './ui/Card'
import { Camera, Send, X, Loader2 } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import Image from 'next/image'

interface ResponseFormProps {
  onSubmit: (content: string, photoUrl?: string) => Promise<void>
  hasResponded: boolean
}

export function ResponseForm({ onSubmit, hasResponded }: ResponseFormProps) {
  const [content, setContent] = useState('')
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setPhotoFile(file)
      const reader = new FileReader()
      reader.onload = () => setPhotoPreview(reader.result as string)
      reader.readAsDataURL(file)
    }
  }

  const removePhoto = () => {
    setPhotoFile(null)
    setPhotoPreview(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleSubmit = async () => {
    if (!content.trim() && !photoFile) return

    setIsSubmitting(true)
    try {
      let photoUrl: string | undefined

      if (photoFile) {
        const supabase = createClient()
        const fileName = `${Date.now()}-${photoFile.name}`
        const { data, error } = await supabase.storage
          .from('photos')
          .upload(fileName, photoFile)

        if (!error && data) {
          const { data: urlData } = supabase.storage
            .from('photos')
            .getPublicUrl(data.path)
          photoUrl = urlData.publicUrl
        }
      }

      await onSubmit(content, photoUrl)
      setContent('')
      removePhoto()
    } finally {
      setIsSubmitting(false)
    }
  }

  if (hasResponded) {
    return (
      <Card className="bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800">
        <div className="flex items-center justify-center gap-2 text-green-600 dark:text-green-400">
          <span className="text-2xl">✓</span>
          <span className="font-medium">You&apos;ve shared today! Check out what everyone else said 👇</span>
        </div>
      </Card>
    )
  }

  return (
    <Card variant="elevated">
      <div className="space-y-4">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Share your thoughts..."
          className="w-full min-h-[120px] p-4 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-rose-400 dark:focus:border-rose-500 resize-none text-lg"
        />

        {photoPreview && (
          <div className="relative inline-block">
            <Image
              src={photoPreview}
              alt="Preview"
              width={200}
              height={200}
              className="rounded-xl object-cover"
            />
            <button
              onClick={removePhoto}
              className="absolute -top-2 -right-2 p-1 rounded-full bg-red-500 text-white hover:bg-red-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="flex items-center gap-3">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoSelect}
            className="hidden"
          />
          <Button
            variant="outline"
            size="md"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2"
          >
            <Camera className="w-5 h-5" />
            <span className="hidden sm:inline">Add Photo</span>
          </Button>

          <Button
            size="lg"
            onClick={handleSubmit}
            disabled={(!content.trim() && !photoFile) || isSubmitting}
            className="flex-1 flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <Send className="w-5 h-5" />
                Share with Family
              </>
            )}
          </Button>
        </div>
      </div>
    </Card>
  )
}
