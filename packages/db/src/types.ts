export type Database = {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string
          name: string
          owner_id: string
          public_key: string
          config: WidgetConfig
          created_at: Date
          updated_at: Date
        }
        Insert: {
          name: string
          owner_id: string
          config?: WidgetConfig
        }
        Update: {
          name?: string
          config?: WidgetConfig
        }
      }
      conversations: {
        Row: {
          id: string
          project_id: string
          visitor_id: string
          created_at: Date
          updated_at: Date
        }
        Insert: {
          project_id: string
          visitor_id: string
        }
        Update: {
          visitor_id?: string
        }
      }
      knowledge: {
        Row: {
          id: string
          project_id: string
          name: string
          type: 'text' | 'pdf' | 'md' | 'txt'
          url: string
          size: number
          created_at: Date
        }
        Insert: {
          project_id: string
          name: string
          type: 'text' | 'pdf' | 'md' | 'txt'
          url: string
          size: number
        }
      }
      accounts: {
        Row: {
          id: string
          clerk_user_id: string
          plan: 'free' | 'pro'
          created_at: Date
          updated_at: Date
        }
        Insert: {
          clerk_user_id: string
          plan?: 'free' | 'pro'
        }
        Update: {
          plan?: 'free' | 'pro'
        }
      }
    }
    Views: {}
    Functions: {}
    Enums: {}
  }
}

export type WidgetConfig = {
  primary_color: string
  position: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right'
  theme: 'light' | 'dark'
}