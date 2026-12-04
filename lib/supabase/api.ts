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

export async function readJsonObject(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const body: unknown = await request.json()
    if (body && typeof body === 'object' && !Array.isArray(body)) {
      return body as Record<string, unknown>
    }
  } catch {
    // Malformed JSON and non-object payloads are both invalid request bodies.
  }
  return null
}

export function isRecordId(value: unknown): value is string | number {
  return (
    (typeof value === 'string' && value.trim() !== '') ||
    (typeof value === 'number' && Number.isSafeInteger(value))
  )
}

const readingStatuses = ['want_to_read', 'reading', 'read'] as const

export function isReadingStatus(value: unknown): value is (typeof readingStatuses)[number] {
  return readingStatuses.some((status) => status === value)
}

export function databaseWriteError(error: { code: string; message: string }) {
  switch (error.code) {
    case '23505':
    case '23503':
      return NextResponse.json({ error: error.message }, { status: 409 })
    case '22P02':
    case '22001':
    case '22003':
    case '23502':
    case '23514':
      return NextResponse.json({ error: error.message }, { status: 400 })
    case '42501':
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    default:
      return NextResponse.json({ error: 'Database request failed' }, { status: 500 })
  }
}
