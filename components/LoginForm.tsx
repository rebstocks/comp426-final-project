"use client";

import { useActionState, useState } from "react";
import { authenticate, type AuthMode } from "@/app/login/actions";

const inputStyle =
  "w-full rounded-md border border-[#bcc4b0] bg-[#fffdf7] px-3 py-2.5 text-base font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526448]";

export default function LoginForm({ configured }: { configured: boolean }) {
  const [mode, setMode] = useState<AuthMode>("login");
  const [feedback, action, pending] = useActionState(authenticate, null);
  const signup = mode === "signup";
  const submitLabel = signup ? "Create account" : "Log in";
  const pendingLabel = signup ? "Creating account…" : "Logging in…";

  return (
    <>
      <div role="group" aria-label="Account action" className="mb-6 flex gap-2">
        {(["login", "signup"] as const).map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={mode === option}
            disabled={pending}
            onClick={() => setMode(option)}
            className="rounded-md border border-[#bcc4b0] px-3 py-2 text-sm font-medium text-[#33432c] hover:bg-[#e9ede1] aria-pressed:border-[#526448] aria-pressed:bg-[#526448] aria-pressed:text-white"
          >
            {option === "login" ? "Log in" : "Sign up"}
          </button>
        ))}
      </div>

      {!configured && (
        <p className="mb-4 text-sm text-[#4e5548]">
          Account access is unavailable until Supabase is configured.
        </p>
      )}

      <form action={action}>
        <input type="hidden" name="mode" value={mode} />
        <fieldset disabled={!configured || pending} className="space-y-4">
          <label className="block text-sm font-medium">
            Email
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              className={`mt-1.5 ${inputStyle}`}
            />
          </label>
          <label className="block text-sm font-medium">
            Password
            <input
              type="password"
              name="password"
              autoComplete={signup ? "new-password" : "current-password"}
              required
              className={`mt-1.5 ${inputStyle}`}
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-md bg-[#526448] px-4 py-2.5 font-medium text-white hover:bg-[#43543a] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? pendingLabel : submitLabel}
          </button>
        </fieldset>

        {feedback?.mode === mode && (
          <p
            role={feedback.error ? "alert" : "status"}
            className={`mt-4 text-sm ${feedback.error ? "text-[#793f37]" : "text-[#33432c]"}`}
          >
            {feedback.message}
          </p>
        )}
      </form>
    </>
  );
}
