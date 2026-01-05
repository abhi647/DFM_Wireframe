'use client'

import { createContext, useContext, ReactNode } from 'react'
import { mockUser } from '@/lib/data'

interface User {
  id: string
  name: string
  email: string
  role: string
  avatarUrl?: string
}

interface UserContextType {
  user: User
  logout: () => void
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: ReactNode }) {
  const handleLogout = () => {
    console.log('Logout clicked - stub for now')
    // In real implementation: clear auth tokens, redirect to login
  }

  // Convert null to undefined for avatarUrl
  const user: User = {
    ...mockUser,
    avatarUrl: mockUser.avatarUrl ?? undefined,
  } as User

  return (
    <UserContext.Provider value={{ user, logout: handleLogout }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within UserProvider')
  }
  return context
}
