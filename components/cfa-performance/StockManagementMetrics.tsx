// @ts-nocheck
import type { KPIMetrics } from '@/types'
import { Warehouse, AlertTriangle, Clock } from 'lucide-react'
import { KPICard } from '../plant-performance/KPICard'

interface StockManagementMetricsProps {
  data: KPIMetrics['stockManagement']
  onCFAClick?: (cfaId: string) => void
  onSKUClick?: (skuId: string) => void
}

export function StockManagementMetrics({
  data,
  onCFAClick,
  onSKUClick,
}: StockManagementMetricsProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-100 dark:bg-blue-950/50 rounded-lg">
          <Warehouse className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        </div>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Stock Management
        </h2>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KPICard
          title="Stock Coverage"
          value={data.stockCoverage.value}
          unit="%"
          target={data.stockCoverage.target}
          status={data.stockCoverage.status}
          trend={data.stockCoverage.trend}
          subtitle="vs Norms"
        />
        <KPICard
          title="BBND"
          value={data.bbnd.value}
          unit="cases"
          status={data.bbnd.status}
          trend={data.bbnd.trend}
          subtitle={`₹${(data.bbnd.valueINR / 100000).toFixed(1)}L`}
        />
        <KPICard
          title="Stock Age Risk"
          value={data.stockAge.lessThan50Percent}
          unit="cases"
          status={data.stockAge.status}
          subtitle="< 50% Shelf Life"
        />
      </div>

      {/* Stock Coverage by Channel */}
      <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
          Stock Coverage by Channel
        </h3>

        <div className="space-y-6">
          {data.stockCoverage.breakdown.map((channel) => (
            <div key={channel.channel} className="space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {channel.channel}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Norm: {channel.norm}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
                    {channel.value.toFixed(1)}%
                  </p>
                </div>
              </div>

              {/* CFA Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {channel.cfaBreakdown.map((cfa) => (
                  <div
                    key={cfa.cfaId}
                    className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <button
                        onClick={() => onCFAClick?.(cfa.cfaId)}
                        className="text-sm font-medium text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400"
                      >
                        {cfa.cfaName}
                      </button>
                      <span
                        className={`text-sm font-semibold ${
                          cfa.value >= 100
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : cfa.value >= 90
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}
                      >
                        {cfa.value.toFixed(1)}%
                      </span>
                    </div>

                    <div className="text-xs text-slate-600 dark:text-slate-400 mb-3">
                      {cfa.availableQty.toLocaleString()} / {cfa.normQty.toLocaleString()} cases
                    </div>

                    {/* SKU Breakdown */}
                    <div className="space-y-1">
                      {cfa.skuBreakdown.map((sku) => (
                        <div
                          key={sku.sku}
                          className="flex justify-between text-xs"
                        >
                          <button
                            onClick={() => onSKUClick?.(sku.sku)}
                            className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
                          >
                            {sku.sku}
                          </button>
                          <span className="text-slate-900 dark:text-slate-100">
                            {sku.daysOfStock.toFixed(1)}d
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* BBND and Stock Age Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* BBND */}
        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              BBND (Billed But Not Dispatched)
            </h3>
          </div>

          <div className="space-y-4">
            {data.bbnd.breakdown.map((cfa) => (
              <div
                key={cfa.cfaId}
                className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg"
              >
                <div className="flex items-center justify-between mb-3">
                  <button
                    onClick={() => onCFAClick?.(cfa.cfaId)}
                    className="font-medium text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    {cfa.cfaName}
                  </button>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-amber-600 dark:text-amber-400">
                      {cfa.value.toLocaleString()}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      ₹{(cfa.valueINR / 100000).toFixed(1)}L
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  {cfa.skuBreakdown.map((sku) => (
                    <div
                      key={sku.sku}
                      className="flex justify-between items-center text-sm p-2 bg-white dark:bg-slate-900 rounded"
                    >
                      <div>
                        <button
                          onClick={() => onSKUClick?.(sku.sku)}
                          className="text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 font-medium"
                        >
                          {sku.sku}
                        </button>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {sku.daysAged} days aged
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-slate-900 dark:text-slate-100 font-medium">
                          {sku.value.toLocaleString()}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          ₹{(sku.valueINR / 1000).toFixed(0)}k
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stock Age Summary */}
        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Stock Age Summary
            </h3>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="p-3 bg-amber-50 dark:bg-amber-950/20 rounded-lg">
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                {'< 50% Shelf Life'}
              </p>
              <p className="text-xl font-semibold text-amber-700 dark:text-amber-400">
                {data.stockAge.lessThan50Percent.toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-amber-100 dark:bg-amber-950/40 rounded-lg">
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                {'< 20% Shelf Life'}
              </p>
              <p className="text-xl font-semibold text-amber-800 dark:text-amber-500">
                {data.stockAge.lessThan20Percent.toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-red-100 dark:bg-red-950/40 rounded-lg">
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                Expired
              </p>
              <p className="text-xl font-semibold text-red-700 dark:text-red-400">
                {data.stockAge.expired.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {data.stockAge.breakdown.map((cfa) => (
              <div key={cfa.cfaId} className="pb-3 border-b border-slate-200 dark:border-slate-800 last:border-0">
                <button
                  onClick={() => onCFAClick?.(cfa.cfaId)}
                  className="font-medium text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 mb-2 block"
                >
                  {cfa.cfaName}
                </button>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <span className="text-amber-600 dark:text-amber-400">
                    {cfa.lessThan50Percent}
                  </span>
                  <span className="text-amber-700 dark:text-amber-500">
                    {cfa.lessThan20Percent}
                  </span>
                  <span className="text-red-600 dark:text-red-400">
                    {cfa.expired}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stock Age Details by SKU */}
      <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
          Stock Age Details by SKU
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className="text-left py-2 px-3 font-medium text-slate-600 dark:text-slate-400">
                  CFA
                </th>
                <th className="text-left py-2 px-3 font-medium text-slate-600 dark:text-slate-400">
                  SKU
                </th>
                <th className="text-right py-2 px-3 font-medium text-slate-600 dark:text-slate-400">
                  Shelf Life
                </th>
                <th className="text-right py-2 px-3 font-medium text-slate-600 dark:text-slate-400">
                  {'< 50%'}
                </th>
                <th className="text-right py-2 px-3 font-medium text-slate-600 dark:text-slate-400">
                  {'< 20%'}
                </th>
                <th className="text-right py-2 px-3 font-medium text-slate-600 dark:text-slate-400">
                  Expired
                </th>
                <th className="text-right py-2 px-3 font-medium text-slate-600 dark:text-slate-400">
                  Value (INR)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {data.stockAge.breakdown.flatMap((cfa) =>
                cfa.skuBreakdown.map((sku, idx) => (
                  <tr
                    key={`${cfa.cfaId}-${sku.sku}`}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    {idx === 0 && (
                      <td
                        rowSpan={cfa.skuBreakdown.length}
                        className="py-3 px-3 font-medium text-slate-700 dark:text-slate-300"
                      >
                        {cfa.cfaName}
                      </td>
                    )}
                    <td className="py-3 px-3">
                      <button
                        onClick={() => onSKUClick?.(sku.sku)}
                        className="text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 font-medium"
                      >
                        {sku.name}
                      </button>
                    </td>
                    <td className="py-3 px-3 text-right text-slate-600 dark:text-slate-400">
                      {sku.shelfLifeDays}d
                    </td>
                    <td className="py-3 px-3 text-right text-amber-600 dark:text-amber-400 font-medium">
                      {sku.lessThan50Percent}
                    </td>
                    <td className="py-3 px-3 text-right text-amber-700 dark:text-amber-500 font-medium">
                      {sku.lessThan20Percent}
                    </td>
                    <td className="py-3 px-3 text-right text-red-600 dark:text-red-400 font-medium">
                      {sku.expired}
                    </td>
                    <td className="py-3 px-3 text-right text-slate-700 dark:text-slate-300">
                      ₹{sku.valueINR.toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
