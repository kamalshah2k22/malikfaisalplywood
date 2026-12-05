import type { Metadata } from "next";
import { Suspense } from "react";
import { Logo } from "@/components/site/logo";
import { PlyEdge } from "@/components/ui/grain";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

const reasons: Record<string, string> = {
  "not-admin": "This account does not have admin access.",
  "signed-out": "Please sign in to continue.",
  unconfigured: "Supabase is not configured yet.",
};

export default function LoginPage({ searchParams }: PageProps<"/admin/login">) {
  return (
    <main className="flex flex-1 items-center justify-center px-5 py-16">
      <div className="w-full max-w-sm">
        <div className="flex justify-center rounded-t-xs bg-walnut-900 py-6">
          <Logo />
        </div>
        <PlyEdge plies={7} tone="oak" className="block h-2 w-full" />
        <div className="border border-t-0 border-cream-300 bg-cream-50 p-7">
          <h1 className="text-2xl font-medium">Admin sign in</h1>
          <p className="mt-1 text-sm text-muted">Manage products, categories and inquiries.</p>
          <Suspense>
            <Reason searchParams={searchParams} />
          </Suspense>
          {isSupabaseConfigured ? (
            <div className="mt-6">
              <LoginForm />
            </div>
          ) : (
            <p className="mt-6 border border-dashed border-honey-600/60 bg-honey-200/25 p-3 text-sm">
              Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to the
              environment, then run the migration in <code>supabase/migrations</code>.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}

async function Reason({ searchParams }: { searchParams: PageProps<"/admin/login">["searchParams"] }) {
  const { reason } = await searchParams;
  const text = typeof reason === "string" ? reasons[reason] : undefined;
  if (!text) return null;
  return <p className="mt-4 border-l-2 border-honey-600 bg-honey-200/30 px-3 py-2 text-sm">{text}</p>;
}
