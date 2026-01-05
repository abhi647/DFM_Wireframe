import { TrendChart } from './TrendChart'
import { AlertTriangle, TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface KPICardProps {
  title: string
  value: number
  unit: string
  target?: number
  status?: 'good' | 'warning' | 'critical'
  trend?: number[]
  subtitle?: string
  large?: boolean
}

export function KPICard({
  title,
  value,
  unit,
  target,
  status = 'good',
  trend,
  subtitle,
  large = false,
}: KPICardProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'critical':
        return 'border-red-500 dark:border-red-500'
      case 'warning':
        return 'border-amber-500 dark:border-amber-500'
      default:
        return 'border-slate-200 dark:border-slate-800'
    }
  }

  const getStatusBadge = () => {
    if (!target) return null

    const percentage = (value / target) * 100
    const isAbove = value >= target

    if (status === 'critical') {
      return (
        <div className="flex items-center gap-1 text-red-600 dark:text-red-400">
          <TrendingDown className="w-4 h-4" />
          <span className="text-xs font-medium">{percentage.toFixed(1)}%</span>
        </div>
      )
    }

    if (status === 'warning') {
      return (
        <div className="flex items-center gap-1 text-amber-600 dark:text-amber-400">
          <Minus className="w-4 h-4" />
          <span className="text-xs font-medium">{percentage.toFixed(1)}%</span>
        </div>
      )
    }

    return (
      <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
        <TrendingUp className="w-4 h-4" />
        <span className="text-xs font-medium">{percentage.toFixed(1)}%</span>
      </div>
    )
  }

  const formatValue = (val: number) => {
    if (val >= 10000) {
      return (val / 1000).toFixed(1) + 'k'
    }
    return val.toLocaleString()
  }

  return (
    <div
      className={`
        bg-white dark:bg-slate-900 rounded-lg border-2 ${getStatusColor()}
        p-6 transition-all hover:shadow-lg
      `}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
            {title}
          </p>
          {subtitle && (
            <p className="text-xs text-slate-500 dark:text-slate-500 mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
        {status !== 'good' && (
          <AlertTriangle
            className={`w-5 h-5 ${
              status === 'critical'
                ? 'text-red-500'
                : 'text-amber-500'
            }`}
          />
        )}
      </div>

      <div className="flex items-baseline gap-2 mb-3">
        <span
          className={`
            font-semibold text-slate-900 dark:text-slate-100
            ${large ? 'text-4xl' : 'text-3xl'}
          `}
        >
          {formatValue(value)}
        </span>
        <span className="text-lg text-slate-500 dark:text-slate-400">
          {unit}
        </span>
      </div>

      {target && (
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-slate-600 dark:text-slate-400">
            Target: {formatValue(target)} {unit}
          </span>
          {getStatusBadge()}
        </div>
      )}

      {trend && trend.length > 0 && (
        <div className="mt-4">
          <TrendChart data={trend} status={status} />
        </div>
      )}
    </div>
  )
}
