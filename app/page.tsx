'use client'
import React, { useState } from 'react';
import Resultats from '../components/Resultats';
import Classement from '../components/Classement';
import Photos from '../components/Photos';
import Menu from '../components/Menu';
import { ResultatsProvider } from '../contexts/ResultatsContext';

export default function Page(){
  const [tab, setTab] = useState<'resultats'|'classement'|'photos'>('resultats');
  return (
    <ResultatsProvider>
      <div className="container">
        <Menu activeTab={tab} setActiveTab={setTab} />
        {tab==='resultats' && <Resultats/>}
        {tab==='classement' && <Classement/>}
        {tab==='photos' && <Photos/>}
      </div>
    </ResultatsProvider>
  )
}
