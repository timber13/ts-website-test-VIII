import { NextResponse } from 'next/server'
import { supabaseAdmin } from '../../../../lib/supabaseAdmin'
export const runtime = 'nodejs'
const BUCKET = process.env.SUPABASE_BUCKET_RESULTS || 'results'
export async function DELETE(_: Request, { params }:{ params: { id: string }}) {
  const id = params.id; const path = `${id}.json`
  const { error } = await supabaseAdmin.storage.from(BUCKET).remove([path])
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true })
}
