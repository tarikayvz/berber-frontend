import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'
import type { Role } from '../features/auth/types'
export function RequireRole({ role, passwordPage = false }: { role: Role; passwordPage?: boolean }) {
  const user = useAuthStore((s) => s.user)
  const tokens = useAuthStore((s) => s.tokens)
  if (!user || !tokens) return <Navigate to="/giris" replace />
  if (user.role !== role) return <Navigate to="/yetkisiz" replace />
  if (user.role === 'EMPLOYEE' && tokens.passwordChangeRequired && !passwordPage) return <Navigate to="/sifre-degistir" replace />
  return <Outlet />
}
