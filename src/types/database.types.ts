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

export type AdminAction = "credits" | "unlimited" | "grant_admin" | "revoke_admin" | "internal" | "test_order";
export interface AdminUserRow {
  id: string; email: string | null; created_at: string; last_sign_in_at: string | null; email_confirmed_at: string | null;
  balance: number; unlimited_until: string | null; paid_total: number; paid_count: number; unlock_count: number; is_admin: boolean; is_internal: boolean; total_count: number;
}
export interface AdminOrderRow {
  order_code: number; user_id: string; email: string | null; package: "le-1" | "goi-10" | "thang"; amount: number;
  status: "pending" | "paid" | "canceled"; created_at: string; paid_at: string | null; is_test: boolean; is_internal: boolean; total_count: number;
}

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
      services: Table<{ id: string; slug: string; name: string; description: string; category: string; icon: string | null; status: string; display_order: number; is_featured: boolean; created_at: string; updated_at: string }, "slug" | "name">;
      user_consents: Table<{ id: string; user_id: string; consent_type: string; policy_version: string; granted: boolean; created_at: string; revoked_at: string | null }, "user_id" | "consent_type" | "policy_version" | "granted">;
      account_deletion_requests: Table<{ id: string; user_id: string; created_at: string }, "user_id">;
      credit_accounts: Table<{ user_id: string; balance: number; unlimited_until: string | null; created_at: string; updated_at: string }, "user_id">;
      billing_orders: Table<
        { order_code: number; user_id: string; package: "le-1" | "goi-10" | "thang"; amount: number; status: "pending" | "paid" | "canceled"; created_at: string; paid_at: string | null; is_test: boolean },
        "order_code" | "user_id" | "package" | "amount"
      >;
      unlocks: Table<{ id: string; user_id: string; module: string; fingerprint: string; via: "credit" | "unlimited"; created_at: string }, "user_id" | "module" | "fingerprint" | "via">;
      internal_accounts: Table<{ user_id: string; created_at: string; created_by: string | null }, "user_id">;
      admins: Table<{ user_id: string; created_at: string; created_by: string | null }, "user_id">;
      admin_audit_log: Table<
        { id: string; admin_id: string | null; admin_email: string | null; target_user_id: string | null; target_email: string | null; action: AdminAction; detail: Json; note: string | null; created_at: string },
        "action"
      >;
    };
    Views: Record<never, never>;
    Functions: {
      spend_unlock: { Args: { p_module: string; p_fingerprint: string }; Returns: "guest" | "invalid" | "already" | "unlimited" | "credit" | "no_credit" };
      grant_order: { Args: { p_order_code: number }; Returns: boolean };
      is_admin: { Args: Record<never, never>; Returns: boolean };
      admin_stats: { Args: Record<never, never>; Returns: { user_count: number; paid_total: number; paid_count: number; active_unlimited: number; pending_count: number }[] };
      admin_list_users: { Args: { p_search?: string | null; p_user?: string | null; p_limit?: number; p_offset?: number }; Returns: AdminUserRow[] };
      admin_list_orders: { Args: { p_status?: string | null; p_user?: string | null; p_search?: string | null; p_limit?: number; p_offset?: number }; Returns: AdminOrderRow[] };
      admin_list_admins: { Args: Record<never, never>; Returns: { user_id: string; email: string; created_at: string; created_by_email: string | null }[] };
      admin_adjust_credits: { Args: { p_admin: string; p_user: string; p_delta: number; p_note: string | null }; Returns: number };
      admin_set_unlimited: { Args: { p_admin: string; p_user: string; p_days: number; p_note: string | null }; Returns: string | null };
      admin_grant: { Args: { p_admin: string; p_email: string }; Returns: "ok" | "not_found" | "already" };
      admin_revoke: { Args: { p_admin: string; p_user: string }; Returns: "ok" | "self" | "not_admin" };
      admin_set_internal: { Args: { p_admin: string; p_user: string; p_internal: boolean }; Returns: boolean };
      admin_unlock_stats: { Args: { p_days?: number | null }; Returns: { module: string; unlock_count: number; user_count: number }[] };
      admin_set_order_test: { Args: { p_admin: string; p_order: number; p_test: boolean }; Returns: boolean };
    };
    Enums: Record<never, never>;
    CompositeTypes: Record<never, never>;
  };
};
