// @ts-nocheck
import type { KPIMetrics } from '@/types'
import { Factory, AlertCircle } from 'lucide-react'

interface ProductionMetricsProps {
  data: any
  onPlantClick?: (plantId: string) => void
  onLineClick?: (lineId: string) => void
}

export function ProductionMetrics({
  data,
  onPlantClick,
  onLineClick,
}: ProductionMetricsProps) {
  const production = data.plantWiseProduction

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-100 dark:bg-blue-950/50 rounded-lg">
          <Factory className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        </div>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Production Metrics
        </h2>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
        {/* Plant-wise breakdown */}
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {production.breakdown.map((plant) => (
            <div key={plant.plantId} className="p-6">
              {/* Plant header */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <button
                    onClick={() => onPlantClick?.(plant.plantId)}
                    className="text-lg font-semibold text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {plant.plantName}
                  </button>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Code: {plant.plantCode}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
                    {plant.value.toLocaleString()}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Target: {plant.target.toLocaleString()} cases
                  </p>
                  <div className="mt-1">
                    {plant.status === 'critical' && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 dark:bg-red-950/50 text-red-700 dark:text-red-400">
                        <AlertCircle className="w-3 h-3" />
                        Below Target
                      </span>
                    )}
                    {plant.status === 'warning' && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400">
                        <AlertCircle className="w-3 h-3" />
                        At Risk
                      </span>
                    )}
                    {plant.status === 'good' && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400">
                        On Track
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Line-wise breakdown table */}
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800">
                      <th className="text-left py-2 px-3 font-medium text-slate-600 dark:text-slate-400">
                        Line
                      </th>
                      <th className="text-left py-2 px-3 font-medium text-slate-600 dark:text-slate-400">
                        SKU
                      </th>
                      <th className="text-right py-2 px-3 font-medium text-slate-600 dark:text-slate-400">
                        Production
                      </th>
                      <th className="text-right py-2 px-3 font-medium text-slate-600 dark:text-slate-400">
                        Operational
                      </th>
                      <th className="text-right py-2 px-3 font-medium text-slate-600 dark:text-slate-400">
                        Changeover
                      </th>
                      <th className="text-right py-2 px-3 font-medium text-slate-600 dark:text-slate-400">
                        Shutdown
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {plant.lines.map((line) => (
                      <tr
                        key={line.lineId}
                        className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                      >
                        <td className="py-3 px-3">
                          <button
                            onClick={() => onLineClick?.(line.lineId)}
                            className="font-medium text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                          >
                            {line.lineName}
                          </button>
                          {line.alert && (
                            <p className="text-xs text-red-600 dark:text-red-400 mt-0.5">
                              {line.alert}
                            </p>
                          )}
                        </td>
                        <td className="py-3 px-3 text-slate-600 dark:text-slate-400">
                          {line.sku || '-'}
                        </td>
                        <td className="py-3 px-3 text-right font-medium text-slate-900 dark:text-slate-100">
                          {line.value.toLocaleString()}
                        </td>
                        <td className="py-3 px-3 text-right text-slate-600 dark:text-slate-400">
                          {line.operationalHours}h
                        </td>
                        <td className="py-3 px-3 text-right text-slate-600 dark:text-slate-400">
                          {line.changeoverHours}h
                        </td>
                        <td className="py-3 px-3 text-right">
                          <span
                            className={
                              line.shutdownHours > 4
                                ? 'text-red-600 dark:text-red-400 font-medium'
                                : 'text-slate-600 dark:text-slate-400'
                            }
                          >
                            {line.shutdownHours}h
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
