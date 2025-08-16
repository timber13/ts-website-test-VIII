'use client'
import React, { useEffect, useRef, useState } from 'react';
export default function Photos(){
  const [photos, setPhotos] = useState<any[]>([]);
  const fileRef = useRef<HTMLInputElement|null>(null);
  const load = async()=>{ const r = await fetch('/api/photos', { cache:'no-store' }); setPhotos(await r.json()); }
  useEffect(()=>{ load(); }, []);
  const onUpload = async (e:React.ChangeEvent<HTMLInputElement>)=>{
    const files = e.target.files; if(!files || !files.length) return;
    const form = new FormData(); Array.from(files).forEach(f=> form.append('files', f));
    await fetch('/api/photos', { method:'POST', body: form }); await load(); if(fileRef.current) fileRef.current.value='';
  }
  return (<div className="container card">
    <h2 style={{color:'#c00'}}>Galerie Photos</h2>
    <input ref={fileRef} type="file" accept="image/*" multiple onChange={onUpload} style={{display:'none'}}/>
    <button className="btn" onClick={()=> fileRef.current?.click()}>+ Ajouter des photos</button>
    {photos.length===0 ? <p style={{marginTop:12}}>Aucune photo.</p> : (
      <div className="grid" style={{marginTop:16}}>{photos.map((p:any)=> <img key={p.id} src={p.url} className="img" alt="photo"/>)}</div>
    )}
  </div>)
}
