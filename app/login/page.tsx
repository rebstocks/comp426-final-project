import { redirect } from "next/navigation";
import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { getAuthUserId } from "@/lib/supabase/server";

async function AccountForm({
  searchParams,
}: Pick<PageProps<"/login">, "searchParams">) {
  const [params, userId] = await Promise.all([searchParams, getAuthUserId()]);
  if (userId) redirect("/library");

  return (
    <>
      {(params.confirmation === "failed" || params.error_code) && (
        <p role="alert" className="mb-5 text-sm text-[#793f37]">
          The confirmation link couldn’t sign you in. If your email is confirmed,
          log in below.
        </p>
      )}
      <LoginForm configured={Boolean(getSupabaseConfig())} />
    </>
  );
}

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-[#dedfd0] bg-[#eeefe4] p-6 sm:p-10">
      <h1 className="mb-6 font-serif text-4xl tracking-tight">Your account</h1>
      <Suspense
        fallback={<p className="text-sm text-[#4e5548]">Loading account access…</p>}
      >
        <AccountForm searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
