import React, {useContext} from 'react'
import { StudyContext } from '../context/StudyContext.jsx'
export default function CalendarSyncPanel(){
  const {syncToCalendar} = useContext(StudyContext)
  return (
    <div className="card">
      <h3>Calendar Sync</h3>
      <p style={{color:'var(--muted)'}}>TODO: implement Google OAuth flow and server proxy. This button calls a mock sync.</p>
      <button className="button" onClick={()=> syncToCalendar()}>Sync approved sessions (mock)</button>
    </div>
  )
}
