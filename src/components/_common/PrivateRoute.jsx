import { useState, useEffect } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { verifyToken } from '../../js/apis/auth'

export default function PrivateRoute() {
  const [status, setStatus] = useState('loading') // 'loading' | 'auth' | 'unauth'

  useEffect(() => {
    verifyToken()
      .then(() => setStatus('auth'))
      .catch(() => setStatus('unauth'))
  }, [])

  if (status === 'loading') return null
  if (status === 'unauth') return <Navigate to="/login" replace />
  return <Outlet />
}
