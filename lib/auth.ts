import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "./supabase/config";
import { createSessionClient } from "./supabase/server";

export type AdminContext = {
  userId: string;
  email: string | null;
  supabase: Awaited<ReturnType<typeof createSessionClient>>;
};

/**
 * Data Access Layer check. Returns the admin context, or a reason why not.
 * Authentication alone is NOT sufficient: the user must also have a row in
 * public.admin_users (enforced again by RLS in the database).
 */
export async function getAdmin(): Promise<
  { ok: true; admin: AdminContext } | { ok: false; reason: "unconfigured" | "signed-out" | "not-admin" }
> {
  // Always a per-request check, even before Supabase is configured.
  await cookies();
  if (!isSupabaseConfigured) return { ok: false, reason: "unconfigured" };

  const supabase = await createSessionClient();
  // getClaims() verifies the JWT, unlike getSession().
  const { data, error } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (error || !userId) return { ok: false, reason: "signed-out" };

  const { data: row } = await supabase.from("admin_users").select("user_id").eq("user_id", userId).maybeSingle();
  if (!row) return { ok: false, reason: "not-admin" };

  return {
    ok: true,
    admin: { userId, email: (data.claims.email as string | undefined) ?? null, supabase },
  };
}

/** For pages and Server Actions: redirect to login unless the caller is an admin. */
export async function requireAdmin(): Promise<AdminContext> {
  const result = await getAdmin();
  if (!result.ok) redirect(`/admin/login?reason=${result.reason}`);
  return result.admin;
}
