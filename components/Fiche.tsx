'use client'
export default function Fiche({ match, onClose }:{match:any; onClose:()=>void}){
  if(!match) return null;
  return (<div className="modal"><div className="card" style={{width:'min(800px,95vw)'}}>
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',borderBottom:'6px solid #c00',paddingBottom:8}}>
      <h3 style={{margin:0}}>Fiche de match</h3><img src="https://i.imgur.com/zh3SwPw.png" alt="TS" style={{height:48}}/>
    </div>
    <div style={{marginTop:12}}><div><b>Lieu:</b> {match.lieu||'-'}</div><div><b>Heure:</b> {match.time||'-'}</div><div><b>Arbitres:</b> {match.arbitres||'-'}</div></div>
    <div style={{display:'grid',gridTemplateColumns:'1fr auto 1fr',gap:10,marginTop:16,alignItems:'center'}}>
      <div style={{textAlign:'right',fontWeight:700}}>{match.team_1}</div>
      <div style={{fontSize:22}}><b>{match.score_1}</b> - <b>{match.score_2}</b></div>
      <div style={{textAlign:'left',fontWeight:700}}>{match.team_2}</div>
    </div>
    <div style={{borderTop:'6px solid #c00',marginTop:12,paddingTop:8,display:'flex',justifyContent:'flex-end'}}>
      <button className="btn gray" onClick={onClose}>Fermer</button>
    </div>
  </div></div>)
}
