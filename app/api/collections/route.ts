import { NextResponse } from "next/server";
import { getAuthedClient } from "@/lib/supabase/api";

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
    
    const { name } = await request.json()

    if (!name?.trim()) {
        return NextResponse.json({error: 'Name needed'})
    }

    const { data, error } = await supabase
        .from('collections')
        .insert({ user_id: userId, name: name.trim() })
        .select('id, name')
        .single()

    if (error) return NextResponse.json({ error: error.message}, {status: 400});

    return NextResponse.json(data, {status: 201});
}