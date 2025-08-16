import { NextResponse } from 'next/server'
import { supabaseAdmin } from '../../../lib/supabaseAdmin'
import { ensureBucket } from '../../../lib/ensureBuckets'
import { randomUUID } from 'crypto'
export const runtime = 'nodejs'
const BUCKET = process.env.SUPABASE_BUCKET_RESULTS || 'results'
export async function GET() {
  await ensureBucket(BUCKET)
  const { data, error } = await supabaseAdmin.storage.from(BUCKET).list('', { limit:100, sortBy:{ column:'name', order:'desc' } })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  const items:any[] = []
  for (const f of (data || [])) {
    if (!f.name.endsWith('.json')) continue
    const { data: file, error: e2 } = await supabaseAdmin.storage.from(BUCKET).download(f.name)
    if (e2) continue
    try { const txt = await file.text(); const json = JSON.parse(txt); items.push(json) } catch {}
  }
  items.sort((a:any,b:any)=> (new Date(b.created_at).getTime() - new Date(a.created_at).getTime()))
  return NextResponse.json(items)
}
export async function POST(req: Request) {
  await ensureBucket(BUCKET)
  const body = await req.json()
  const id = randomUUID()
  const payload = { id, title: body?.title || 'Untitled', data: Array.isArray(body?.data) ? body.data : [], created_at: new Date().toISOString() }
  const path = `${id}.json`
  const { error } = await supabaseAdmin.storage.from(BUCKET).upload(path, JSON.stringify(payload, null, 2), { contentType: 'application/json', upsert: false })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ id, ok: true })
}
export async function DELETE() {
  await ensureBucket(BUCKET)
  const { data, error } = await supabaseAdmin.storage.from(BUCKET).list('')
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  const names = (data||[]).map((f:any)=> f.name)
  if (names.length) await supabaseAdmin.storage.from(BUCKET).remove(names)
  return NextResponse.json({ ok: true })
}
