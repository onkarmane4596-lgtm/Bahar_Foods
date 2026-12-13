import { NextResponse } from 'next/server';
import { getSupabaseEnv } from '@/lib/supabase/env';

export async function GET() {
  const supabaseConfigured = Boolean(getSupabaseEnv());
  return NextResponse.json({
    ok: true,
    project: 'the-bahar-foods',
    supabaseConfigured,
    timestamp: new Date().toISOString(),
  });
}
