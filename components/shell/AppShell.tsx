import React from 'react'
import { MainNav } from './MainNav'
import { UserMenu } from './UserMenu'
import { FileDown } from 'lucide-react'

export interface NavigationItem {
  label: string
  href: string
  isActive?: boolean
}

export interface User {
  name: string
  email?: string
  avatarUrl?: string
}

export interface AppShellProps {
  children: React.ReactNode
  navigationItems: NavigationItem[]
  user?: User
  onNavigate?: (href: string) => void
  onLogout?: () => void
  onExportPDF?: () => void
}

export function AppShell({
  children,
  navigationItems,
  user,
  onNavigate,
  onLogout,
  onExportPDF,
}: AppShellProps) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="flex items-center justify-between px-6 h-16">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              DFM CEO Dashboard
            </h1>

            {/* Desktop Navigation */}
            <MainNav
              items={navigationItems}
              onNavigate={onNavigate}
              className="hidden md:flex"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* PDF Export Button */}
            <button
              onClick={onExportPDF}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
            >
              <FileDown className="w-4 h-4" />
              <span className="hidden sm:inline">Export PDF</span>
            </button>

            {/* User Menu */}
            {user && <UserMenu user={user} onLogout={onLogout} />}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800">
          <MainNav
            items={navigationItems}
            onNavigate={onNavigate}
            className="flex overflow-x-auto"
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full mx-auto">
        {children}
      </main>
    </div>
  )
}
