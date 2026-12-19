export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(url && anonKey && url.startsWith("https://"));
}

export function isSupabaseAdminConfigured(): boolean {
  return (
    isSupabaseConfigured() && Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY)
  );
}

export function isLocalAdminPreviewEnabled(): boolean {
  return process.env.ENABLE_LOCAL_ADMIN_PREVIEW === "true";
}

export function getAllowedAdminEmails(): string[] {
  const raw = process.env.ADMIN_ALLOWED_EMAILS || "";
  return raw
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function isPlaceholderValue(value: string): boolean {
  return !value || value.includes("[EDITABLE:");
}

export function sanitizeWhatsappDigits(value: string): string | null {
  if (isPlaceholderValue(value)) return null;
  const digits = value.replace(/[^\d]/g, "");
  return digits.length >= 8 ? digits : null;
}

export function buildWhatsappUrl(
  rawWhatsapp: string,
  message?: string
): string | null {
  const digits = sanitizeWhatsappDigits(rawWhatsapp);
  if (!digits) return null;
  const base = `https://wa.me/${digits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(
  rawEmail: string,
  subject?: string,
  body?: string
): string | null {
  if (isPlaceholderValue(rawEmail) || !rawEmail.includes("@")) return null;
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return query ? `mailto:${rawEmail}?${query}` : `mailto:${rawEmail}`;
}
