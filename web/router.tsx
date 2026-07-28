import { type ReactElement, lazy } from 'react'
import { createHashRouter, Navigate, RouterProvider } from 'react-router-dom'
import { useUserStore } from './store/userStore'
// import Home from './pages/Home'
// import About from './pages/about'
// import Login from './pages/Login'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Login = lazy(() => import('./pages/Login'))

function ProtectedRoute({ children }: { children: ReactElement }) {
  const { isLogin } = useUserStore() as { isLogin: boolean }

  if (!isLogin) {
    return <Navigate to="/login" replace />
  }

  return children
}

const router = createHashRouter([
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <Home />
      </ProtectedRoute>
    ),
  },
  {
    path: '/about',
    element: (
      <ProtectedRoute>
        <About />
      </ProtectedRoute>
    ),
  },
  {
    path: '/login',
    element: <Login />,
  },
])

export default function AppRouter() {
  return <RouterProvider router={router} />
}
