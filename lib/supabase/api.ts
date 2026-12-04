import { NextResponse } from 'next/server'
import { createSupabaseServerClient, getAuthUserId } from '@/lib/supabase/server'

export async function getAuthedClient() {
  const supabase = await createSupabaseServerClient()
  if (!supabase) {
    return { error: NextResponse.json({ error: 'Supabase is not configured' }, { status: 500 }) }
  }
  const userId = await getAuthUserId()
  if (!userId) {
    return { error: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }) }
  }
  return { supabase, userId }
}