import React from 'react'
import CalendarSyncPanel from '../components/CalendarSyncPanel.jsx'
export default function CalendarPage(){
  return (
    <main>
      <h2>Calendar</h2>
      <CalendarSyncPanel />
      <p>TODO: show synced events and conflict resolution UI.</p>
    </main>
  )
}
