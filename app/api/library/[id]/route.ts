import { NextResponse } from 'next/server';
import {
    databaseWriteError,
    getAuthedClient,
    isReadingStatus,
    isRecordId,
    readJsonObject,
} from '@/lib/supabase/api';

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
    if (!isRecordId(id)) {
        return NextResponse.json({ error: 'Invalid library ID' }, { status: 400 });
    }

    const body = await readJsonObject(request);
    if (!body) {
        return NextResponse.json({ error: 'Expected a JSON object' }, { status: 400 });
    }

    const { status, rating, review, collection_id } = body;
    const updates = Object.fromEntries(
        Object.entries({ status, rating, review, collection_id })
            .filter(([, value]) => value !== undefined),
    );
    if (Object.keys(updates).length === 0) {
        return NextResponse.json({ error: 'No fields to update' }, { status: 400 });
    }
    if (status !== undefined && !isReadingStatus(status)) {
        return NextResponse.json({ error: 'Invalid reading status' }, { status: 400 });
    }
    if (rating !== undefined && rating !== null &&
        (typeof rating !== 'number' || !Number.isInteger(rating) || rating < 1 || rating > 5)) {
        return NextResponse.json({ error: 'Rating must be an integer from 1 to 5 or null' }, { status: 400 });
    }
    if (review !== undefined && review !== null && typeof review !== 'string') {
        return NextResponse.json({ error: 'Review must be a string or null' }, { status: 400 });
    }

    if (collection_id !== undefined && collection_id !== null) {
        if (!isRecordId(collection_id)) {
            return NextResponse.json({ error: 'Invalid collection ID' }, { status: 400 });
        }
        const { data: col, error } = await supabase
            .from('collections')
            .select('id')
            .eq('id', collection_id)
            .eq('user_id', userId)
            .maybeSingle();
        if (error) return databaseWriteError(error);
        if (!col) {
            return NextResponse.json({ error: 'invalid collection' }, { status: 400 });
        }
    }

    const { data, error } = await supabase
        .from('user_books')
        .update(updates)
        .eq('id', id)
        .eq('user_id', userId)
        .select('id')
    if (error) return databaseWriteError(error);

    if (!data?.length) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json({ message: 'Book updated' })

}

export async function DELETE(
    _request: Request,
    { params }: { params: Promise<{ id: string }>}
) {
    const { id } = await params
    const ctx = await getAuthedClient();

    if ('error' in ctx) {
        return ctx.error;
    }

    const { supabase, userId } = ctx;
    if (!isRecordId(id)) {
        return NextResponse.json({ error: 'Invalid library ID' }, { status: 400 });
    }

    const { data, error } = await supabase
        .from('user_books')
        .delete()
        .eq('id', id)
        .eq('user_id', userId)
        .select('id')

    if (error) return databaseWriteError(error);
    if (!data?.length) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ message: 'Book deleted' });
}
