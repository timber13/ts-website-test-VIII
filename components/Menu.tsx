'use client'
export default function Menu({activeTab, setActiveTab}:{activeTab:string; setActiveTab:(v:any)=>void}){
  const Tab = ({id, children}:{id:string; children:any}) => (
    <button className={activeTab===id?'active':''} onClick={()=>setActiveTab(id)}>{children}</button>
  )
  return (<nav><Tab id="resultats">Résultats</Tab><Tab id="classement">Classement</Tab><Tab id="photos">Photos</Tab></nav>)
}
