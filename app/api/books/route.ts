import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function GET(request: Request) {
    const supabase = await createSupabaseServerClient();

    if (!supabase) return NextResponse.json({ error: 'Supabase is not configured'});

    const search = new URL(request.url).searchParams.get('search')?.trim();
    let query = supabase.from('books').select('id, title, author, cover_url').order('title');

    if (search) {
        const s = search.replace(/[,()%]/g, '');
        query = query.or(`title.ilike.%${s}%,author.ilike.%${s}%`);
    }

    const { data, error } = await query;
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ books: data });

}
