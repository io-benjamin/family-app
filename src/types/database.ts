export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      families: {
        Row: {
          id: string
          name: string
          code: string
          streak: number
          last_activity_date: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          code: string
          streak?: number
          last_activity_date?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          code?: string
          streak?: number
          last_activity_date?: string | null
          created_at?: string
        }
      }
      members: {
        Row: {
          id: string
          family_id: string
          name: string
          avatar_emoji: string
          joined_at: string
        }
        Insert: {
          id?: string
          family_id: string
          name: string
          avatar_emoji?: string
          joined_at?: string
        }
        Update: {
          id?: string
          family_id?: string
          name?: string
          avatar_emoji?: string
          joined_at?: string
        }
      }
      prompts: {
        Row: {
          id: string
          text: string
          category: string
          used_date: string | null
        }
        Insert: {
          id?: string
          text: string
          category?: string
          used_date?: string | null
        }
        Update: {
          id?: string
          text?: string
          category?: string
          used_date?: string | null
        }
      }
      responses: {
        Row: {
          id: string
          family_id: string
          member_id: string
          prompt_id: string
          content: string | null
          photo_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          family_id: string
          member_id: string
          prompt_id: string
          content?: string | null
          photo_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          family_id?: string
          member_id?: string
          prompt_id?: string
          content?: string | null
          photo_url?: string | null
          created_at?: string
        }
      }
      reactions: {
        Row: {
          id: string
          response_id: string
          member_id: string
          emoji: string
          created_at: string
        }
        Insert: {
          id?: string
          response_id: string
          member_id: string
          emoji: string
          created_at?: string
        }
        Update: {
          id?: string
          response_id?: string
          member_id?: string
          emoji?: string
          created_at?: string
        }
      }
      comments: {
        Row: {
          id: string
          response_id: string
          member_id: string
          content: string
          created_at: string
        }
        Insert: {
          id?: string
          response_id: string
          member_id: string
          content: string
          created_at?: string
        }
        Update: {
          id?: string
          response_id?: string
          member_id?: string
          content?: string
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

export type Family = Database['public']['Tables']['families']['Row']
export type Member = Database['public']['Tables']['members']['Row']
export type Prompt = Database['public']['Tables']['prompts']['Row']
export type Response = Database['public']['Tables']['responses']['Row']
export type Reaction = Database['public']['Tables']['reactions']['Row']
export type Comment = Database['public']['Tables']['comments']['Row']

export type ResponseWithDetails = Response & {
  member: Member
  reactions: (Reaction & { member: Member })[]
  comments: (Comment & { member: Member })[]
}
