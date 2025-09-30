import React, {createContext, useState} from 'react'
import { generateScheduleMock } from '../ai/clientAdapter.js'
export const StudyContext = createContext(null)

export function StudyProvider({children}){
  const [sessions,setSessions] = useState([])
  const [activities,setActivities] = useState([])

  async function generatePlan({goals,dailyHours}){
    setActivities(prev=>['Generating plan...'].concat(prev))
    try{
      const res = await generateScheduleMock({goals,dailyHours})
      // TODO: validate res schema thoroughly before applying
      setSessions(res.sessions || [])
      setActivities(prev=>['Plan generated (mock)'].concat(prev))
    }catch(e){
      setActivities(prev=>['AI error: '+String(e)].concat(prev))
    }
  }

  function syncToCalendar(){
    // TODO: implement real sync via calendar/api.js and server proxy
    setActivities(prev=>['Sync to calendar (mock)'].concat(prev))
    return Promise.resolve(true)
  }

  return <StudyContext.Provider value={{sessions,generatePlan,syncToCalendar,activities}}>{children}</StudyContext.Provider>
}
