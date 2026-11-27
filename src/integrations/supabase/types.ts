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
      approval_audit: {
        Row: {
          action: string
          created_at: string
          id: string
          performed_by: string | null
          performed_by_email: string | null
          performed_by_name: string | null
          target_email: string | null
          target_name: string | null
          target_user_id: string
        }
        Insert: {
          action: string
          created_at?: string
          id?: string
          performed_by?: string | null
          performed_by_email?: string | null
          performed_by_name?: string | null
          target_email?: string | null
          target_name?: string | null
          target_user_id: string
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          performed_by?: string | null
          performed_by_email?: string | null
          performed_by_name?: string | null
          target_email?: string | null
          target_name?: string | null
          target_user_id?: string
        }
        Relationships: []
      }
      assistant_conversations: {
        Row: {
          course_id: string
          created_at: string
          id: string
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          course_id: string
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          course_id?: string
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assistant_conversations_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      assistant_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          role: string
          user_id: string
          whatsapp: string | null
        }
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          role: string
          user_id: string
          whatsapp?: string | null
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          role?: string
          user_id?: string
          whatsapp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "assistant_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "assistant_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      calendar_events: {
        Row: {
          coordinator: string | null
          course_id: string | null
          course_name: string
          created_at: string
          end_date: string | null
          event_label: string | null
          id: string
          location: string | null
          notes: string | null
          source_row: number | null
          source_sheet: string | null
          start_date: string | null
          synced_at: string
          unit: Database["public"]["Enums"]["course_unit"]
          updated_at: string
          user_id: string
        }
        Insert: {
          coordinator?: string | null
          course_id?: string | null
          course_name: string
          created_at?: string
          end_date?: string | null
          event_label?: string | null
          id?: string
          location?: string | null
          notes?: string | null
          source_row?: number | null
          source_sheet?: string | null
          start_date?: string | null
          synced_at?: string
          unit: Database["public"]["Enums"]["course_unit"]
          updated_at?: string
          user_id: string
        }
        Update: {
          coordinator?: string | null
          course_id?: string | null
          course_name?: string
          created_at?: string
          end_date?: string | null
          event_label?: string | null
          id?: string
          location?: string | null
          notes?: string | null
          source_row?: number | null
          source_sheet?: string | null
          start_date?: string | null
          synced_at?: string
          unit?: Database["public"]["Enums"]["course_unit"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      class_group_courses: {
        Row: {
          course_id: string
          created_at: string
          display_mode: Database["public"]["Enums"]["class_display_mode"]
          end_date: string | null
          group_id: string
          id: string
          notes: string | null
          start_date: string | null
        }
        Insert: {
          course_id: string
          created_at?: string
          display_mode?: Database["public"]["Enums"]["class_display_mode"]
          end_date?: string | null
          group_id: string
          id?: string
          notes?: string | null
          start_date?: string | null
        }
        Update: {
          course_id?: string
          created_at?: string
          display_mode?: Database["public"]["Enums"]["class_display_mode"]
          end_date?: string | null
          group_id?: string
          id?: string
          notes?: string | null
          start_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "class_group_courses_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_group_courses_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "class_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      class_groups: {
        Row: {
          created_at: string
          end_date: string
          id: string
          location: string | null
          notes: string | null
          start_date: string
          status: Database["public"]["Enums"]["class_status"]
          unit: Database["public"]["Enums"]["course_unit"]
          updated_at: string
        }
        Insert: {
          created_at?: string
          end_date: string
          id?: string
          location?: string | null
          notes?: string | null
          start_date: string
          status?: Database["public"]["Enums"]["class_status"]
          unit: Database["public"]["Enums"]["course_unit"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          end_date?: string
          id?: string
          location?: string | null
          notes?: string | null
          start_date?: string
          status?: Database["public"]["Enums"]["class_status"]
          unit?: Database["public"]["Enums"]["course_unit"]
          updated_at?: string
        }
        Relationships: []
      }
      course_classes: {
        Row: {
          course_id: string
          created_at: string
          end_date: string | null
          id: string
          location: string | null
          notes: string | null
          start_date: string | null
          status: Database["public"]["Enums"]["class_status"]
        }
        Insert: {
          course_id: string
          created_at?: string
          end_date?: string | null
          id?: string
          location?: string | null
          notes?: string | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["class_status"]
        }
        Update: {
          course_id?: string
          created_at?: string
          end_date?: string | null
          id?: string
          location?: string | null
          notes?: string | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["class_status"]
        }
        Relationships: [
          {
            foreignKeyName: "course_classes_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      course_combo_rules: {
        Row: {
          active: boolean
          combo_course_id: string
          combo_display_mode: Database["public"]["Enums"]["class_display_mode"]
          created_at: string
          id: string
          individuals_display_mode: Database["public"]["Enums"]["class_display_mode"]
          name: string
          trigger_course_ids: string[]
          updated_at: string
        }
        Insert: {
          active?: boolean
          combo_course_id: string
          combo_display_mode?: Database["public"]["Enums"]["class_display_mode"]
          created_at?: string
          id?: string
          individuals_display_mode?: Database["public"]["Enums"]["class_display_mode"]
          name: string
          trigger_course_ids: string[]
          updated_at?: string
        }
        Update: {
          active?: boolean
          combo_course_id?: string
          combo_display_mode?: Database["public"]["Enums"]["class_display_mode"]
          created_at?: string
          id?: string
          individuals_display_mode?: Database["public"]["Enums"]["class_display_mode"]
          name?: string
          trigger_course_ids?: string[]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_combo_rules_combo_course_id_fkey"
            columns: ["combo_course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      course_enrollments: {
        Row: {
          class_end_date: string | null
          class_id: string | null
          class_label: string | null
          class_start_date: string | null
          contract_status: Database["public"]["Enums"]["contract_status"]
          course_id: string
          created_at: string
          id: string
          notes: string | null
          payment_status: Database["public"]["Enums"]["payment_status"]
          source_row: number | null
          source_sheet: string | null
          student_email: string | null
          student_name: string
          student_phone: string | null
          synced_at: string
          updated_at: string
          user_id: string
        }
        Insert: {
          class_end_date?: string | null
          class_id?: string | null
          class_label?: string | null
          class_start_date?: string | null
          contract_status?: Database["public"]["Enums"]["contract_status"]
          course_id: string
          created_at?: string
          id?: string
          notes?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"]
          source_row?: number | null
          source_sheet?: string | null
          student_email?: string | null
          student_name: string
          student_phone?: string | null
          synced_at?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          class_end_date?: string | null
          class_id?: string | null
          class_label?: string | null
          class_start_date?: string | null
          contract_status?: Database["public"]["Enums"]["contract_status"]
          course_id?: string
          created_at?: string
          id?: string
          notes?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"]
          source_row?: number | null
          source_sheet?: string | null
          student_email?: string | null
          student_name?: string
          student_phone?: string | null
          synced_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      course_modules: {
        Row: {
          course_id: string
          created_at: string
          description: string | null
          id: string
          order_index: number
          title: string
          workload_hours: number | null
        }
        Insert: {
          course_id: string
          created_at?: string
          description?: string | null
          id?: string
          order_index?: number
          title: string
          workload_hours?: number | null
        }
        Update: {
          course_id?: string
          created_at?: string
          description?: string | null
          id?: string
          order_index?: number
          title?: string
          workload_hours?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "course_modules_course_id_fkey"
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
          created_by: string | null
          description: string | null
          highlights: string | null
          id: string
          installments: number | null
          mnemonic: string | null
          modality: string | null
          name: string
          payment_methods: string | null
          price: number | null
          slug: string | null
          type: Database["public"]["Enums"]["course_type"]
          unit: Database["public"]["Enums"]["course_unit"]
          updated_at: string
          workload_breakdown: string | null
          workload_hours: number | null
        }
        Insert: {
          cover_url?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          highlights?: string | null
          id?: string
          installments?: number | null
          mnemonic?: string | null
          modality?: string | null
          name: string
          payment_methods?: string | null
          price?: number | null
          slug?: string | null
          type?: Database["public"]["Enums"]["course_type"]
          unit?: Database["public"]["Enums"]["course_unit"]
          updated_at?: string
          workload_breakdown?: string | null
          workload_hours?: number | null
        }
        Update: {
          cover_url?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          highlights?: string | null
          id?: string
          installments?: number | null
          mnemonic?: string | null
          modality?: string | null
          name?: string
          payment_methods?: string | null
          price?: number | null
          slug?: string | null
          type?: Database["public"]["Enums"]["course_type"]
          unit?: Database["public"]["Enums"]["course_unit"]
          updated_at?: string
          workload_breakdown?: string | null
          workload_hours?: number | null
        }
        Relationships: []
      }
      enrollments_by_class: {
        Row: {
          class_end_date: string | null
          class_label: string | null
          class_start_date: string | null
          course_id: string | null
          course_name: string
          created_at: string
          id: string
          notes: string | null
          source_row: number | null
          source_sheet: string | null
          student_count: number
          synced_at: string
          unit: Database["public"]["Enums"]["course_unit"]
          updated_at: string
          user_id: string
        }
        Insert: {
          class_end_date?: string | null
          class_label?: string | null
          class_start_date?: string | null
          course_id?: string | null
          course_name: string
          created_at?: string
          id?: string
          notes?: string | null
          source_row?: number | null
          source_sheet?: string | null
          student_count?: number
          synced_at?: string
          unit: Database["public"]["Enums"]["course_unit"]
          updated_at?: string
          user_id: string
        }
        Update: {
          class_end_date?: string | null
          class_label?: string | null
          class_start_date?: string | null
          course_id?: string | null
          course_name?: string
          created_at?: string
          id?: string
          notes?: string | null
          source_row?: number | null
          source_sheet?: string | null
          student_count?: number
          synced_at?: string
          unit?: Database["public"]["Enums"]["course_unit"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      paid_students: {
        Row: {
          amount: number | null
          class_label: string | null
          class_start_date: string | null
          contract_status: string | null
          course_id: string | null
          course_name: string | null
          created_at: string
          id: string
          notes: string | null
          payment_date: string | null
          payment_status: string
          source_row: number | null
          source_sheet: string | null
          student_email: string | null
          student_name: string
          student_phone: string | null
          synced_at: string
          updated_at: string
          user_id: string
        }
        Insert: {
          amount?: number | null
          class_label?: string | null
          class_start_date?: string | null
          contract_status?: string | null
          course_id?: string | null
          course_name?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          payment_date?: string | null
          payment_status?: string
          source_row?: number | null
          source_sheet?: string | null
          student_email?: string | null
          student_name: string
          student_phone?: string | null
          synced_at?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number | null
          class_label?: string | null
          class_start_date?: string | null
          contract_status?: string | null
          course_id?: string | null
          course_name?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          payment_date?: string | null
          payment_status?: string
          source_row?: number | null
          source_sheet?: string | null
          student_email?: string | null
          student_name?: string
          student_phone?: string | null
          synced_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          approved: boolean
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          updated_at: string
        }
        Insert: {
          approved?: boolean
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          approved?: boolean
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      quick_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      sheet_config: {
        Row: {
          created_at: string
          id: string
          last_sync_summary: Json | null
          last_synced_at: string | null
          sheet_url: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          last_sync_summary?: Json | null
          last_synced_at?: string | null
          sheet_url: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          last_sync_summary?: Json | null
          last_synced_at?: string | null
          sheet_url?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_course_overrides: {
        Row: {
          course_id: string
          created_at: string
          id: string
          proposal_class_id: string | null
          proposal_coordinators: string | null
          proposal_end_date: string | null
          proposal_installments: number | null
          proposal_price: string | null
          proposal_start_date: string | null
          unicred_sim: Json | null
          updated_at: string
          user_id: string
          wa_2027: Json | null
          wa_followup: string | null
          wa_full: string | null
          wa_investment: string | null
          wa_saved_full: string | null
          wa_short: string | null
        }
        Insert: {
          course_id: string
          created_at?: string
          id?: string
          proposal_class_id?: string | null
          proposal_coordinators?: string | null
          proposal_end_date?: string | null
          proposal_installments?: number | null
          proposal_price?: string | null
          proposal_start_date?: string | null
          unicred_sim?: Json | null
          updated_at?: string
          user_id: string
          wa_2027?: Json | null
          wa_followup?: string | null
          wa_full?: string | null
          wa_investment?: string | null
          wa_saved_full?: string | null
          wa_short?: string | null
        }
        Update: {
          course_id?: string
          created_at?: string
          id?: string
          proposal_class_id?: string | null
          proposal_coordinators?: string | null
          proposal_end_date?: string | null
          proposal_installments?: number | null
          proposal_price?: string | null
          proposal_start_date?: string | null
          unicred_sim?: Json | null
          updated_at?: string
          user_id?: string
          wa_2027?: Json | null
          wa_followup?: string | null
          wa_full?: string | null
          wa_investment?: string | null
          wa_saved_full?: string | null
          wa_short?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_course_overrides_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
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
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_approved: { Args: { _user_id: string }; Returns: boolean }
      is_owner_user: { Args: { _uid: string }; Returns: boolean }
      owner_admin_email: { Args: never; Returns: string }
    }
    Enums: {
      app_role: "admin" | "member"
      class_display_mode: "individual" | "combo_only" | "both"
      class_status: "atual" | "proxima" | "encerrada" | "aguardando_confirmacao"
      contract_status: "sem_contrato" | "em_contrato" | "assinado"
      course_type: "pos_graduacao" | "modular"
      course_unit: "sao_paulo" | "brasilia"
      payment_status: "pendente" | "pago" | "isento" | "cancelado"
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
      app_role: ["admin", "member"],
      class_display_mode: ["individual", "combo_only", "both"],
      class_status: ["atual", "proxima", "encerrada", "aguardando_confirmacao"],
      contract_status: ["sem_contrato", "em_contrato", "assinado"],
      course_type: ["pos_graduacao", "modular"],
      course_unit: ["sao_paulo", "brasilia"],
      payment_status: ["pendente", "pago", "isento", "cancelado"],
    },
  },
} as const
