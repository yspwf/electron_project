import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUserStore } from '../store/userStore'
import { Link } from 'react-router-dom';

type UserInfo = {
  name: string
  role: string
}

export default function Home() {
  const navigate = useNavigate()
  const { logout } = useUserStore() as { logout: () => void }
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null)
  const [loading, setLoading] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const fetchUserInfo = async () => {
    setLoading(true)
    try {
      setUserInfo({
        name: 'Demo User',
        role: 'admin',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Home</h1>
      <p>You are logged in.</p>

      <Link to='/about'>about</Link>

      <button onClick={handleLogout} style={{ border: '1px solid red' }}>
        Logout
      </button>

      <div style={{ margin: '20px 0', padding: 10, border: '1px solid #eee' }}>
        <p>Random sentence: Welcome to the home page.</p>
      </div>

      <div>
        <p>User info:</p>
        <button onClick={fetchUserInfo} disabled={loading}>
          {loading ? 'Loading...' : 'Get user info'}
        </button>

        {userInfo && <pre>{JSON.stringify(userInfo, null, 2)}</pre>}
      </div>
    </div>
  )
}
