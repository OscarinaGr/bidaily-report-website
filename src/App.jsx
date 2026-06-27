import { useEffect, useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { Routes, Route } from 'react-router-dom'
import { Link } from 'react-router-dom'

import './App.css'
import supabase from './lib/supabaseClient.js'

import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'

import EntriesManager from './pages/EntriesManager.jsx'

import ReportsManager from './components/entries-manager/reports/ReportsManager.jsx';
import AddReport from './components/entries-manager/reports/AddReport.jsx';
import EditReport from './components/entries-manager/reports/EditReport.jsx';

import GoalsManager from './components/entries-manager/goals/GoalsManager.jsx';
import AddGoal from './components/entries-manager/goals/AddGoal.jsx'
import EditGoal from './components/entries-manager/goals/EditGoal.jsx'

import History from './pages/History.jsx'

import Group from './pages/Group.jsx'
import { MakeGroup } from './components/group/MakeGroup.jsx'
import { EditGroup } from './components/group/EditGroup.jsx'
import { AddMember } from './components/group/AddMember.jsx'

import { Changelog } from './pages/Changelog.jsx'
import Profile from './pages/Profile.jsx'

import { Analytics } from "@vercel/analytics/react"

function App() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null)
  
  useEffect(() => {
    async function loadUser() {
      const {
        data: { user }
      } = await supabase.auth.getUser();

      setUser(user);
      setLoading(false);
    }

    loadUser();
  }, [])

  if(loading) {
    return(
      <div className="loading-screen">
        <h1>Loading...</h1>
        <p>(Please refresh if you are stuck at this page.)</p>
      </div>
    )
  }

  if(!user) {
    return <Login />
  }

  return (
    <>
    <p>© 2026 Oscarina G</p>
      <BrowserRouter>
        <div className="navigation-bar">
          <Link className="navigation-link" to="/">Dashboard</Link>
          <Link className="navigation-link" to="/entries-manager">Entries Manager</Link>
          <Link className="navigation-link" to="/history">History</Link>
          <Link className="navigation-link" to="/group">Group</Link>
          <Link className="navigation-link" to="/changelog">Changelog</Link>
          <Link className="navigation-link" to="/profile">Profile</Link>
        </div>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          
          <Route path="entries-manager/*" element={<EntriesManager />}>

            <Route path="reports" element={<ReportsManager />} />
            <Route path="reports/add" element={<AddReport />} />
            <Route path="reports/edit/:id" element={<EditReport />} />

            <Route path="goals" element={<GoalsManager />} />
            <Route path="goals/add" element={<AddGoal />} />
            <Route path="goals/edit/:id" element={<EditGoal />} />

          </Route>

          <Route path="history/*" element={<History />} />
          <Route path="group/*" element={<Group />} />
          <Route path="group/add" element={<MakeGroup />} />
          <Route path="group/edit/:id" element={<EditGroup />} />
          <Route path="group/add-member" element={<AddMember />} />

          <Route path="changelog/*" element={<Changelog />} />
          <Route path="profile/*" element={<Profile />} />
        </Routes>
      </BrowserRouter>
      <Analytics />
    </>
  )
}

export default App
