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
      profiles: {
        Row: {
          id: string
          username: string
          display_name: string | null
          bio: string | null
          avatar_url: string | null
          theme: string | null
          custom_url: string | null
          created_at: string
        }
        Insert: {
          id: string
          username: string
          display_name?: string | null
          bio?: string | null
          avatar_url?: string | null
          theme?: string | null
          custom_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          username?: string
          display_name?: string | null
          bio?: string | null
          avatar_url?: string | null
          theme?: string | null
          custom_url?: string | null
          created_at?: string
        }
      }
      links: {
        Row: {
          id: string
          user_id: string
          title: string
          url: string
          icon: string | null
          position: number
          clicks: number
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          url: string
          icon?: string | null
          position?: number
          clicks?: number
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          url?: string
          icon?: string | null
          position?: number
          clicks?: number
          created_at?: string
        }
      }
      link_analytics: {
        Row: {
          id: string
          link_id: string
          clicked_at: string
          ip_address: string | null
          user_agent: string | null
          referrer: string | null
          location: Json | null
        }
        Insert: {
          id?: string
          link_id: string
          clicked_at?: string
          ip_address?: string | null
          user_agent?: string | null
          referrer?: string | null
          location?: Json | null
        }
        Update: {
          id?: string
          link_id?: string
          clicked_at?: string
          ip_address?: string | null
          user_agent?: string | null
          referrer?: string | null
          location?: Json | null
        }
      }
    }
  }
}
