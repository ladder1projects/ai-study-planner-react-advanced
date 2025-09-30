import React, {useState, useContext} from 'react'
import { StudyContext } from '../context/StudyContext.jsx'
export default function AIControls(){
  const {generatePlan} = useContext(StudyContext)
  const [goals, setGoals] = useState('Finish Chapter 4 of Calculus by 2025-10-15')
  const [dailyHours, setDailyHours] = useState(2)
  return (
    <div className="card">
      <h3>AI Controls</h3>
      <label>Goals<textarea value={goals} onChange={e=>setGoals(e.target.value)} style={{width:'100%'}} /></label>
      <label>Daily hours<input type="number" value={dailyHours} onChange={e=>setDailyHours(Number(e.target.value))} /></label>
      <div style={{marginTop:8}}>
        <button className="button" onClick={()=> generatePlan({goals,dailyHours})}>Generate plan (mock)</button>
      </div>
      <p style={{color:'var(--muted)'}}>Note: This starter uses a mock AI adapter. See src/ai for prompt builders and parse logic.</p>
    </div>
  )
}
