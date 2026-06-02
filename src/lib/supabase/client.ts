import { createBrowserClient } from "@supabase/ssr";

// Browser client — used inside client components ("use client").
// Runs in the user's browser. Reads the public env values that Next.js
// inlines at build time (anything prefixed with NEXT_PUBLIC_).
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
