import React, {useContext} from 'react'
import PlannerBoard from '../components/PlannerBoard.jsx'
import AIControls from '../components/AIControls.jsx'
import ActivityFeed from '../components/ActivityFeed.jsx'
import { StudyContext } from '../context/StudyContext.jsx'

export default function PlannerPage(){
  const {sessions,activities} = useContext(StudyContext)
  return (
    <div className="main-grid">
      <aside className="card">
        <AIControls />
        <ActivityFeed items={activities} />
      </aside>
      <main>
        <PlannerBoard sessions={sessions} />
      </main>
    </div>
  )
}
