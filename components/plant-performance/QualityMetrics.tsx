// @ts-nocheck
import type { KPIMetrics } from '@/types'
import { BadgeCheck } from 'lucide-react'
import { KPICard } from './KPICard'

interface QualityMetricsProps {
  data: any
  onPlantClick?: (plantId: string) => void
  onSKUClick?: (skuId: string) => void
}

export function QualityMetrics({
  data,
  onPlantClick,
  onSKUClick,
}: QualityMetricsProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-100 dark:bg-blue-950/50 rounded-lg">
          <BadgeCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        </div>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Quality
        </h2>
      </div>

      {/* KPI Card */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <KPICard
          title="Air Leak Test Failure"
          value={data.airLeakAverage.value}
          unit="%"
          target={data.airLeakAverage.target}
          status={data.airLeakAverage.status}
          trend={data.airLeakAverage.trend}
          subtitle="FTD Average"
        />
      </div>

      {/* Air Leak Details by Plant */}
      <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
          Air Leak Test Results by Plant
        </h3>

        <div className="space-y-4">
          {data.airLeakAverage.breakdown.map((plant) => (
            <div
              key={plant.plantId}
              className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg"
            >
              <div className="flex items-center justify-between mb-3">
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
                  <p
                    className={`text-2xl font-semibold ${
                      plant.failureRate > data.airLeakAverage.target
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {plant.failureRate.toFixed(1)}%
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {plant.failedSamples} / {plant.totalSamples} samples
                  </p>
                </div>
              </div>

              {/* SKU Breakdown */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {plant.skuBreakdown.map((sku) => (
                  <div
                    key={sku.sku}
                    className="p-2 bg-white dark:bg-slate-900 rounded"
                  >
                    <button
                      onClick={() => onSKUClick?.(sku.sku)}
                      className="text-xs text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 mb-1 block"
                    >
                      {sku.sku}
                    </button>
                    <p
                      className={`text-sm font-semibold ${
                        sku.failureRate > data.airLeakAverage.target
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      {sku.failureRate.toFixed(1)}%
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
