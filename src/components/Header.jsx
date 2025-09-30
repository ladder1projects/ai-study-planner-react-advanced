import React from 'react'
import { Link } from 'react-router-dom'
export default function Header(){
  return (
    <header className="header" role="banner">
      <div style={{display:'flex',alignItems:'center',gap:'1rem'}}>
        <h1 style={{margin:0}}>AI Study Planner</h1>
        <nav aria-label="Main">
          <Link to="/planner" style={{marginRight:8}}>Planner</Link>
          <Link to="/calendar" style={{marginRight:8}}>Calendar</Link>
          <Link to="/settings">Settings</Link>
        </nav>
      </div>
      <div>
        {/* TODO: show user avatar / auth state */}
        <button className="button" onClick={()=> alert('TODO: open AI generate modal')}>Generate plan (AI)</button>
      </div>
    </header>
  )
}
