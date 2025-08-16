# ts-website-test-VIII (fixed) — Next.js + Supabase + Vercel

Ce pack inclut TypeScript et les types React pour éviter l’erreur Vercel :
> install typescript and @types/react ...

## Déploiement
1) Pousse ce repo sur GitHub `timber13/ts-website-test-VIII`
2) Vercel → Import Project
3) Variables d’env :
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
   - SUPABASE_SERVICE_ROLE_KEY
   - (opt) SUPABASE_BUCKET_PHOTOS=photos
   - (opt) SUPABASE_BUCKET_RESULTS=results
4) Deploy

## Local
```bash
npm i
cp .env.example .env   # renseigne tes clés Supabase
npm run dev            # http://localhost:3000
```
