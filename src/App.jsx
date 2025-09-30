import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Header from './components/Header.jsx'
import PlannerPage from './pages/planner.jsx'
import CalendarPage from './pages/calendar.jsx'
import SettingsPage from './pages/settings.jsx'
import Home from './pages/index.jsx'
import { StudyProvider } from './context/StudyContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'

export default function App(){
  return (
    <AuthProvider>
      <StudyProvider>
        <div className="container">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/planner" element={<PlannerPage />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </div>
      </StudyProvider>
    </AuthProvider>
  )
}
