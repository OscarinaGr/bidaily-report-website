import { useEffect, useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { Routes, Route } from 'react-router-dom'
import { Link } from 'react-router-dom'

import './App.css'
import supabase from './lib/supabaseClient.js'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import AddReport from './pages/AddReport.jsx'
import History from './pages/History.jsx'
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
        <Link className="navigation-link" to="/add">Add Report</Link>
        <Link className="navigation-link" to="/history">History</Link>
        <Link className="navigation-link" to="/profile">Profile</Link>
      </div>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="add" element={<AddReport />} />
        <Route path="history" element={<History />} />
        <Route path="profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
