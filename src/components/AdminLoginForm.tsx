"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AlertCircle, ArrowLeft, Loader2, Lock } from "lucide-react";
import { AbpLogo } from "@/components/AbpLogo";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function AdminLoginForm({
  supabaseConfigured,
}: {
  supabaseConfigured: boolean;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createSupabaseBrowserClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError(authError.message);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-subtle px-5 py-16">
      <div className="w-full max-w-md rounded-sm border border-surface-border bg-white p-8 shadow-card">
        <div className="flex items-center justify-between">
          <AbpLogo showSubtitle />
          <span className="inline-flex items-center gap-1 rounded-sm bg-steel-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-steel-700">
            <Lock className="h-3 w-3" />
            Admin
          </span>
        </div>

        <h1 className="mt-7 font-display text-2xl font-semibold text-charcoal-950">
          Admin Sign In
        </h1>
        <p className="mt-1.5 text-sm text-charcoal-600">
          Manage AP Plastic Industries products, customer enquiries, RFQs, and company details.
        </p>

        {!supabaseConfigured ? (
          <div className="mt-6 rounded-sm border border-steel-200 bg-steel-50 p-4 text-xs leading-relaxed text-steel-800">
            <p className="font-semibold">Supabase Auth is not configured yet.</p>
            <p className="mt-1.5">
              To enable secure production login, copy{" "}
              <code className="rounded bg-white px-1 py-0.5">.env.example</code>{" "}
              to <code className="rounded bg-white px-1 py-0.5">.env.local</code>,
              add your Supabase URL, keys, and run{" "}
              <code className="rounded bg-white px-1 py-0.5">
                supabase/schema.sql
              </code>
              .
            </p>
            <p className="mt-2">
              For local UI preview without Supabase, set{" "}
              <code className="rounded bg-white px-1 py-0.5">
                ENABLE_LOCAL_ADMIN_PREVIEW=true
              </code>{" "}
              in <code className="rounded bg-white px-1 py-0.5">.env.local</code>{" "}
              and visit <Link href="/admin" className="underline">/admin</Link>.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-sm border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label htmlFor="admin-email" className="label-field">
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@company.com"
                className="input-field"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="label-field">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="input-field"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                "Sign In to Dashboard"
              )}
            </button>
          </form>
        )}

        <div className="mt-6 border-t border-surface-border pt-5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal-600 hover:text-charcoal-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to AP Plastic Industries Website
          </Link>
        </div>
      </div>
    </div>
  );
}
