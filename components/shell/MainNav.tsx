import React from 'react'
import type { NavigationItem } from './AppShell'

export interface MainNavProps {
  items: NavigationItem[]
  onNavigate?: (href: string) => void
  className?: string
}

export function MainNav({ items, onNavigate, className = '' }: MainNavProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    onNavigate?.(href)
  }

  return (
    <nav className={className}>
      <ul className="flex items-center gap-1">
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              onClick={(e) => handleClick(e, item.href)}
              className={`
                inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors
                ${
                  item.isActive
                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 border-b-2 border-blue-600 dark:border-blue-400'
                    : 'text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }
              `}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
