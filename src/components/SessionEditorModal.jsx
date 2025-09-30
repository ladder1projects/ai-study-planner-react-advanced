import React, {useState} from 'react'
export default function SessionEditorModal({session, onSave, onClose}){
  const [title, setTitle] = useState(session?.title || '')
  const [duration, setDuration] = useState(session?.durationMins || 60)
  return (
    <div className="card" role="dialog" aria-modal="true" style={{position:'fixed',left:'50%',top:'50%',transform:'translate(-50%,-50%)',zIndex:999,width:400}}>
      <h3>Edit Session (TODO)</h3>
      <label>Title<input value={title} onChange={e=>setTitle(e.target.value)} /></label>
      <label>Duration (mins)<input type="number" value={duration} onChange={e=>setDuration(Number(e.target.value))} /></label>
      <div style={{marginTop:8}}>
        <button className="button" onClick={()=>{ onSave && onSave({...session,title,durationMins:duration}); onClose && onClose(); }}>Save</button>
        <button style={{marginLeft:8}} onClick={onClose}>Cancel</button>
      </div>
    </div>
  )
}
