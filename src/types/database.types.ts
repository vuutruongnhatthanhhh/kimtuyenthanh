/**
 * Viết tay theo supabase/migrations. Sau khi liên kết project, sinh lại bằng:
 *   npx supabase gen types typescript --linked > src/types/database.types.ts
 */
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type Table<Row, Required extends keyof Row = never> = {
  Row: Row;
  Insert: Pick<Row, Required> & Partial<Row>;
  Update: Partial<Row>;
  Relationships: [];
};

export type Database = {
  public: {
    Tables: {
      profiles: Table<{ id: string; display_name: string | null; avatar_url: string | null; preferred_locale: string; created_at: string; updated_at: string }, "id">;
      birth_profiles: Table<
        {
          id: string; user_id: string; display_name: string; calendar_type: "solar" | "lunar"; input_year: number; input_month: number; input_day: number;
          is_leap_month: boolean; birth_date: string; birth_time: string | null; birth_place: string | null; timezone: string;
          gender_for_calculation: "nam" | "nu"; calculation_options: Json; created_at: string; updated_at: string;
        },
        "user_id" | "display_name" | "calendar_type" | "input_year" | "input_month" | "input_day" | "birth_date" | "timezone" | "gender_for_calculation"
      >;
      astrology_charts: Table<
        {
          id: string; user_id: string; birth_profile_id: string | null; chart_type: string; input_snapshot: Json; calculation_result: Json;
          calculation_version: string; knowledge_version: string; school: string; input_hash: string; created_at: string; updated_at: string;
        },
        "user_id" | "chart_type" | "input_snapshot" | "calculation_result" | "calculation_version" | "knowledge_version" | "school" | "input_hash"
      >;
      interpretation_reports: Table<
        { id: string; user_id: string; chart_id: string; report_type: string; report_content: Json; report_version: string; knowledge_version: string; status: string; created_at: string; updated_at: string },
        "user_id" | "chart_id" | "report_type" | "report_content" | "report_version" | "knowledge_version"
      >;
      services: Table<{ id: string; slug: string; name: string; description: string; category: string; icon: string | null; status: string; display_order: number; is_featured: boolean; created_at: string; updated_at: string }, "slug" | "name">;
      user_consents: Table<{ id: string; user_id: string; consent_type: string; policy_version: string; granted: boolean; created_at: string; revoked_at: string | null }, "user_id" | "consent_type" | "policy_version" | "granted">;
      account_deletion_requests: Table<{ id: string; user_id: string; created_at: string }, "user_id">;
      credit_accounts: Table<{ user_id: string; balance: number; unlimited_until: string | null; created_at: string; updated_at: string }, "user_id">;
      billing_orders: Table<
        { order_code: number; user_id: string; package: "le-1" | "goi-10" | "thang"; amount: number; status: "pending" | "paid" | "canceled"; created_at: string; paid_at: string | null },
        "order_code" | "user_id" | "package" | "amount"
      >;
      unlocks: Table<{ id: string; user_id: string; module: string; fingerprint: string; via: "credit" | "unlimited"; created_at: string }, "user_id" | "module" | "fingerprint" | "via">;
    };
    Views: Record<never, never>;
    Functions: {
      spend_unlock: { Args: { p_module: string; p_fingerprint: string }; Returns: "guest" | "invalid" | "already" | "unlimited" | "credit" | "no_credit" };
      grant_order: { Args: { p_order_code: number }; Returns: boolean };
    };
    Enums: Record<never, never>;
    CompositeTypes: Record<never, never>;
  };
};
