import { useState, useEffect } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import AppShellSkeleton from './AppShellSkeleton'
import { verifyToken } from '../../js/apis/auth'

export default function PrivateRoute() {
  const [status, setStatus] = useState('loading')
  const [attempt, setAttempt] = useState(0)
  const location = useLocation()

  useEffect(() => {
    verifyToken()
      .then(() => setStatus('auth'))
      .catch(() => setStatus('unauth'))
  }, [])

  if (status === 'loading') return <AppShellSkeleton pathname={location.pathname} label='로그인 상태를 확인하는 중' />
  if (status === 'unauth') return <Navigate to="/login" replace />
  return <Outlet />
}
