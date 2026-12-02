"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type AuthMode = "login" | "signup";
export type AuthFeedback = {
  mode: AuthMode;
  error: boolean;
  message: string;
} | null;

export async function authenticate(
  _previous: AuthFeedback,
  formData: FormData,
): Promise<AuthFeedback> {
  const mode = formData.get("mode") === "signup" ? "signup" : "login";
  const email = formData.get("email");
  const password = formData.get("password");

  if (
    typeof email !== "string" ||
    !email.trim() ||
    typeof password !== "string" ||
    !password
  ) {
    return { mode, error: true, message: "Enter your email and password." };
  }

  const supabase = await createSupabaseServerClient();

  if (!supabase) {
    return {
      mode,
      error: true,
      message: "Supabase authentication is not configured.",
    };
  }

  const credentials = { email: email.trim(), password };
  if (mode === "signup") {
    const origin = (await headers()).get("origin");
    const emailRedirectTo =
      origin && URL.canParse("/login", origin)
        ? new URL("/login", origin).href
        : undefined;
    const { data, error } = await supabase.auth.signUp({
      ...credentials,
      options: { emailRedirectTo },
    });

    if (error) return { mode, error: true, message: error.message };
    if (data.session) redirect("/library");

    return {
      mode,
      error: false,
      message: "Check your email for a confirmation link and open it in this browser.",
    };
  }

  const { error } = await supabase.auth.signInWithPassword(credentials);
  if (error) return { mode, error: true, message: error.message };

  redirect("/library");
}

export async function signOut(): Promise<string> {
  const supabase = await createSupabaseServerClient();

  if (supabase) {
    const { error } = await supabase.auth.signOut({ scope: "local" });
    if (error) return "Could not log out. Please try again.";
  }

  redirect("/");
}
