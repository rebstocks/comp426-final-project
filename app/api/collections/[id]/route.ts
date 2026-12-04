import { NextResponse } from 'next/server';
import { databaseWriteError, getAuthedClient, isRecordId } from '@/lib/supabase/api';

export async function DELETE(
    _request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;

    const ctx = await getAuthedClient();

    if ('error' in ctx) {
        return ctx.error;
    }
    const { supabase, userId } = ctx;
    if (!isRecordId(id)) {
        return NextResponse.json({ error: 'Invalid collection ID' }, { status: 400 });
    }

    const { data, error } = await supabase
        .from('collections')
        .delete()
        .eq('id', id)
        .eq('user_id', userId)
        .select('id')

    if (error) return databaseWriteError(error);

    if (!data?.length) {
        return NextResponse.json({ error: 'Not Found'}, { status: 404 })
    }

    return NextResponse.json({ message: "collection was successfully deleted"});
}
