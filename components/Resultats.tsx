'use client'
import React, { useContext, useState } from 'react';
import * as XLSX from 'xlsx';
import { ResultatsContext } from '../contexts/ResultatsContext';
import Fiche from './Fiche';

export default function Resultats(){
  const { tables, addTables, removeTable, resetTables, loading } = useContext(ResultatsContext);
  const [selectedMatch, setSelectedMatch] = useState<any|null>(null);
  const [isReading, setIsReading] = useState(false);

  const handleFile = async (e:React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if(!files || !files.length) return;
    setIsReading(true);
    const promises = Array.from(files).map(file => new Promise<any>((resolve, reject)=>{
      const reader = new FileReader();
      reader.onload = (evt) => {
        try{
          const data = new Uint8Array(evt?.target?.result as ArrayBuffer);
          const workbook = XLSX.read(data, { type: 'array' });
          const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
          const location = (firstSheet as any)['B1'] ? (firstSheet as any)['B1'].v : '';
          const matchData = XLSX.utils.sheet_to_json(firstSheet, { defval: '' });
          const playersByTeam:Record<string, any[]> = {};
          workbook.SheetNames.forEach((name) => {
            if(name === workbook.SheetNames[0]) return;
            const sheet = workbook.Sheets[name];
            const d = XLSX.utils.sheet_to_json(sheet, { header: 1 }) as any[][];
            const header = d[1] || [];
            const idxN = header.findIndex((h:string)=> typeof h === 'string' && h.toLowerCase().includes('numero'));
            const idxNom = header.findIndex((h:string)=> typeof h === 'string' && h.toLowerCase().includes('nom'));
            const idxPrenom = header.findIndex((h:string)=> typeof h === 'string' && h.toLowerCase().includes('prenom'));
            const joueurs = d.slice(2).filter(row => row[idxN] || row[idxNom] || row[idxPrenom]).map(row => ({
              numero: row[idxN] || '', nom: row[idxNom] || '', prenom: row[idxPrenom] || '',
            }));
            playersByTeam[name.trim().toLowerCase()] = joueurs;
          });
          const filteredData = (matchData as any[]).map((row:any)=>{
            let time = '';
            if(row['time'] !== undefined && row['time'] !== null){
              if(typeof row['time'] === 'string'){ time = row['time'].trim(); }
              else if(typeof row['time'] === 'number'){
                const totalMinutes = Math.round(row['time'] * 24 * 60);
                const hh = String(Math.floor(totalMinutes / 60)).padStart(2, '0');
                const mm = String(totalMinutes % 60).padStart(2, '0');
                time = `${hh}:${mm}`;
              }
            }
            const team1 = row['team_1'] || '';
            const team2 = row['team_2'] || '';
            const joueurs_1 = playersByTeam[team1.trim().toLowerCase()] || [];
            const joueurs_2 = playersByTeam[team2.trim().toLowerCase()] || [];
            const arbitres = [row['Ref1'], row['Ref2'], row['Ref3']].filter(Boolean).join(', ');
            return { time, team_1: team1, score_1: row['score_1'] ?? '', score_2: row['score_2'] ?? '', team_2: team2, lieu: location, arbitres, joueurs_1, joueurs_2 };
          });
          resolve({ title: `Swiss Cup ${location}`, data: filteredData });
        }catch(err){ reject(err); }
      };
      reader.readAsArrayBuffer(file);
    }));
    try{ const newTables = await Promise.all(promises); await addTables(newTables); }
    catch(err:any){ alert('Erreur lecture fichiers: ' + err?.message); }
    finally{ setIsReading(false); if(e.target) e.target.value = ''; }
  };

  return (<div className="container">
    <div style={{display:'flex', gap:12, marginBottom:20}}>
      <input type="file" accept=".xlsx,.xls" multiple onChange={handleFile} disabled={isReading} />
      <button className="btn gray" onClick={resetTables}>Réinitialiser les résultats</button>
    </div>
    {loading ? <div className="card">Chargement...</div> : null}
    {tables.map(({ id, title, data }:any, idx:number)=>(
      <div key={id || idx} className="card">
        <div style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
          <h2 style={{color:'#c00', margin:0}}>{title}</h2>
          {id ? <button className="btn" onClick={()=> removeTable(id)}>🗑 Supprimer</button> : null}
        </div>
        <table style={{marginTop:10}}><thead><tr><th>Heure</th><th>Équipe 1</th><th>Score</th><th>Équipe 2</th><th>Fiche</th></tr></thead>
          <tbody>{data.map((row:any, i:number)=>{
            const s1 = Number(row.score_1); const s2 = Number(row.score_2);
            const t1 = !isNaN(s1)&&!isNaN(s2)&&s1>s2; const t2 = !isNaN(s1)&&!isNaN(s2)&&s2>s1;
            return (<tr key={i}>
              <td style={{fontWeight:600}}>{row.time}</td>
              <td style={{textAlign:'left', fontWeight:t1?700:400, color:'#8B0000'}}>{row.team_1}</td>
              <td><span style={{fontWeight:t1?700:400}}>{row.score_1}</span> - <span style={{fontWeight:t2?700:400}}>{row.score_2}</span></td>
              <td style={{textAlign:'left', fontWeight:t2?700:400, color:'#8B0000'}}>{row.team_2}</td>
              <td><button className="btn" onClick={()=> setSelectedMatch({...row})}>Fiche</button></td>
            </tr>)
          })}</tbody></table>
      </div>
    ))}
    {selectedMatch && <Fiche match={selectedMatch} onClose={()=> setSelectedMatch(null)} />}
  </div>)
}
