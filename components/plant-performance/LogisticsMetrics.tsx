// @ts-nocheck
import type { KPIMetrics } from '@/types'
import { TruckIcon, AlertCircle } from 'lucide-react'
import { KPICard } from './KPICard'

interface LogisticsMetricsProps {
  data: any
  onCFAClick?: (cfaId: string) => void
}

export function LogisticsMetrics({
  data,
  onCFAClick,
}: LogisticsMetricsProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-100 dark:bg-blue-950/50 rounded-lg">
          <TruckIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        </div>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Logistics
        </h2>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KPICard
          title="L1 Truck Performance"
          value={data.truckL1L2Performance.l1Percentage}
          unit="%"
          target={data.truckL1L2Performance.target}
          status={data.truckL1L2Performance.status}
          trend={data.truckL1L2Performance.trend}
          subtitle="FTD"
        />
        <KPICard
          title="Loadability to CFA/Direct"
          value={data.loadability.value}
          unit="%"
          target={data.loadability.target}
          status={data.loadability.status}
          trend={data.loadability.trend}
          subtitle="FTD Average"
        />
        <KPICard
          title="Truck Turnaround (GN)"
          value={data.truckTurnaroundTime.value}
          unit="hrs"
          target={data.truckTurnaroundTime.target}
          status={data.truckTurnaroundTime.status}
          trend={data.truckTurnaroundTime.trend}
          subtitle="FTD Average"
        />
      </div>

      {/* L1/L2 Performance Details */}
      <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Truck L1/L2 Performance by Segment
          </h3>
          <div className="flex gap-2 text-sm">
            <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 font-medium rounded-full">
              L1: {data.truckL1L2Performance.l1Percentage.toFixed(1)}%
            </span>
            <span className="px-3 py-1 bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 font-medium rounded-full">
              L2: {data.truckL1L2Performance.l2Percentage.toFixed(1)}%
            </span>
          </div>
        </div>

        <div className="space-y-4">
          {data.truckL1L2Performance.breakdown.map((segment) => (
            <div key={segment.segment}>
              <div className="flex items-center justify-between mb-3">
                <p className="font-medium text-slate-900 dark:text-slate-100">
                  {segment.segment}
                </p>
                <div className="flex gap-3 text-sm">
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                    L1: {segment.l1Percentage.toFixed(1)}%
                  </span>
                  <span className="text-amber-600 dark:text-amber-400 font-semibold">
                    L2: {segment.l2Percentage.toFixed(1)}%
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {segment.locations.map((location) => (
                  <div
                    key={location.name}
                    className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg"
                  >
                    <p className="font-medium text-slate-900 dark:text-slate-100 mb-2">
                      {location.name}
                    </p>

                    <div className="grid grid-cols-2 gap-2 mb-3">
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          L1
                        </p>
                        <p className="text-lg font-semibold text-emerald-600 dark:text-emerald-400">
                          {location.l1Percentage.toFixed(1)}%
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          L2
                        </p>
                        <p className="text-lg font-semibold text-amber-600 dark:text-amber-400">
                          {location.l2Percentage.toFixed(1)}%
                        </p>
                      </div>
                    </div>

                    {location.defaulters && location.defaulters.length > 0 && (
                      <div className="mb-2">
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                          Route Defaulters:
                        </p>
                        <div className="space-y-1">
                          {location.defaulters.map((defaulter, idx) => (
                            <p
                              key={idx}
                              className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1"
                            >
                              <AlertCircle className="w-3 h-3" />
                              {defaulter}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}

                    {location.cfaUnloadingDelays !== undefined && (
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        CFA Unloading Delay: {location.cfaUnloadingDelays.toFixed(1)}h
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Loadability and Turnaround Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Loadability */}
        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
            Loadability Details
          </h3>
          <div className="space-y-4">
            {data.loadability.breakdown.map((segment) => (
              <div key={segment.segment}>
                <div className="flex justify-between mb-2">
                  <p className="font-medium text-slate-700 dark:text-slate-300">
                    {segment.segment}
                  </p>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    {segment.value.toFixed(1)}%
                  </p>
                </div>
                <div className="space-y-2 pl-4">
                  {segment.locations.map((loc) => (
                    <div
                      key={loc.name}
                      className="p-2 bg-slate-50 dark:bg-slate-800 rounded"
                    >
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-900 dark:text-slate-100 font-medium">
                          {loc.name}
                        </span>
                        <span className="text-slate-900 dark:text-slate-100 font-semibold">
                          {loc.value.toFixed(1)}%
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {loc.exceptionReason}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Turnaround Time */}
        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
            Truck Turnaround Time (Greater Noida)
          </h3>
          <div className="space-y-4">
            {data.truckTurnaroundTime.breakdown.map((segment) => (
              <div key={segment.segment}>
                <div className="flex justify-between mb-2">
                  <p className="font-medium text-slate-700 dark:text-slate-300">
                    {segment.segment}
                  </p>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    {segment.value.toFixed(1)} hrs
                  </p>
                </div>
                <div className="space-y-2 pl-4">
                  {segment.locations.map((loc) => (
                    <div
                      key={loc.name}
                      className="p-2 bg-slate-50 dark:bg-slate-800 rounded"
                    >
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-900 dark:text-slate-100 font-medium">
                          {loc.name}
                        </span>
                        <span
                          className={`font-semibold ${
                            loc.value > data.truckTurnaroundTime.target
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-emerald-600 dark:text-emerald-400'
                          }`}
                        >
                          {loc.value.toFixed(1)} hrs
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        Route Adherence: {loc.routeAdherence}%
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
