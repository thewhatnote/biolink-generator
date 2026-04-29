import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

export async function GET() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  );

  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { data: links } = await supabase
    .from('links')
    .select('id, title, clicks')
    .eq('user_id', user.id);

  const totalClicks = links?.reduce((sum, link) => sum + (link.clicks || 0), 0) || 0;

  return NextResponse.json({
    totalLinks: links?.length || 0,
    totalClicks,
    topLinks: links?.sort((a, b) => (b.clicks || 0) - (a.clicks || 0)).slice(0, 5),
  });
}
