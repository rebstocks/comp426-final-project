import { NextResponse } from "next/server";
import { databaseWriteError, getAuthedClient, readJsonObject } from "@/lib/supabase/api";

export async function GET() {
    const ctx = await getAuthedClient();
    if ('error' in ctx) {
        return ctx.error;
    }

    const { supabase, userId } = ctx;

    const { data, error } = await supabase
        .from('collections')
        .select('id, name')
        .eq('user_id', userId)

    if (error) {
        return NextResponse.json({ error: error.message }, {status: 500});
    }
    return NextResponse.json({collections: data});
}

export async function POST(request: Request) {
    const ctx = await getAuthedClient();

    if ('error' in ctx) {
        return ctx.error;
    }

    const { supabase, userId } = ctx;

    const body = await readJsonObject(request);
    if (!body) {
        return NextResponse.json({ error: 'Expected a JSON object' }, { status: 400 });
    }

    const { name } = body;
    if (typeof name !== 'string' || !name.trim()) {
        return NextResponse.json({ error: 'Name needed' }, { status: 400 });
    }

    const { data, error } = await supabase
        .from('collections')
        .insert({ user_id: userId, name: name.trim() })
        .select('id, name')
        .single()

    if (error) return databaseWriteError(error);

    return NextResponse.json(data, {status: 201});
}
