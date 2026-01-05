'use client'

import { AppShell, NavigationItem } from '@/components/shell'
import { useUser } from '@/components/UserProvider'
import { usePathname, useRouter } from 'next/navigation'
import { FloatingThemeToggle } from './FloatingThemeToggle'

interface DashboardShellProps {
  children: React.ReactNode
}

export function DashboardShell({ children }: DashboardShellProps) {
  const { user, logout } = useUser()
  const pathname = usePathname()
  const router = useRouter()

  const navigationItems: NavigationItem[] = [
    {
      label: 'Overview',
      href: '/',
      isActive: pathname === '/',
    },
    {
      label: 'Plant Performance',
      href: '/plant-performance',
      isActive: pathname === '/plant-performance',
    },
    {
      label: 'CFA Performance',
      href: '/cfa-performance',
      isActive: pathname === '/cfa-performance',
    },
    {
      label: 'Payment Performance',
      href: '/payment-performance',
      isActive: pathname === '/payment-performance',
    },
  ]

  const handleNavigate = (href: string) => {
    router.push(href)
  }

  const handleExportPDF = () => {
    console.log('Export PDF clicked - stub for now')
    // In real implementation: trigger PDF generation
  }

  return (
    <>
      <AppShell
        navigationItems={navigationItems}
        user={user}
        onNavigate={handleNavigate}
        onLogout={logout}
        onExportPDF={handleExportPDF}
      >
        {children}
      </AppShell>
      <FloatingThemeToggle />
    </>
  )
}
