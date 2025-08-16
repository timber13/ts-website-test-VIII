'use client'
import React, { useContext, useMemo, useState } from 'react';
import { ResultatsContext } from '../contexts/ResultatsContext';
export default function Classement(){
  const { tables } = useContext(ResultatsContext);
  const [selectedTeam, setSelectedTeam] = useState<string|null>(null);
  const allMatches = useMemo(()=> tables.flatMap((t:any)=> t.data || []), [tables]);
  const classement = useMemo(()=>{
    const teams:Record<string, any> = {};
    allMatches.forEach(({team_1, score_1, score_2, team_2}:any)=>{
      const s1 = Number(score_1); const s2 = Number(score_2);
      if(!team_1 || !team_2 || isNaN(s1) || isNaN(s2)) return;
      const ensure = (k:string)=> teams[k] || (teams[k] = { points:0, played:0, won:0, drawn:0, lost:0, goalsFor:0, goalsAgainst:0, goalDiff:0 });
      ensure(team_1); ensure(team_2);
      teams[team_1].played++; teams[team_2].played++;
      teams[team_1].goalsFor+=s1; teams[team_1].goalsAgainst+=s2;
      teams[team_2].goalsFor+=s2; teams[team_2].goalsAgainst+=s1;
      teams[team_1].goalDiff = teams[team_1].goalsFor - teams[team_1].goalsAgainst;
      teams[team_2].goalDiff = teams[team_2].goalsFor - teams[team_2].goalsAgainst;
      if(s1>s2){ teams[team_1].points+=3; teams[team_1].won++; teams[team_2].lost++; }
      else if(s2>s1){ teams[team_2].points+=3; teams[team_2].won++; teams[team_1].lost++; }
      else { teams[team_1].points++; teams[team_2].points++; teams[team_1].drawn++; teams[team_2].drawn++; }
    });
    return Object.entries(teams).map(([team,stats])=>({team, ...stats}))
      .sort((a:any,b:any)=> b.points - a.points || b.goalDiff - a.goalDiff || b.goalsFor - a.goalsFor);
  }, [allMatches]);
  const matchesTeam = selectedTeam ? allMatches.filter((m:any)=> m.team_1===selectedTeam || m.team_2===selectedTeam) : [];
  return (<div className="container card">
    <h2 style={{color:'#c00', textAlign:'center'}}>Standings</h2>
    {classement.length===0 ? <p style={{textAlign:'center'}}>Aucun résultat disponible.</p> : (
      <table><thead><tr><th>#</th><th>Teams</th><th>Pts</th><th>P</th><th>W</th><th>D</th><th>L</th><th>TF</th><th>TA</th><th>TD</th></tr></thead>
        <tbody>{classement.map((team:any, idx:number)=> (
          <tr key={team.team} onClick={()=> setSelectedTeam(team.team)} style={{cursor:'pointer'}}>
            <td>{idx+1}</td><td style={{textAlign:'left', fontWeight:600, color:'#8B0000'}}>{team.team}</td>
            <td>{team.points}</td><td>{team.played}</td><td>{team.won}</td><td>{team.drawn}</td><td>{team.lost}</td>
            <td>{team.goalsFor}</td><td>{team.goalsAgainst}</td><td>{team.goalDiff}</td>
          </tr>
        ))}</tbody></table>
    )}
    {selectedTeam && (<div className="card" style={{marginTop:20}}>
      <h3 style={{color:'#c00'}}>Matchs de {selectedTeam}</h3>
      <button className="btn" style={{marginBottom:10}} onClick={()=> setSelectedTeam(null)}>Fermer</button>
      <table><thead><tr><th>Lieu</th><th>Heure</th><th>Équipe 1</th><th>Score</th><th>Équipe 2</th></tr></thead>
        <tbody>{matchesTeam.map((m:any,i:number)=>{
          const s1 = Number(m.score_1); const s2 = Number(m.score_2);
          const t1 = !isNaN(s1)&&!isNaN(s2)&&s1>s2; const t2 = !isNaN(s1)&&!isNaN(s2)&&s2>s1;
          return (<tr key={i}>
            <td>{m.lieu||''}</td><td>{m.time}</td>
            <td style={{textAlign:'left', fontWeight:t1?700:400}}>{m.team_1}</td>
            <td><span style={{fontWeight:t1?700:400}}>{m.score_1}</span> - <span style={{fontWeight:t2?700:400}}>{m.score_2}</span></td>
            <td style={{textAlign:'left', fontWeight:t2?700:400}}>{m.team_2}</td>
          </tr>)
        })}</tbody></table>
    </div>)}
  </div>)
}
