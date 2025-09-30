import React from 'react'
import StudySessionCard from './StudySessionCard.jsx'

export default function PlannerBoard({sessions, onMove}){
  return (
    <section className="card" aria-label="Planner board">
      <h2>Weekly Planner (TODO: implement drag & drop)</h2>
      <p style={{color:'var(--muted)'}}>This is a simplified grid preview. Implement dnd-kit or react-beautiful-dnd to support drag & drop.</p>
      <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:8,marginTop:8}}>
        {/* TODO: render sessions per day */}
        {Array.from({length:7}).map((_,i)=> <div key={i} style={{minHeight:120,background:'#fff',padding:6,borderRadius:6}}><strong>Day {i+1}</strong></div>)}
      </div>
    </section>
  )
}
