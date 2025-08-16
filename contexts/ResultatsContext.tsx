'use client'
import React, { createContext, useEffect, useState } from 'react';
export const ResultatsContext = createContext<any>(null);
export const ResultatsProvider = ({ children }:{children:React.ReactNode}) => {
  const [tables, setTables] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const fetchTables = async()=>{ const r = await fetch('/api/tables', { cache:'no-store' }); setTables(await r.json()); setLoading(false); }
  useEffect(()=>{ fetchTables(); }, []);
  const addTables = async (newTables:any[])=>{ for(const t of newTables){ await fetch('/api/tables', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(t) }) } await fetchTables(); }
  const removeTable = async(id:string)=>{ await fetch(`/api/tables/${id}`, { method:'DELETE' }); await fetchTables(); }
  const resetTables = async()=>{ await fetch('/api/tables', { method:'DELETE' }); await fetchTables(); }
  return (<ResultatsContext.Provider value={{ tables, addTables, removeTable, resetTables, loading }}>{children}</ResultatsContext.Provider>)
}
