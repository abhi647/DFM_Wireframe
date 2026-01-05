// @ts-nocheck
import type { AgingAnalysis as AgingAnalysisType } from '@/types'
import { Clock } from 'lucide-react'

interface AgingAnalysisProps {
  data: AgingAnalysisType
}

export function AgingAnalysis({ data }: AgingAnalysisProps) {
  const getBucketColor = (minDays: number) => {
    if (minDays >= 61) {
      return {
        bg: 'bg-red-500 dark:bg-red-600',
        text: 'text-red-700 dark:text-red-400',
        bgLight: 'bg-red-50 dark:bg-red-950/20',
      }
    } else if (minDays >= 31) {
      return {
        bg: 'bg-orange-500 dark:bg-orange-600',
        text: 'text-orange-700 dark:text-orange-400',
        bgLight: 'bg-orange-50 dark:bg-orange-950/20',
      }
    } else if (minDays >= 16) {
      return {
        bg: 'bg-amber-500 dark:bg-amber-600',
        text: 'text-amber-700 dark:text-amber-400',
        bgLight: 'bg-amber-50 dark:bg-amber-950/20',
      }
    } else if (minDays >= 8) {
      return {
        bg: 'bg-yellow-500 dark:bg-yellow-600',
        text: 'text-yellow-700 dark:text-yellow-400',
        bgLight: 'bg-yellow-50 dark:bg-yellow-950/20',
      }
    } else {
      return {
        bg: 'bg-lime-500 dark:bg-lime-600',
        text: 'text-lime-700 dark:text-lime-400',
        bgLight: 'bg-lime-50 dark:bg-lime-950/20',
      }
    }
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-100 dark:bg-blue-950/50 rounded-lg">
          <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        </div>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Aging Analysis
        </h2>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          {data.buckets.map((bucket) => {
            const colors = getBucketColor(bucket.minDays)
            return (
              <div
                key={bucket.range}
                className={`p-4 rounded-lg ${colors.bgLight}`}
              >
                <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {bucket.range}
                </p>
                <p className={`text-2xl font-semibold ${colors.text} mb-1`}>
                  {bucket.count}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  ₹{(bucket.amount / 100000).toFixed(1)}L
                </p>
              </div>
            )
          })}
        </div>

        {/* Distribution Chart */}
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
            <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400">
              Distribution by Amount
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-500">
              Total Overdue:{' '}
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                ₹
                {(
                  data.buckets.reduce((sum, b) => sum + b.amount, 0) / 10000000
                ).toFixed(2)}
                Cr
              </span>
            </p>
          </div>

          <div className="space-y-3">
            {data.buckets.map((bucket) => {
              const colors = getBucketColor(bucket.minDays)
              return (
                <div key={bucket.range} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-900 dark:text-slate-100">
                      {bucket.range}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="text-slate-600 dark:text-slate-400">
                        {bucket.count} invoices
                      </span>
                      <span className={`font-semibold ${colors.text}`}>
                        {bucket.percentage.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                  <div className="relative h-8 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden">
                    <div
                      className={`absolute inset-y-0 left-0 ${colors.bg} transition-all duration-500 flex items-center justify-end pr-3`}
                      style={{ width: `${bucket.percentage}%` }}
                    >
                      <span className="text-xs font-semibold text-white">
                        ₹{(bucket.amount / 100000).toFixed(1)}L
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Key Insights */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                Recent Overdue (1-15 days)
              </p>
              <p className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                {data.buckets
                  .filter((b) => b.maxDays <= 15)
                  .reduce((sum, b) => sum + b.count, 0)}{' '}
                invoices
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-500">
                ₹
                {(
                  data.buckets
                    .filter((b) => b.maxDays <= 15)
                    .reduce((sum, b) => sum + b.amount, 0) / 100000
                ).toFixed(1)}
                L
              </p>
            </div>
            <div className="p-3 bg-amber-50 dark:bg-amber-950/20 rounded-lg">
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                Moderate Overdue (16-60 days)
              </p>
              <p className="text-xl font-semibold text-amber-700 dark:text-amber-400">
                {data.buckets
                  .filter((b) => b.minDays >= 16 && b.maxDays <= 60)
                  .reduce((sum, b) => sum + b.count, 0)}{' '}
                invoices
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-500">
                ₹
                {(
                  data.buckets
                    .filter((b) => b.minDays >= 16 && b.maxDays <= 60)
                    .reduce((sum, b) => sum + b.amount, 0) / 100000
                ).toFixed(1)}
                L
              </p>
            </div>
            <div className="p-3 bg-red-50 dark:bg-red-950/20 rounded-lg">
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                Critical Overdue (60+ days)
              </p>
              <p className="text-xl font-semibold text-red-700 dark:text-red-400">
                {data.buckets
                  .filter((b) => b.minDays >= 61)
                  .reduce((sum, b) => sum + b.count, 0)}{' '}
                invoices
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-500">
                ₹
                {(
                  data.buckets
                    .filter((b) => b.minDays >= 61)
                    .reduce((sum, b) => sum + b.amount, 0) / 100000
                ).toFixed(1)}
                L
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
