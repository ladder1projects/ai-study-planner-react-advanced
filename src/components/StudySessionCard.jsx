import React from 'react'
export default function StudySessionCard({session}){
  return (
    <article className="card" tabIndex="0" aria-label={session.title}>
      <h4>{session.title}</h4>
      <div style={{color:'var(--muted)'}}>{session.subject} • {session.durationMins} mins</div>
      <p style={{marginTop:6}}>{session.notes || 'No notes'}</p>
      {/* TODO: make draggable and show controls (edit/delete/mark done) */}
    </article>
  )
}
