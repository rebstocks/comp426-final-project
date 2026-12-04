import { NextResponse } from 'next/server';
import {
  databaseWriteError,
  getAuthedClient,
  isReadingStatus,
  isRecordId,
  readJsonObject,
} from '@/lib/supabase/api';

type LibraryRow = {
  id: string | number
  book_id: string | number
  status: string
  rating: number | null
  review: string | null
  collection_id: string | number | null
  books: { title: string; author: string; cover_url: string | null } | null
}

export async function GET() {
  const ctx = await getAuthedClient()
  if ('error' in ctx) return ctx.error
  const { supabase, userId } = ctx

  const { data, error } = await supabase
    .from('user_books')
    .select('id, book_id, status, rating, review, collection_id, books(title, author, cover_url)')
    .eq('user_id', userId)
    .overrideTypes<LibraryRow[], { merge: false }>()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  const books = (data ?? []).map(({ books, ...rest }) => ({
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

    const body = await readJsonObject(request);
    if (!body) {
        return NextResponse.json({ error: 'Expected a JSON object' }, { status: 400 });
    }
    const { book_id, status = 'want_to_read' } = body;

    if (!isRecordId(book_id)) {
        return NextResponse.json({ error: 'A valid book_id is required' }, { status: 400 });
    }

    if (!isReadingStatus(status)) {
        return NextResponse.json({ error: 'Invalid reading status' }, { status: 400 });
    }

    const { data, error } = await supabase
        .from('user_books')
        .insert({ user_id: userId, book_id, status })
        .select('id, book_id, status')
        .single()

    if (error) return databaseWriteError(error);

    return NextResponse.json(data, { status: 201 });
}
