import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUserStore } from '../store/userStore'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()
  const { login } = useUserStore() as { login: (token: string) => void }

  const handleLogin = () => {
    if (!username || !password) {
      alert('Please enter username and password')
      return
    }

    login('mock-token-123456789')
    navigate('/')
  }

  return (
    <div style={{ maxWidth: 400, margin: '50px auto' }}>
      <h1>Login</h1>
      <div>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          style={{ width: '100%', padding: 10, margin: '10px 0' }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          style={{ width: '100%', padding: 10, margin: '10px 0' }}
        />
        <button
          onClick={handleLogin}
          style={{
            width: '100%',
            padding: 12,
            backgroundColor: '#1890ff',
            color: 'white',
            border: 'none',
            borderRadius: 4,
          }}
        >
          Login
        </button>
      </div>
    </div>
  )
}
