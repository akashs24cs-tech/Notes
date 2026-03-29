'use client'

import { useState } from 'react'
import { AuthPage } from '@/components/auth-page'
import { AppLayout } from '@/components/app-layout'

export default function Page() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  if (!isAuthenticated) {
    return <AuthPage onAuthSuccess={() => setIsAuthenticated(true)} />
  }

  return <AppLayout />
}
