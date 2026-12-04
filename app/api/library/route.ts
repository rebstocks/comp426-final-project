import { NextResponse } from 'next/server';
import { getAuthedClient } from '@/lib/supabase/api';

export async function GET() {
  const ctx = await getAuthedClient()
  if ('error' in ctx) return ctx.error
  const { supabase, userId } = ctx

  const { data, error } = await supabase
    .from('user_books')
    .select('id, book_id, status, rating, review, collection_id, books(title, author, cover_url)')
    .eq('user_id', userId)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  const books = (data ?? []).map(({ books, ...rest }: any) => ({
    ...rest,
    title: books?.title,
    author: books?.author,
    cover_url: books?.cover_url,
  }))
  return NextResponse.json({ books })
}


export async function POST(request: Request) {
    const ctx = await getAuthedClient()

    if ('error' in ctx) {
        return ctx.error;
    }
    const { supabase, userId } = ctx;

    const { book_id, status = 'want_to_read' } = await request.json();

    if (!book_id) {
        return NextResponse.json({ error: "book_id is required" }, { status: 400 });
    }

    const { data, error } = await supabase
        .from('user_books')
        .insert({ user_id: userId, book_id, status })
        .select('id, book_id, status')
        .single()

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(data, {status: 201});
}

