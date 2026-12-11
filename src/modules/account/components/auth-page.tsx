import { NotConfigured } from "@/components/shared/not-configured";
import { Page } from "@/components/shared/page";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { AuthForm } from "./auth-form";

export function AuthPage({ title, lead, mode, next }: { title: string; lead: string; mode: "sign-in" | "sign-up" | "forgot" | "reset"; next?: string }) {
  return (
    <Page title={title} lead={lead} width="max-w-3xl">
      {isSupabaseConfigured() ? <div className="max-w-md"><AuthForm mode={mode} next={next} /></div> : <NotConfigured />}
    </Page>
  );
}
