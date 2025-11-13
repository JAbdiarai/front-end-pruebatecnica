import { Navigate, Outlet } from 'react-router-dom'
import { auth } from '../store/auth'

export default function ProtectedRoute() {
  if (!auth.isLoggedIn()) return <Navigate to="/login" replace />
  return <Outlet />
}
