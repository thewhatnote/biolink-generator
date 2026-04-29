import { redirect } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error('Missing Supabase env vars');
  return createClient(url, key);
}

export default async function AuthCallbackPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const params = await searchParams;
  const token = params.token;
  const type = params.type;
  const email = params.email;

  if (token && type === 'email' && email) {
    try {
      const supabase = getSupabase();
      const { data: { user }, error } = await supabase.auth.verifyOtp({
        type: 'email',
        email,
        token,
      });

      if (!error && user) {
        redirect('/dashboard');
      }
    } catch (e) {
      console.error('Auth error:', e);
    }
  }

  redirect('/login?error=auth_failed');
}
