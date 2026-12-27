"use client";
import { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { publicEnv } from "@/lib/env";
export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!publicEnv.NEXT_PUBLIC_SUPABASE_URL || !publicEnv.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) return;
    setPending(true); setMessage("");
    try {
      const supabase = createBrowserClient(publicEnv.NEXT_PUBLIC_SUPABASE_URL, publicEnv.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      window.location.assign("/admin");
    } catch { setMessage("Sign-in failed. Check your credentials or account status."); }
    finally { setPending(false); }
  }
  return <form className="contact-form" onSubmit={onSubmit}><label>Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="username" /></label><label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required autoComplete="current-password" /></label><button disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button><p aria-live="polite">{message}</p></form>;
}
