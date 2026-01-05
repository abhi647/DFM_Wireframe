// @ts-nocheck
import type { KPIMetrics } from '@/types'
import { Truck, AlertCircle, Info } from 'lucide-react'
import { KPICard } from './KPICard'

interface DispatchMetricsProps {
  data: any
  onCFAClick?: (cfaId: string) => void
  onViewRootCause?: (metric: string, breakdown: string) => void
}

export function DispatchMetrics({
  data,
  onCFAClick,
  onViewRootCause,
}: DispatchMetricsProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-100 dark:bg-blue-950/50 rounded-lg">
          <Truck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        </div>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Dispatch & Fulfillment
        </h2>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Plant-wise Dispatch"
          value={data.plantWiseDispatch.ftd}
          unit="cases"
          target={data.plantWiseDispatch.target}
          status={data.plantWiseDispatch.status}
          trend={data.plantWiseDispatch.trend}
          subtitle="FTD"
        />
        <KPICard
          title="OTIF%"
          value={data.otifPercentage.value}
          unit="%"
          target={data.otifPercentage.target}
          status={data.otifPercentage.status}
          trend={data.otifPercentage.trend}
          subtitle="MTD"
        />
        <KPICard
          title="Carton Fill Rate"
          value={data.cartonFillRate.value}
          unit="%"
          target={data.cartonFillRate.target}
          status={data.cartonFillRate.status}
          subtitle="MTD"
        />
        <KPICard
          title="SKU Fill Rate"
          value={data.skuFillRate.value}
          unit="%"
          target={data.skuFillRate.target}
          status={data.skuFillRate.status}
          subtitle="MTD"
        />
      </div>

      {/* Dispatch Breakdown */}
      <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
          Dispatch Breakdown by Plant
        </h3>
        <div className="space-y-4">
          {data.plantWiseDispatch.breakdown.map((plant) => (
            <div key={plant.plantId} className="pb-4 border-b border-slate-200 dark:border-slate-800 last:border-0 last:pb-0">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="font-medium text-slate-900 dark:text-slate-100">
                    {plant.plantName}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {plant.plantCode}
                  </p>
                </div>
                <p className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                  {plant.value.toLocaleString()} cases
                </p>
              </div>
              <div className="flex gap-3">
                {plant.destinations.map((dest, idx) => (
                  <div
                    key={idx}
                    className="flex-1 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg"
                  >
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                      {dest.type}
                    </p>
                    <p className="font-medium text-slate-900 dark:text-slate-100">
                      {dest.name}
                    </p>
                    <p className="text-lg font-semibold text-blue-600 dark:text-blue-400 mt-1">
                      {dest.value.toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* OTIF Breakdown with Root Causes */}
      <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            OTIF Performance by Segment
          </h3>
          <button
            onClick={() => onViewRootCause?.('otif', 'all')}
            className="flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            <Info className="w-4 h-4" />
            View Root Causes
          </button>
        </div>

        <div className="space-y-4">
          {data.otifPercentage.breakdown.map((segment) => (
            <div key={segment.segment} className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="font-medium text-slate-900 dark:text-slate-100">
                  {segment.segment}
                </p>
                <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {segment.value.toFixed(1)}%
                </p>
              </div>

              {/* Locations */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {segment.locations.map((location) => (
                  <div
                    key={location.name}
                    className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        {location.name}
                      </p>
                      <span
                        className={`text-sm font-semibold ${
                          location.value >= 95
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : location.value >= 85
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}
                      >
                        {location.value.toFixed(1)}%
                      </span>
                    </div>

                    {/* Root Causes */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-600 dark:text-slate-400">
                          Stock unavailable
                        </span>
                        <span className="text-red-600 dark:text-red-400 font-medium">
                          -{location.rootCauses.stockNotAvailable.toFixed(1)}%
                        </span>
                      </div>
                      {location.rootCauses.warehouseDelays !== undefined && (
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-600 dark:text-slate-400">
                            Warehouse delays
                          </span>
                          <span className="text-amber-600 dark:text-amber-400 font-medium">
                            -{location.rootCauses.warehouseDelays.toFixed(1)}%
                          </span>
                        </div>
                      )}
                      {location.rootCauses.transitDelays !== undefined && (
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-600 dark:text-slate-400">
                            Transit delays
                          </span>
                          <span className="text-amber-600 dark:text-amber-400 font-medium">
                            -{location.rootCauses.transitDelays.toFixed(1)}%
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fill Rates with Root Causes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Carton Fill Rate */}
        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
            Carton Fill Rate Details
          </h3>
          <div className="space-y-3">
            {data.cartonFillRate.breakdown.map((segment) => (
              <div key={segment.segment}>
                <div className="flex justify-between mb-2">
                  <p className="font-medium text-slate-700 dark:text-slate-300">
                    {segment.segment}
                  </p>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    {segment.value.toFixed(1)}%
                  </p>
                </div>
                <div className="space-y-1 pl-4">
                  {segment.locations.map((loc) => (
                    <div key={loc.name} className="flex justify-between text-sm">
                      <span className="text-slate-600 dark:text-slate-400">
                        {loc.name}
                      </span>
                      <span className="text-slate-900 dark:text-slate-100">
                        {loc.value.toFixed(1)}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Loss Breakdown
            </p>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-400">
                  Stock not available
                </span>
                <span className="text-red-600 dark:text-red-400 font-medium">
                  -{data.cartonFillRate.rootCauses.stockNotAvailable.toFixed(1)}%
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-400">
                  Stock available, not invoiced
                </span>
                <span className="text-amber-600 dark:text-amber-400 font-medium">
                  -{data.cartonFillRate.rootCauses.stockAvailableNotInvoiced.toFixed(1)}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* SKU Fill Rate */}
        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
            SKU Fill Rate Details
          </h3>
          <div className="space-y-3">
            {data.skuFillRate.breakdown.map((segment) => (
              <div key={segment.segment}>
                <div className="flex justify-between mb-2">
                  <p className="font-medium text-slate-700 dark:text-slate-300">
                    {segment.segment}
                  </p>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    {segment.value.toFixed(1)}%
                  </p>
                </div>
                <div className="space-y-1 pl-4 max-h-32 overflow-y-auto">
                  {segment.locationSkuBreakdown.slice(0, 4).map((item, idx) => (
                    <div key={idx} className="flex justify-between text-xs">
                      <span className="text-slate-600 dark:text-slate-400 truncate">
                        {item.location} / {item.sku}
                      </span>
                      <span className="text-slate-900 dark:text-slate-100 ml-2">
                        {item.value.toFixed(1)}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Loss Breakdown
            </p>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-400">
                  Stock not available
                </span>
                <span className="text-red-600 dark:text-red-400 font-medium">
                  -{data.skuFillRate.rootCauses.stockNotAvailable.toFixed(1)}%
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-400">
                  Stock available, not invoiced
                </span>
                <span className="text-amber-600 dark:text-amber-400 font-medium">
                  -{data.skuFillRate.rootCauses.stockAvailableNotInvoiced.toFixed(1)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
