import { DashboardShell } from '@/components/DashboardShell'

export default function OverviewPage() {
  return (
    <DashboardShell>
      <div className="p-6 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50">
            Executive Overview
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">
            Key metrics and highlights across all performance areas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Placeholder cards */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-2">
              Plant Performance
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Production, dispatch, and quality metrics will appear here
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-2">
              CFA Performance
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Order fulfillment and OTIF metrics will appear here
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-2">
              Payment Performance
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Supplier payment metrics will appear here
            </p>
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
