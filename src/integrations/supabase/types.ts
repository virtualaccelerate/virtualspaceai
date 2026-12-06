export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      activity_events: {
        Row: {
          created_at: string
          feature: string
          id: string
          kind: string
          meta: Json | null
          path: string | null
          teamspace_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          feature: string
          id?: string
          kind: string
          meta?: Json | null
          path?: string | null
          teamspace_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          feature?: string
          id?: string
          kind?: string
          meta?: Json | null
          path?: string | null
          teamspace_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "activity_events_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_automations: {
        Row: {
          active: boolean
          created_at: string
          created_by: string
          id: string
          kind: string
          last_error: string | null
          last_run_at: string | null
          message: string
          next_run_at: string | null
          run_time: string | null
          runs: number
          schedule: string
          target_name: string | null
          target_user_id: string | null
          task_id: string | null
          teamspace_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          created_by: string
          id?: string
          kind?: string
          last_error?: string | null
          last_run_at?: string | null
          message: string
          next_run_at?: string | null
          run_time?: string | null
          runs?: number
          schedule?: string
          target_name?: string | null
          target_user_id?: string | null
          task_id?: string | null
          teamspace_id: string
        }
        Update: {
          active?: boolean
          created_at?: string
          created_by?: string
          id?: string
          kind?: string
          last_error?: string | null
          last_run_at?: string | null
          message?: string
          next_run_at?: string | null
          run_time?: string | null
          runs?: number
          schedule?: string
          target_name?: string | null
          target_user_id?: string | null
          task_id?: string | null
          teamspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_automations_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_automations_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_notification_log: {
        Row: {
          created_at: string
          dedupe_key: string
          id: string
          importance: string
          kind: string
          teamspace_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dedupe_key: string
          id?: string
          importance?: string
          kind: string
          teamspace_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          dedupe_key?: string
          id?: string
          importance?: string
          kind?: string
          teamspace_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          created_at: string
          key: string
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          key: string
          value: string
        }
        Update: {
          created_at?: string
          key?: string
          value?: string
        }
        Relationships: []
      }
      app_user_connections: {
        Row: {
          account_email: string | null
          connection_key_ciphertext: string
          connector_id: string
          created_at: string
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_email?: string | null
          connection_key_ciphertext: string
          connector_id: string
          created_at?: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          account_email?: string | null
          connection_key_ciphertext?: string
          connector_id?: string
          created_at?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      chat_conversations: {
        Row: {
          agent_id: string | null
          created_at: string
          id: string
          teamspace_id: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_id?: string | null
          created_at?: string
          id?: string
          teamspace_id?: string | null
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          agent_id?: string | null
          created_at?: string
          id?: string
          teamspace_id?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_conversations_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_messages: {
        Row: {
          content: string
          conversation_id: string | null
          created_at: string
          id: string
          role: string
          tasks: Json | null
          teamspace_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id?: string | null
          created_at?: string
          id?: string
          role: string
          tasks?: Json | null
          teamspace_id?: string | null
          user_id: string
        }
        Update: {
          content?: string
          conversation_id?: string | null
          created_at?: string
          id?: string
          role?: string
          tasks?: Json | null
          teamspace_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "chat_conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_messages_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      client_db_settings: {
        Row: {
          created_at: string
          doc_url: string | null
          last_error: string | null
          last_sync_at: string | null
          owner_user_id: string
          sheet_id: string | null
          sheet_url: string | null
          teamspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          doc_url?: string | null
          last_error?: string | null
          last_sync_at?: string | null
          owner_user_id: string
          sheet_id?: string | null
          sheet_url?: string | null
          teamspace_id: string
        }
        Update: {
          created_at?: string
          doc_url?: string | null
          last_error?: string | null
          last_sync_at?: string | null
          owner_user_id?: string
          sheet_id?: string | null
          sheet_url?: string | null
          teamspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_db_settings_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: true
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      client_sync_queue: {
        Row: {
          queued_at: string
          task_id: string
        }
        ComputedFields: never
        Insert: {
          queued_at?: string
          task_id: string
        }
        Update: {
          queued_at?: string
          task_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_sync_queue_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: true
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          company: string | null
          created_at: string
          email: string | null
          id: string
          name: string
          notes: string | null
          phone: string | null
          phone_norm: string | null
          source_task_ids: string[]
          status: string | null
          teamspace_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
          phone_norm?: string | null
          source_task_ids?: string[]
          status?: string | null
          teamspace_id: string
          updated_at?: string
        }
        Update: {
          company?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
          phone_norm?: string | null
          source_task_ids?: string[]
          status?: string | null
          teamspace_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "clients_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      commercial_proposals: {
        Row: {
          brand_color: string
          client: string
          created_at: string
          created_by: string
          id: string
          language: string
          logo_path: string | null
          pricing: NonNullable<Json>
          slides: NonNullable<Json>
          teamspace_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          brand_color?: string
          client?: string
          created_at?: string
          created_by: string
          id?: string
          language?: string
          logo_path?: string | null
          pricing?: NonNullable<Json>
          slides?: NonNullable<Json>
          teamspace_id: string
          title?: string
          updated_at?: string
        }
        Update: {
          brand_color?: string
          client?: string
          created_at?: string
          created_by?: string
          id?: string
          language?: string
          logo_path?: string | null
          pricing?: NonNullable<Json>
          slides?: NonNullable<Json>
          teamspace_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "commercial_proposals_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      course_purchases: {
        Row: {
          amount: number
          course_id: string
          created_at: string
          currency: string
          email: string | null
          id: string
          paid_at: string | null
          provider: string
          provider_ref: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          course_id: string
          created_at?: string
          currency?: string
          email?: string | null
          id?: string
          paid_at?: string | null
          provider?: string
          provider_ref?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          course_id?: string
          created_at?: string
          currency?: string
          email?: string | null
          id?: string
          paid_at?: string | null
          provider?: string
          provider_ref?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_purchases_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          cover_url: string | null
          created_at: string
          currency: string
          description: string
          description_ru: string | null
          duration: string
          finik_payment_url: string | null
          id: string
          lessons_count: number
          level: string
          position: number
          price: number
          published: boolean
          title: string
          title_ru: string | null
          updated_at: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          cover_url?: string | null
          created_at?: string
          currency?: string
          description?: string
          description_ru?: string | null
          duration?: string
          finik_payment_url?: string | null
          id?: string
          lessons_count?: number
          level?: string
          position?: number
          price?: number
          published?: boolean
          title: string
          title_ru?: string | null
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          cover_url?: string | null
          created_at?: string
          currency?: string
          description?: string
          description_ru?: string | null
          duration?: string
          finik_payment_url?: string | null
          id?: string
          lessons_count?: number
          level?: string
          position?: number
          price?: number
          published?: boolean
          title?: string
          title_ru?: string | null
          updated_at?: string
          video_url?: string | null
        }
        Relationships: []
      }
      demo_requests: {
        Row: {
          company: string | null
          contact: string
          created_at: string
          id: string
          language: string | null
          name: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          contact: string
          created_at?: string
          id?: string
          language?: string | null
          name: string
          user_agent?: string | null
        }
        Update: {
          company?: string | null
          contact?: string
          created_at?: string
          id?: string
          language?: string | null
          name?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      departments: {
        Row: {
          created_at: string
          created_by: string
          id: string
          name: string
          teamspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          name: string
          teamspace_id: string
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          name?: string
          teamspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "departments_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      documents: {
        Row: {
          created_at: string
          extract_error: string | null
          extract_status: string
          extracted_text: string | null
          id: string
          link_kind: string | null
          mime_type: string | null
          name: string
          pinned: boolean
          position: number | null
          project: string | null
          size_bytes: number | null
          storage_path: string
          tags: string[]
          teamspace_id: string
          updated_at: string
          url: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          extract_error?: string | null
          extract_status?: string
          extracted_text?: string | null
          id?: string
          link_kind?: string | null
          mime_type?: string | null
          name: string
          pinned?: boolean
          position?: number | null
          project?: string | null
          size_bytes?: number | null
          storage_path: string
          tags?: string[]
          teamspace_id: string
          updated_at?: string
          url?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          extract_error?: string | null
          extract_status?: string
          extracted_text?: string | null
          id?: string
          link_kind?: string | null
          mime_type?: string | null
          name?: string
          pinned?: boolean
          position?: number | null
          project?: string | null
          size_bytes?: number | null
          storage_path?: string
          tags?: string[]
          teamspace_id?: string
          updated_at?: string
          url?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "documents_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      financial_chat_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          role: string
          teamspace_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          role: string
          teamspace_id: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          role?: string
          teamspace_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "financial_chat_messages_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      financial_sources: {
        Row: {
          analysis: Json | null
          created_at: string
          id: string
          kind: string
          name: string
          raw_csv: string | null
          source_url: string | null
          teamspace_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          analysis?: Json | null
          created_at?: string
          id?: string
          kind: string
          name: string
          raw_csv?: string | null
          source_url?: string | null
          teamspace_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          analysis?: Json | null
          created_at?: string
          id?: string
          kind?: string
          name?: string
          raw_csv?: string | null
          source_url?: string | null
          teamspace_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "financial_sources_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      google_calendar_links: {
        Row: {
          calendar_id: string
          created_at: string
          etag: string | null
          event_id: string
          event_updated_at: string | null
          id: string
          last_error: string | null
          last_sync_at: string
          task_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          calendar_id?: string
          created_at?: string
          etag?: string | null
          event_id: string
          event_updated_at?: string | null
          id?: string
          last_error?: string | null
          last_sync_at?: string
          task_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          calendar_id?: string
          created_at?: string
          etag?: string | null
          event_id?: string
          event_updated_at?: string | null
          id?: string
          last_error?: string | null
          last_sync_at?: string
          task_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "google_calendar_links_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      google_calendar_settings: {
        Row: {
          calendar_id: string
          calendar_name: string | null
          created_at: string
          last_error: string | null
          last_sync_at: string | null
          reconnect_required: boolean
          sync_token: string | null
          tasks_paused_until: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          calendar_id?: string
          calendar_name?: string | null
          created_at?: string
          last_error?: string | null
          last_sync_at?: string | null
          reconnect_required?: boolean
          sync_token?: string | null
          tasks_paused_until?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          calendar_id?: string
          calendar_name?: string | null
          created_at?: string
          last_error?: string | null
          last_sync_at?: string | null
          reconnect_required?: boolean
          sync_token?: string | null
          tasks_paused_until?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      google_tasks_links: {
        Row: {
          created_at: string
          google_task_id: string
          id: string
          last_error: string | null
          last_sync_at: string
          task_id: string | null
          tasklist_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          google_task_id: string
          id?: string
          last_error?: string | null
          last_sync_at?: string
          task_id?: string | null
          tasklist_id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          google_task_id?: string
          id?: string
          last_error?: string | null
          last_sync_at?: string
          task_id?: string | null
          tasklist_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "google_tasks_links_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      mentors: {
        Row: {
          achievements: string
          booking_url: string | null
          company: string
          created_at: string
          currency: string
          experience: string
          expertise: string[]
          full_bio: string
          full_name: string
          hourly_rate: number | null
          id: string
          industries: string[]
          languages: string[]
          photo_url: string | null
          position: number
          published: boolean
          role_title: string
          short_bio: string
          topics: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          achievements?: string
          booking_url?: string | null
          company?: string
          created_at?: string
          currency?: string
          experience?: string
          expertise?: string[]
          full_bio?: string
          full_name: string
          hourly_rate?: number | null
          id?: string
          industries?: string[]
          languages?: string[]
          photo_url?: string | null
          position?: number
          published?: boolean
          role_title?: string
          short_bio?: string
          topics?: string
          updated_at?: string
        }
        Update: {
          achievements?: string
          booking_url?: string | null
          company?: string
          created_at?: string
          currency?: string
          experience?: string
          expertise?: string[]
          full_bio?: string
          full_name?: string
          hourly_rate?: number | null
          id?: string
          industries?: string[]
          languages?: string[]
          photo_url?: string | null
          position?: number
          published?: boolean
          role_title?: string
          short_bio?: string
          topics?: string
          updated_at?: string
        }
        Relationships: []
      }
      notification_jobs: {
        Row: {
          attempts: number
          created_at: string
          day: string
          error: string | null
          finished_at: string | null
          force: boolean
          id: string
          lease_token: string | null
          lease_until: string | null
          pass: string
          status: string
          teamspace_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          day: string
          error?: string | null
          finished_at?: string | null
          force?: boolean
          id?: string
          lease_token?: string | null
          lease_until?: string | null
          pass: string
          status?: string
          teamspace_id: string
        }
        Update: {
          attempts?: number
          created_at?: string
          day?: string
          error?: string | null
          finished_at?: string | null
          force?: boolean
          id?: string
          lease_token?: string | null
          lease_until?: string | null
          pass?: string
          status?: string
          teamspace_id?: string
        }
        Relationships: []
      }
      notification_service_state: {
        Row: {
          created_at: string
          key: string
          reason: string
          requires_owner: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          key: string
          reason: string
          requires_owner?: boolean
        }
        Update: {
          created_at?: string
          key?: string
          reason?: string
          requires_owner?: boolean
        }
        Relationships: []
      }
      notifications: {
        Row: {
          actor_id: string | null
          actor_name: string | null
          body: string | null
          created_at: string
          id: string
          kind: string
          read_at: string | null
          task_id: string | null
          teamspace_id: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          actor_name?: string | null
          body?: string | null
          created_at?: string
          id?: string
          kind: string
          read_at?: string | null
          task_id?: string | null
          teamspace_id?: string | null
          title: string
          user_id: string
        }
        Update: {
          actor_id?: string | null
          actor_name?: string | null
          body?: string | null
          created_at?: string
          id?: string
          kind?: string
          read_at?: string | null
          task_id?: string | null
          teamspace_id?: string | null
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_assignments: {
        Row: {
          assigned_by: string | null
          completed_at: string | null
          created_at: string
          due_date: string | null
          id: string
          program_id: string
          score: number | null
          started_at: string | null
          status: string
          teamspace_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_by?: string | null
          completed_at?: string | null
          created_at?: string
          due_date?: string | null
          id?: string
          program_id: string
          score?: number | null
          started_at?: string | null
          status?: string
          teamspace_id: string
          user_id: string
        }
        Update: {
          assigned_by?: string | null
          completed_at?: string | null
          created_at?: string
          due_date?: string | null
          id?: string
          program_id?: string
          score?: number | null
          started_at?: string | null
          status?: string
          teamspace_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_assignments_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "onboarding_programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_assignments_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_items: {
        Row: {
          created_at: string
          id: string
          kind: string
          material_id: string | null
          position: number
          program_id: string
          step_id: string
          teamspace_id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind?: string
          material_id?: string | null
          position?: number
          program_id: string
          step_id: string
          teamspace_id: string
          title: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          material_id?: string | null
          position?: number
          program_id?: string
          step_id?: string
          teamspace_id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_items_material_id_fkey"
            columns: ["material_id"]
            isOneToOne: false
            referencedRelation: "onboarding_materials"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_items_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "onboarding_programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_items_step_id_fkey"
            columns: ["step_id"]
            isOneToOne: false
            referencedRelation: "onboarding_steps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_items_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_materials: {
        Row: {
          content: string | null
          created_at: string
          id: string
          kind: string
          position: number
          program_id: string
          teamspace_id: string
          title: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          id?: string
          kind?: string
          position?: number
          program_id: string
          teamspace_id: string
          title: string
          url?: string | null
        }
        Update: {
          content?: string | null
          created_at?: string
          id?: string
          kind?: string
          position?: number
          program_id?: string
          teamspace_id?: string
          title?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_materials_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "onboarding_programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_materials_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_programs: {
        Row: {
          audience: string | null
          created_at: string
          created_by: string
          description: string | null
          id: string
          published: boolean
          teamspace_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audience?: string | null
          created_at?: string
          created_by: string
          description?: string | null
          id?: string
          published?: boolean
          teamspace_id: string
          title: string
          updated_at?: string
        }
        Update: {
          audience?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          id?: string
          published?: boolean
          teamspace_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_programs_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_progress: {
        Row: {
          assignment_id: string
          created_at: string
          done: boolean
          id: string
          ref_id: string
          ref_kind: string
          score: number | null
          teamspace_id: string
        }
        ComputedFields: never
        Insert: {
          assignment_id: string
          created_at?: string
          done?: boolean
          id?: string
          ref_id: string
          ref_kind: string
          score?: number | null
          teamspace_id: string
        }
        Update: {
          assignment_id?: string
          created_at?: string
          done?: boolean
          id?: string
          ref_id?: string
          ref_kind?: string
          score?: number | null
          teamspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_progress_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "onboarding_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_progress_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_quiz_attempts: {
        Row: {
          answers: NonNullable<Json>
          assignment_id: string
          created_at: string
          id: string
          score: number
          teamspace_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          assignment_id: string
          created_at?: string
          id?: string
          score?: number
          teamspace_id: string
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          assignment_id?: string
          created_at?: string
          id?: string
          score?: number
          teamspace_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_quiz_attempts_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "onboarding_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_quiz_attempts_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_quiz_questions: {
        Row: {
          correct_index: number
          correct_indexes: number[]
          created_at: string
          explanation: string | null
          id: string
          material_id: string | null
          options: NonNullable<Json>
          position: number
          program_id: string
          question: string
          teamspace_id: string
        }
        ComputedFields: never
        Insert: {
          correct_index?: number
          correct_indexes?: number[]
          created_at?: string
          explanation?: string | null
          id?: string
          material_id?: string | null
          options?: NonNullable<Json>
          position?: number
          program_id: string
          question: string
          teamspace_id: string
        }
        Update: {
          correct_index?: number
          correct_indexes?: number[]
          created_at?: string
          explanation?: string | null
          id?: string
          material_id?: string | null
          options?: NonNullable<Json>
          position?: number
          program_id?: string
          question?: string
          teamspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_quiz_questions_material_id_fkey"
            columns: ["material_id"]
            isOneToOne: false
            referencedRelation: "onboarding_materials"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_quiz_questions_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "onboarding_programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_quiz_questions_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_steps: {
        Row: {
          created_at: string
          description: string | null
          id: string
          position: number
          program_id: string
          teamspace_id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          position?: number
          program_id: string
          teamspace_id: string
          title: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          position?: number
          program_id?: string
          teamspace_id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_steps_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "onboarding_programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_steps_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_rules: {
        Row: {
          amount: number
          created_at: string
          created_by: string
          currency: string
          id: string
          kind: string
          note: string | null
          project: string | null
          task_id: string | null
          teamspace_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          created_by: string
          currency?: string
          id?: string
          kind: string
          note?: string | null
          project?: string | null
          task_id?: string | null
          teamspace_id: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string
          currency?: string
          id?: string
          kind?: string
          note?: string | null
          project?: string | null
          task_id?: string | null
          teamspace_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payroll_rules_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_rules_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      pending_members: {
        Row: {
          created_at: string
          created_by: string
          email: string | null
          id: string
          linked_user_id: string | null
          name: string
          source: string
          teamspace_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          email?: string | null
          id?: string
          linked_user_id?: string | null
          name: string
          source?: string
          teamspace_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          email?: string | null
          id?: string
          linked_user_id?: string | null
          name?: string
          source?: string
          teamspace_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pending_members_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      personal_assistants: {
        Row: {
          created_at: string
          id: string
          name: string
          skills: string[]
          teamspace_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name?: string
          skills?: string[]
          teamspace_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          skills?: string[]
          teamspace_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "personal_assistants_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      pilot_checks: {
        Row: {
          automatic: boolean
          checked: boolean
          checked_at: string | null
          checked_by: string | null
          checker_name: string | null
          item: number
          result_percent: number | null
          teamspace_id: string
        }
        ComputedFields: never
        Insert: {
          automatic?: boolean
          checked?: boolean
          checked_at?: string | null
          checked_by?: string | null
          checker_name?: string | null
          item: number
          result_percent?: number | null
          teamspace_id: string
        }
        Update: {
          automatic?: boolean
          checked?: boolean
          checked_at?: string | null
          checked_by?: string | null
          checker_name?: string | null
          item?: number
          result_percent?: number | null
          teamspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pilot_checks_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          calendar_token: string
          company: string | null
          created_at: string
          current_teamspace_id: string | null
          email: string | null
          full_name: string | null
          id: string
          language: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          calendar_token?: string
          company?: string | null
          created_at?: string
          current_teamspace_id?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          language?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          calendar_token?: string
          company?: string | null
          created_at?: string
          current_teamspace_id?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          language?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_current_teamspace_id_fkey"
            columns: ["current_teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          created_at: string
          created_by: string
          id: string
          name: string
          tag: string
          teamspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          name: string
          tag: string
          teamspace_id: string
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          name?: string
          tag?: string
          teamspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      reminder_log: {
        Row: {
          created_at: string
          event_date: string
          id: string
          kind: string
          notified_user_id: string | null
          row_key: string
          source_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_date: string
          id?: string
          kind: string
          notified_user_id?: string | null
          row_key: string
          source_id: string
        }
        Update: {
          created_at?: string
          event_date?: string
          id?: string
          kind?: string
          notified_user_id?: string | null
          row_key?: string
          source_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reminder_log_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "reminder_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      reminder_sources: {
        Row: {
          assistant_id: string
          column_map: NonNullable<Json>
          created_at: string
          enabled: boolean
          id: string
          last_checked_at: string | null
          last_error: string | null
          sheet_url: string
          tabs: NonNullable<Json>
          teamspace_id: string
          title: string | null
        }
        ComputedFields: never
        Insert: {
          assistant_id: string
          column_map?: NonNullable<Json>
          created_at?: string
          enabled?: boolean
          id?: string
          last_checked_at?: string | null
          last_error?: string | null
          sheet_url: string
          tabs?: NonNullable<Json>
          teamspace_id: string
          title?: string | null
        }
        Update: {
          assistant_id?: string
          column_map?: NonNullable<Json>
          created_at?: string
          enabled?: boolean
          id?: string
          last_checked_at?: string | null
          last_error?: string | null
          sheet_url?: string
          tabs?: NonNullable<Json>
          teamspace_id?: string
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reminder_sources_assistant_id_fkey"
            columns: ["assistant_id"]
            isOneToOne: false
            referencedRelation: "personal_assistants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reminder_sources_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      startups: {
        Row: {
          created_at: string
          cta_label: string | null
          description: string
          description_ru: string | null
          id: string
          image_url: string | null
          name: string
          position: number
          published: boolean
          tags: string[]
          updated_at: string
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cta_label?: string | null
          description?: string
          description_ru?: string | null
          id?: string
          image_url?: string | null
          name: string
          position?: number
          published?: boolean
          tags?: string[]
          updated_at?: string
          website_url?: string | null
        }
        Update: {
          created_at?: string
          cta_label?: string | null
          description?: string
          description_ru?: string | null
          id?: string
          image_url?: string | null
          name?: string
          position?: number
          published?: boolean
          tags?: string[]
          updated_at?: string
          website_url?: string | null
        }
        Relationships: []
      }
      stt_log: {
        Row: {
          bytes: number
          created_at: string
          duration_ms: number | null
          error: string | null
          id: string
          mime_type: string
          model_used: string
          source: string
          status: string
          teamspace_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bytes: number
          created_at?: string
          duration_ms?: number | null
          error?: string | null
          id?: string
          mime_type: string
          model_used: string
          source: string
          status: string
          teamspace_id?: string | null
          user_id: string
        }
        Update: {
          bytes?: number
          created_at?: string
          duration_ms?: number | null
          error?: string | null
          id?: string
          mime_type?: string
          model_used?: string
          source?: string
          status?: string
          teamspace_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      stt_service_state: {
        Row: {
          created_at: string
          model: string
          pause_kind: string
          pause_token: string
          reason: string
          status: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          model: string
          pause_kind?: string
          pause_token?: string
          reason: string
          status: number
        }
        Update: {
          created_at?: string
          model?: string
          pause_kind?: string
          pause_token?: string
          reason?: string
          status?: number
        }
        Relationships: []
      }
      task_events: {
        Row: {
          actor_id: string | null
          actor_name: string | null
          created_at: string
          deleted_at: string | null
          edited_at: string | null
          external_event_id: string | null
          field: string | null
          from_value: string | null
          id: string
          kind: string
          mentions: string[]
          note: string | null
          source: string
          task_id: string
          teamspace_id: string | null
          to_value: string | null
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          actor_name?: string | null
          created_at?: string
          deleted_at?: string | null
          edited_at?: string | null
          external_event_id?: string | null
          field?: string | null
          from_value?: string | null
          id?: string
          kind: string
          mentions?: string[]
          note?: string | null
          source?: string
          task_id: string
          teamspace_id?: string | null
          to_value?: string | null
        }
        Update: {
          actor_id?: string | null
          actor_name?: string | null
          created_at?: string
          deleted_at?: string | null
          edited_at?: string | null
          external_event_id?: string | null
          field?: string | null
          from_value?: string | null
          id?: string
          kind?: string
          mentions?: string[]
          note?: string | null
          source?: string
          task_id?: string
          teamspace_id?: string | null
          to_value?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "task_events_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_events_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      task_reminders: {
        Row: {
          id: string
          kind: string
          sent_at: string
          task_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          kind: string
          sent_at?: string
          task_id: string
        }
        Update: {
          id?: string
          kind?: string
          sent_at?: string
          task_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_reminders_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      task_sync_sources: {
        Row: {
          api_key_ciphertext: string
          column_map: NonNullable<Json>
          created_at: string
          created_by: string
          enabled: boolean
          id: string
          last_error: string | null
          last_sync_at: string | null
          project_id: string | null
          project_ids: NonNullable<Json>
          project_name: string | null
          provider: string
          teamspace_id: string
          updated_at: string
          user_map: NonNullable<Json>
          webhook_id: string | null
          webhook_secret: string
        }
        ComputedFields: never
        Insert: {
          api_key_ciphertext: string
          column_map?: NonNullable<Json>
          created_at?: string
          created_by: string
          enabled?: boolean
          id?: string
          last_error?: string | null
          last_sync_at?: string | null
          project_id?: string | null
          project_ids?: NonNullable<Json>
          project_name?: string | null
          provider: string
          teamspace_id: string
          updated_at?: string
          user_map?: NonNullable<Json>
          webhook_id?: string | null
          webhook_secret: string
        }
        Update: {
          api_key_ciphertext?: string
          column_map?: NonNullable<Json>
          created_at?: string
          created_by?: string
          enabled?: boolean
          id?: string
          last_error?: string | null
          last_sync_at?: string | null
          project_id?: string | null
          project_ids?: NonNullable<Json>
          project_name?: string | null
          provider?: string
          teamspace_id?: string
          updated_at?: string
          user_map?: NonNullable<Json>
          webhook_id?: string | null
          webhook_secret?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_sync_sources_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          assignee_id: string | null
          assignee_name: string | null
          created_at: string
          department: string | null
          description: string | null
          due_date: string | null
          external_archived: boolean
          external_board: string | null
          external_column_id: string | null
          external_id: string | null
          external_project: string | null
          external_project_id: string | null
          external_source: string | null
          external_updated_at: string | null
          external_url: string | null
          id: string
          position: number
          priority: Database["public"]["Enums"]["task_priority"]
          project: string | null
          proof_note: string | null
          proof_url: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          source_group_id: string | null
          source_message_ids: number[] | null
          status: Database["public"]["Enums"]["task_status"]
          status_id: string | null
          submitted_at: string | null
          sync_archived_at: string | null
          tags: string[]
          teamspace_id: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assignee_id?: string | null
          assignee_name?: string | null
          created_at?: string
          department?: string | null
          description?: string | null
          due_date?: string | null
          external_archived?: boolean
          external_board?: string | null
          external_column_id?: string | null
          external_id?: string | null
          external_project?: string | null
          external_project_id?: string | null
          external_source?: string | null
          external_updated_at?: string | null
          external_url?: string | null
          id?: string
          position?: number
          priority?: Database["public"]["Enums"]["task_priority"]
          project?: string | null
          proof_note?: string | null
          proof_url?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_group_id?: string | null
          source_message_ids?: number[] | null
          status?: Database["public"]["Enums"]["task_status"]
          status_id?: string | null
          submitted_at?: string | null
          sync_archived_at?: string | null
          tags?: string[]
          teamspace_id?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          assignee_id?: string | null
          assignee_name?: string | null
          created_at?: string
          department?: string | null
          description?: string | null
          due_date?: string | null
          external_archived?: boolean
          external_board?: string | null
          external_column_id?: string | null
          external_id?: string | null
          external_project?: string | null
          external_project_id?: string | null
          external_source?: string | null
          external_updated_at?: string | null
          external_url?: string | null
          id?: string
          position?: number
          priority?: Database["public"]["Enums"]["task_priority"]
          project?: string | null
          proof_note?: string | null
          proof_url?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_group_id?: string | null
          source_message_ids?: number[] | null
          status?: Database["public"]["Enums"]["task_status"]
          status_id?: string | null
          submitted_at?: string | null
          sync_archived_at?: string | null
          tags?: string[]
          teamspace_id?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_status_id_fkey"
            columns: ["status_id"]
            isOneToOne: false
            referencedRelation: "teamspace_statuses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks_project_department_backup: {
        Row: {
          backed_up_at: string
          department: string | null
          project: string | null
          task_id: string
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string
          department?: string | null
          project?: string | null
          task_id: string
        }
        Update: {
          backed_up_at?: string
          department?: string | null
          project?: string | null
          task_id?: string
        }
        Relationships: []
      }
      teamspace_members: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["member_role"]
          teamspace_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["member_role"]
          teamspace_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["member_role"]
          teamspace_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "teamspace_members_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      teamspace_statuses: {
        Row: {
          base_status: Database["public"]["Enums"]["task_status"]
          created_at: string
          external_column_id: string | null
          id: string
          is_default: boolean
          name: string
          position: number
          source: string | null
          teamspace_id: string
        }
        ComputedFields: never
        Insert: {
          base_status?: Database["public"]["Enums"]["task_status"]
          created_at?: string
          external_column_id?: string | null
          id?: string
          is_default?: boolean
          name: string
          position?: number
          source?: string | null
          teamspace_id: string
        }
        Update: {
          base_status?: Database["public"]["Enums"]["task_status"]
          created_at?: string
          external_column_id?: string | null
          id?: string
          is_default?: boolean
          name?: string
          position?: number
          source?: string | null
          teamspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "teamspace_statuses_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      teamspaces: {
        Row: {
          brand_color: string
          business_type: Database["public"]["Enums"]["business_type"]
          company_size: string | null
          created_at: string
          id: string
          industry: string | null
          invite_code: string
          logo_path: string | null
          name: string
          owner_id: string
          priorities: string[] | null
          team_size: Database["public"]["Enums"]["team_size"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          brand_color?: string
          business_type: Database["public"]["Enums"]["business_type"]
          company_size?: string | null
          created_at?: string
          id?: string
          industry?: string | null
          invite_code?: string
          logo_path?: string | null
          name: string
          owner_id: string
          priorities?: string[] | null
          team_size: Database["public"]["Enums"]["team_size"]
          updated_at?: string
        }
        Update: {
          brand_color?: string
          business_type?: Database["public"]["Enums"]["business_type"]
          company_size?: string | null
          created_at?: string
          id?: string
          industry?: string | null
          invite_code?: string
          logo_path?: string | null
          name?: string
          owner_id?: string
          priorities?: string[] | null
          team_size?: Database["public"]["Enums"]["team_size"]
          updated_at?: string
        }
        Relationships: []
      }
      telegram_group_messages: {
        Row: {
          author_name: string | null
          chat_id: number | null
          created_at: string
          external_message_id: string | null
          from_id: number | null
          from_username: string | null
          group_id: string
          id: string
          message_id: number
          provider: string
          sender_jid: string | null
          sent_at: string
          text: string | null
        }
        ComputedFields: never
        Insert: {
          author_name?: string | null
          chat_id?: number | null
          created_at?: string
          external_message_id?: string | null
          from_id?: number | null
          from_username?: string | null
          group_id: string
          id?: string
          message_id: number
          provider?: string
          sender_jid?: string | null
          sent_at: string
          text?: string | null
        }
        Update: {
          author_name?: string | null
          chat_id?: number | null
          created_at?: string
          external_message_id?: string | null
          from_id?: number | null
          from_username?: string | null
          group_id?: string
          id?: string
          message_id?: number
          provider?: string
          sender_jid?: string | null
          sent_at?: string
          text?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "telegram_group_messages_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "telegram_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      telegram_groups: {
        Row: {
          bot_added_at: string
          bot_is_admin: boolean
          chat_id: number | null
          created_at: string
          external_chat_id: string | null
          id: string
          last_processed_at: string | null
          link_code: string | null
          linked_by: string | null
          merged_into: string | null
          previous_chat_ids: number[]
          project: string | null
          provider: string
          status: string
          teamspace_id: string | null
          title: string | null
        }
        ComputedFields: never
        Insert: {
          bot_added_at?: string
          bot_is_admin?: boolean
          chat_id?: number | null
          created_at?: string
          external_chat_id?: string | null
          id?: string
          last_processed_at?: string | null
          link_code?: string | null
          linked_by?: string | null
          merged_into?: string | null
          previous_chat_ids?: number[]
          project?: string | null
          provider?: string
          status?: string
          teamspace_id?: string | null
          title?: string | null
        }
        Update: {
          bot_added_at?: string
          bot_is_admin?: boolean
          chat_id?: number | null
          created_at?: string
          external_chat_id?: string | null
          id?: string
          last_processed_at?: string | null
          link_code?: string | null
          linked_by?: string | null
          merged_into?: string | null
          previous_chat_ids?: number[]
          project?: string | null
          provider?: string
          status?: string
          teamspace_id?: string | null
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "telegram_groups_merged_into_fkey"
            columns: ["merged_into"]
            isOneToOne: false
            referencedRelation: "telegram_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "telegram_groups_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      telegram_links: {
        Row: {
          chat_id: number | null
          created_at: string
          daily_digest: boolean
          digest_hour: number
          id: string
          kp_conversation_id: string | null
          language: string | null
          link_code: string
          linked_at: string | null
          pending_proof_task_id: string | null
          teamspace_id: string | null
          telegram_username: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          chat_id?: number | null
          created_at?: string
          daily_digest?: boolean
          digest_hour?: number
          id?: string
          kp_conversation_id?: string | null
          language?: string | null
          link_code?: string
          linked_at?: string | null
          pending_proof_task_id?: string | null
          teamspace_id?: string | null
          telegram_username?: string | null
          user_id: string
        }
        Update: {
          chat_id?: number | null
          created_at?: string
          daily_digest?: boolean
          digest_hour?: number
          id?: string
          kp_conversation_id?: string | null
          language?: string | null
          link_code?: string
          linked_at?: string | null
          pending_proof_task_id?: string | null
          teamspace_id?: string | null
          telegram_username?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "telegram_links_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      telegram_updates: {
        Row: {
          created_at: string
          update_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          update_id: number
        }
        Update: {
          created_at?: string
          update_id?: number
        }
        Relationships: []
      }
      tracker_notification_claims: {
        Row: {
          claimed_at: string
          key: string
        }
        ComputedFields: never
        Insert: {
          claimed_at?: string
          key: string
        }
        Update: {
          claimed_at?: string
          key?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      whatsapp_links: {
        Row: {
          created_at: string
          id: string
          language: string | null
          link_code: string
          linked_at: string | null
          phone_number: string | null
          teamspace_id: string | null
          user_id: string
          wa_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          language?: string | null
          link_code?: string
          linked_at?: string | null
          phone_number?: string | null
          teamspace_id?: string | null
          user_id: string
          wa_name?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          language?: string | null
          link_code?: string
          linked_at?: string | null
          phone_number?: string | null
          teamspace_id?: string | null
          user_id?: string
          wa_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_links_teamspace_id_fkey"
            columns: ["teamspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_reports: {
        Row: {
          content: string
          created_at: string
          created_by: string
          id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          created_by: string
          id?: string
          workspace_id: string
        }
        Update: {
          content?: string
          created_at?: string
          created_by?: string
          id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_reports_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "teamspaces"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_workspace_report_data: {
        Args: { p_workspace: string }
        Returns: Json
      }
      claim_notification_job: {
        Args: { _id: string; _token: string }
        Returns: {
          attempts: number
          created_at: string
          day: string
          error: string | null
          finished_at: string | null
          force: boolean
          id: string
          lease_token: string | null
          lease_until: string | null
          pass: string
          status: string
          teamspace_id: string
        }[]
        SetofOptions: {
          from: "*"
          to: "notification_jobs"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      deliver_tracker_notifications: { Args: { _items: Json }; Returns: Json }
      dispatch_notification_jobs: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      documents_index_status: {
        Args: { p_teamspace: string }
        Returns: {
          extract_error: string
          extract_status: string
          id: string
          text_len: number
        }[]
      }
      join_teamspace_by_code: { Args: { _code: string }; Returns: string }
      load_pilot_checklist: { Args: { p_teamspace: string }; Returns: Json }
      merge_telegram_group: {
        Args: { new_chat: number; old_chat: number }
        Returns: string
      }
      send_daily_task_digest: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      sync_task_trackers: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      verified_pending_member_account: {
        Args: { requested_email: string }
        Returns: {
          email: string
          id: string
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "user"
      business_type: "startup" | "agency" | "company"
      member_role: "owner" | "admin" | "member"
      task_priority: "low" | "medium" | "high" | "urgent"
      task_status: "backlog" | "in_progress" | "review" | "done"
      team_size: "0-50" | "50-100" | "100+" | "1-5" | "5-20" | "20+"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
      business_type: ["startup", "agency", "company"],
      member_role: ["owner", "admin", "member"],
      task_priority: ["low", "medium", "high", "urgent"],
      task_status: ["backlog", "in_progress", "review", "done"],
      team_size: ["0-50", "50-100", "100+", "1-5", "5-20", "20+"],
    },
  },
} as const
