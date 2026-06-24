import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import supabase from '../lib/supabaseClient.js'
import './Login.css'

export default function Login() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function handleLogin() {
    try {
      setLoading(true);
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (error) {
        alert(error.message)
      } else {
        navigate("/", { replace: true })
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister() {
    try {
      setLoading(true);
      const { error } = await supabase.auth.signUp({
        email,
        password
      })

      if (error) {
        alert(error.message)
      } else {
        alert(
          'Register successful!\n\nYou can now login with the same credentials!\n\n- love from dev ❤️'
          // 'Register successful!\n\nPlease check your email for confirmation and click it. After that, you can login with the same credentials!\n\n- love from dev ❤️'
        )
        setEmail('')
        setPassword('')
      }
    } finally {
      setLoading(false)
    }
  }

  if(loading) return <p>Loading...</p>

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