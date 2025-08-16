import { NextResponse } from 'next/server'
import { supabaseAdmin } from '../../../lib/supabaseAdmin'
import { ensureBucket } from '../../../lib/ensureBuckets'
import { randomUUID } from 'crypto'
export const runtime = 'nodejs'
const BUCKET = process.env.SUPABASE_BUCKET_PHOTOS || 'photos'
export async function GET() {
  await ensureBucket(BUCKET)
  const { data, error } = await supabaseAdmin.storage.from(BUCKET).list('', { limit:100, sortBy:{ column:'created_at', order:'desc' } })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  const out = (data || []).filter((f:any)=>!f.name.startsWith('.')).map((f:any) => {
    const { data:pub } = supabaseAdmin.storage.from(BUCKET).getPublicUrl(f.name); return { id: f.name, url: pub.publicUrl }
  })
  return NextResponse.json(out)
}
export async function POST(req: Request) {
  await ensureBucket(BUCKET)
  const form = await req.formData(); const files = form.getAll('files') as File[]; const urls:string[] = []
  for (const file of files) {
    const arrayBuffer = await file.arrayBuffer()
    const ext = (file.name.split('.').pop() || 'bin').toLowerCase()
    const path = `${new Date().toISOString().replace(/[:.]/g,'-')}-${randomUUID()}.${ext}`
    const { error } = await supabaseAdmin.storage.from(BUCKET).upload(path, Buffer.from(arrayBuffer), { contentType: file.type || 'application/octet-stream', upsert: false })
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    const { data:pub } = supabaseAdmin.storage.from(BUCKET).getPublicUrl(path); urls.push(pub.publicUrl)
  }
  return NextResponse.json({ uploaded: urls.length, urls })
}
