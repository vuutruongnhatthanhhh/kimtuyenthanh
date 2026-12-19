import { NotConfigured } from "@/components/shared/not-configured";
import { Page } from "@/components/shared/page";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { isGoogleEnabled } from "@/lib/supabase/providers";
import { AuthForm } from "./auth-form";
import { GoogleButton } from "./google-button";

type Mode = "sign-in" | "sign-up" | "forgot" | "reset";

export async function AuthPage({ title, lead, mode, next }: { title: string; lead: string; mode: Mode; next?: string }) {
  if (!isSupabaseConfigured()) return <Page title={title} lead={lead} width="max-w-3xl"><NotConfigured /></Page>;
  // Nút Google chỉ hiện khi đã bật Google trong Supabase.
  const google = (mode === "sign-in" || mode === "sign-up") && (await isGoogleEnabled());
  return (
    <Page title={title} lead={lead} width="max-w-3xl">
      <div className="max-w-md">
        {google && (
          <>
            <GoogleButton next={next} />
            <div className="my-6 flex items-center gap-3 text-sm text-muted" aria-hidden="true">
              <span className="h-px flex-1 bg-line" />hoặc dùng email<span className="h-px flex-1 bg-line" />
            </div>
          </>
        )}
        <AuthForm mode={mode} next={next} />
      </div>
    </Page>
  );
}
