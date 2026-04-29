import { createClient } from '@supabase/supabase-js';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyClient = any;

let _supabase: AnyClient = null;

function getSupabaseUrl() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) throw new Error('NEXT_PUBLIC_SUPABASE_URL is not set');
  return url;
}

function getSupabaseAnonKey() {
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!key) throw new Error('NEXT_PUBLIC_SUPABASE_ANON_KEY is not set');
  return key;
}

// Lazy supabase client
export function getSupabase(): AnyClient {
  if (!_supabase) {
    _supabase = createClient(getSupabaseUrl(), getSupabaseAnonKey());
  }
  return _supabase;
}

export async function getProfileByUsername(username: string) {
  const { data, error } = await getSupabase()
    .from('profiles')
    .select('*')
    .eq('username', username)
    .single();
  
  if (error) return null;
  return data;
}

export async function getProfileById(userId: string) {
  const { data, error } = await getSupabase()
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
  
  if (error) return null;
  return data;
}

export async function createProfile(userId: string, username: string) {
  const { data, error } = await getSupabase()
    .from('profiles')
    .insert({ id: userId, username })
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function updateProfile(userId: string, updates: {
  username?: string;
  display_name?: string;
  bio?: string;
  avatar_url?: string;
  theme?: string;
}) {
  const { data, error } = await getSupabase()
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function getLinksByUserId(userId: string) {
  const { data, error } = await getSupabase()
    .from('links')
    .select('*')
    .eq('user_id', userId)
    .order('position', { ascending: true });
  
  if (error) throw error;
  return data || [];
}

export async function createLink(userId: string, link: { title: string; url: string; icon?: string }) {
  const { data: existingLinks } = await getSupabase()
    .from('links')
    .select('position')
    .eq('user_id', userId)
    .order('position', { ascending: false })
    .limit(1);

  const position = existingLinks && existingLinks.length > 0 ? existingLinks[0].position + 1 : 0;

  const { data, error } = await getSupabase()
    .from('links')
    .insert({ ...link, user_id: userId, position })
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function updateLink(linkId: string, userId: string, updates: {
  title?: string;
  url?: string;
  icon?: string;
  position?: number;
}) {
  const { data, error } = await getSupabase()
    .from('links')
    .update(updates)
    .eq('id', linkId)
    .eq('user_id', userId)
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function deleteLink(linkId: string, userId: string) {
  const { error } = await getSupabase()
    .from('links')
    .delete()
    .eq('id', linkId)
    .eq('user_id', userId);
  
  if (error) throw error;
}

export async function recordLinkClick(linkId: string, analytics: {
  ip_address?: string;
  user_agent?: string;
  referrer?: string;
  location?: Record<string, unknown>;
}) {
  const { data: link } = await getSupabase()
    .from('links')
    .select('clicks')
    .eq('id', linkId)
    .single();
  
  if (link) {
    await getSupabase()
      .from('links')
      .update({ clicks: (link.clicks || 0) + 1 })
      .eq('id', linkId);
  }

  await getSupabase()
    .from('link_analytics')
    .insert({ link_id: linkId, ...analytics });
}

export async function getLinkAnalytics(userId: string, limit = 100) {
  const { data, error } = await getSupabase()
    .from('link_analytics')
    .select('*, links:link_id (id, title, user_id)')
    .eq('links.user_id', userId)
    .order('clicked_at', { ascending: false })
    .limit(limit);
  
  if (error) throw error;
  return data || [];
}

export async function getTotalStats(userId: string) {
  const { data: links } = await getSupabase()
    .from('links')
    .select('clicks')
    .eq('user_id', userId);
  
  const totalClicks = links?.reduce((sum: number, link: { clicks: number }) => sum + (link.clicks || 0), 0) || 0;
  
  return { totalLinks: links?.length || 0, totalClicks };
}
