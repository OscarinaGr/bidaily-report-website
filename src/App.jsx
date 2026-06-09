import { useEffect, useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { Routes, Route } from 'react-router-dom'
import { Link } from 'react-router-dom'

import './App.css'
import supabase from './lib/supabaseClient.js'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ReportsManager from './pages/ReportsManager.jsx'
import Calendar from './pages/Calendar.jsx'
import Socials from './pages/Socials.jsx'
import Profile from './pages/Profile.jsx'

function App() {
  const [user, setUser] = useState(null)
  
  useEffect(() => {
    async function loadUser() {
      const {
        data: { user }
      } = await supabase.auth.getUser()

      setUser(user)
    }

    loadUser()
  }, [])

  if(!user) {
    return <Login />
  }

  return (
    <BrowserRouter>
      <div className="navigation-bar">
        <Link className="navigation-link" to="/">Dashboard</Link>
        <Link className="navigation-link" to="/reports">Reports Manager</Link>
        <Link className="navigation-link" to="/calendar">Calendar</Link>
        <Link className="navigation-link" to="/socials">Socials</Link>
        <Link className="navigation-link" to="/profile">Profile</Link>
      </div>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="reports" element={<ReportsManager />} />
        <Route path="calendar" element={<Calendar />} />
        <Route path="socials" element={<Socials />} />
        <Route path="profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
