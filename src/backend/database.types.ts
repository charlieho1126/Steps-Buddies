// Matches supabase/migrations. Update it whenever a migration changes a table.
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      users: {
        Row: { id: string; username: string; invite_code: string; created_at: string };
        Insert: { id: string; username: string; invite_code: string; created_at?: string };
        Update: { username?: string };
        Relationships: [];
      };
      game_saves: {
        Row: { user_id: string; state: Json; updated_at: string };
        Insert: { user_id: string; state: Json; updated_at?: string };
        Update: { state?: Json };
        Relationships: [];
      };
    };
    Views: Record<never, never>;
    Functions: Record<never, never>;
    Enums: Record<never, never>;
    CompositeTypes: Record<never, never>;
  };
};
