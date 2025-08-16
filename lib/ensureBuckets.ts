import { supabaseAdmin } from './supabaseAdmin'
export async function ensureBucket(name: string) {
  const { data: buckets } = await supabaseAdmin.storage.listBuckets()
  const exists = buckets?.some(b => b.name === name)
  if (!exists) await supabaseAdmin.storage.createBucket(name, { public: true })
}
