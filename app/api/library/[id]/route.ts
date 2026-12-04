import { NextResponse } from 'next/server';
import { getAuthedClient } from '@/lib/supabase/api';

export async function PATCH(
    request: Request,
    { params }: {params: Promise<{ id: string}> }
) {
    const { id } = await params;
    const ctx = await getAuthedClient();

    if ('error' in ctx) {
        return ctx.error;
    }
    const { supabase, userId } = ctx;
    const body = await request.json()
    const updates: Record<string, unknown> = {}

    for (const key of ['status', 'rating', 'review', 'collection_id']) {
        if (key in body) updates[key] = body[key]
    }

    if (Object.keys(updates).length === 0) {
        return NextResponse.json({ error: 'No fields to update'});
    }

    if (updates.collection_id) {
        const { data: col } = await supabase
            .from('collections')
            .select('id')
            .eq('id', updates.collection_id as string)
            .eq('user_id', userId)
            .maybeSingle()
        if (!col) {
            return NextResponse.json({error: "invalid collection"}, {status: 400})
        }
    }

    const { data, error } = await supabase
        .from('user_books')
        .update(updates)
        .eq('id', id)
        .eq('user_id', userId)
        .select('id')
    if (error) return NextResponse.json({ error: error.message }, { status: 400 })

    if (!data?.length) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json({ message: 'Book updated' })

}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }>}
) {
    const { id } = await params
    const ctx = await getAuthedClient();

    if ('error' in ctx) {
        return ctx.error;
    }

    const { supabase, userId } = ctx;

    const { data, error } = await supabase
        .from('user_books')
        .delete()
        .eq('id', id)
        .eq('user_id', userId)
        .select('id')
        
    if (error) {
        return NextResponse.json({ error: error.message})
    }
    if (!data?.length) return NextResponse.json({ error: 'Not found'}, { status: 404})
}