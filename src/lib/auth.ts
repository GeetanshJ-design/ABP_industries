import { createSupabaseServerClient } from "./supabase/server";
import {
  getAllowedAdminEmails,
  isLocalAdminPreviewEnabled,
  isSupabaseConfigured,
} from "./env";

export interface AdminSessionResult {
  authorized: boolean;
  mode: "supabase" | "local-preview" | "none";
  userEmail: string | null;
  reason?: string;
}

export async function getAdminSession(): Promise<AdminSessionResult> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return {
        authorized: false,
        mode: "supabase",
        userEmail: null,
        reason: "Unable to initialize Supabase session client.",
      };
    }

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      return {
        authorized: false,
        mode: "supabase",
        userEmail: null,
        reason: "Authentication required.",
      };
    }

    const allowed = getAllowedAdminEmails();
    if (
      allowed.length > 0 &&
      (!user.email || !allowed.includes(user.email.toLowerCase()))
    ) {
      return {
        authorized: false,
        mode: "supabase",
        userEmail: user.email ?? null,
        reason: "This account is not authorized to access the AP Plastic Industries admin dashboard.",
      };
    }

    return {
      authorized: true,
      mode: "supabase",
      userEmail: user.email ?? null,
    };
  }

  if (isLocalAdminPreviewEnabled()) {
    return {
      authorized: true,
      mode: "local-preview",
      userEmail: "local-preview@ap-plastic.local",
    };
  }

  return {
    authorized: false,
    mode: "none",
    userEmail: null,
    reason:
      "Supabase Auth is not configured yet. Set Supabase environment variables or enable ENABLE_LOCAL_ADMIN_PREVIEW=true for local development.",
  };
}
