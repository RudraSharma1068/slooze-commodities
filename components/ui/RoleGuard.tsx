'use client'
import { useAuth } from '@/context/AuthContext'
import { Role } from '@/types'

interface RoleGuardProps {
  children: React.ReactNode
  roles: Role[]
  fallback?: React.ReactNode
}

export default function RoleGuard({ children, roles, fallback = null }: RoleGuardProps) {
  const { user } = useAuth()
  if (!user || !roles.includes(user.role)) return <>{fallback}</>
  return <>{children}</>
}