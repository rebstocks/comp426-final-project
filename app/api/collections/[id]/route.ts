import { NextResponse } from 'next/server';
import { getAuthedClient } from '@/lib/supabase/api';

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;

    const ctx = await getAuthedClient();

    if ('error' in ctx) {
        return ctx.error;
    }
    const { supabase, userId } = ctx;

    const { data, error } = await supabase
        .from('collections')
        .delete()
        .eq('id', id)
        .eq('user_id', userId)
        .select('id')
    
    if (error) {
        return NextResponse.json({ error: error.message }, {status: 400});
    }

    if (!data?.length) {
        return NextResponse.json({ error: 'Not Found'}, { status: 404 })
    }

    return NextResponse.json({ message: "collection was successfully deleted"});
}