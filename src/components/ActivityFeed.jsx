import React from 'react'
export default function ActivityFeed({items}){
  return (
    <div className="card">
      <h4>Activity</h4>
      <ul>
        { (items||[]).map((it,i)=> <li key={i}>{it}</li>) }
      </ul>
    </div>
  )
}
