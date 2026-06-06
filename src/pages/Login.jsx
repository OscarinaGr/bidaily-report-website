import { useState } from 'react'
import supabase from '../lib/supabaseClient.js'
import './Login.css'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function handleLogin() {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) {
      alert(error.message)
    }
  }

  async function handleRegister() {
    const { error } = await supabase.auth.signUp({
      email,
      password
    })

    if (error) {
      alert(error.message)
    }
  }

  return (
    <div className='page-div'>
      <h1>Login</h1>

      <input
        className="input"
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className='input'
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      
      <div className='buttons-div'>
        <button className='submit-button' onClick={handleLogin}>
          Login
        </button>
        <button className='submit-button' onClick={handleRegister}>
          Register
        </button>
      </div>
    </div>
  )
}