// @ts-nocheck
import type { KPIMetrics } from '@/types'
import { Package, AlertTriangle, XCircle, Clock } from 'lucide-react'
import { KPICard } from './KPICard'

interface InventoryMetricsProps {
  data: any
  onSKUClick?: (skuId: string) => void
  onViewRootCause?: (metric: string, breakdown: string) => void
}

export function InventoryMetrics({
  data,
  onSKUClick,
  onViewRootCause,
}: InventoryMetricsProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-100 dark:bg-blue-950/50 rounded-lg">
          <Package className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        </div>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Inventory & Raw Materials
        </h2>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="RM/PM Truck Delays"
          value={data.rmpmUnloading.value}
          unit="trucks"
          target={data.rmpmUnloading.threshold24h}
          status={data.rmpmUnloading.status}
          trend={data.rmpmUnloading.trend}
          subtitle="Not unloaded in 24h"
        />
        <KPICard
          title="RM/PM Stockouts"
          value={data.rmpmStockIssues.stockout}
          unit="SKUs"
          status={data.rmpmStockIssues.status}
          trend={data.rmpmStockIssues.trend}
          subtitle="Critical inventory"
        />
        <KPICard
          title="RM/PM Expiry"
          value={data.rmpmExpiry.value}
          unit="kgs"
          status={data.rmpmExpiry.status}
          trend={data.rmpmExpiry.trend}
          subtitle="Expired materials"
        />
        <KPICard
          title="RM/PM Rejections"
          value={data.rmpmRejections.value}
          unit="%"
          target={data.rmpmRejections.target}
          status={data.rmpmRejections.status}
          subtitle="MTD rejection rate"
        />
      </div>

      {/* RM/PM Unloading Delays */}
      <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            RM/PM Unloading Delays by Supplier
          </h3>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
              <span className="text-slate-600 dark:text-slate-400">
                24h threshold: {data.rmpmUnloading.threshold24h}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-slate-600 dark:text-slate-400">
                48h threshold: {data.rmpmUnloading.threshold48h}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {data.rmpmUnloading.breakdown.map((supplier) => (
            <div
              key={supplier.supplierId}
              className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="font-medium text-slate-900 dark:text-slate-100">
                    {supplier.supplierName}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Supplier ID: {supplier.supplierId}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                  <span className="text-xl font-semibold text-red-600 dark:text-red-400">
                    {supplier.trucksDelayed} trucks
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="p-2 bg-white dark:bg-slate-900 rounded">
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                    Gate Entry Delay
                  </p>
                  <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {supplier.rootCauses.gateEntryDelay}
                  </p>
                </div>
                <div className="p-2 bg-white dark:bg-slate-900 rounded">
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                    Quality Inspection
                  </p>
                  <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {supplier.rootCauses.qualityInspectionDelay}
                  </p>
                </div>
                <div className="p-2 bg-white dark:bg-slate-900 rounded">
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                    Unloading Delay
                  </p>
                  <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {supplier.rootCauses.unloadingDelay}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stock Issues */}
      <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            RM/PM Stock Issues
          </h3>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-red-100 dark:bg-red-950/50 text-red-700 dark:text-red-400 text-xs font-medium rounded-full">
              Stockout: {data.rmpmStockIssues.stockout}
            </span>
            <span className="px-3 py-1 bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 text-xs font-medium rounded-full">
              Low Stock: {data.rmpmStockIssues.lowStock}
            </span>
            <span className="px-3 py-1 bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 text-xs font-medium rounded-full">
              High Stock: {data.rmpmStockIssues.highStock}
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className="text-left py-2 px-3 font-medium text-slate-600 dark:text-slate-400">
                  SKU
                </th>
                <th className="text-center py-2 px-3 font-medium text-slate-600 dark:text-slate-400">
                  Status
                </th>
                <th className="text-right py-2 px-3 font-medium text-slate-600 dark:text-slate-400">
                  Days of Stock
                </th>
                <th className="text-right py-2 px-3 font-medium text-slate-600 dark:text-slate-400">
                  Actual vs Forecast
                </th>
                <th className="text-right py-2 px-3 font-medium text-slate-600 dark:text-slate-400">
                  Order TAT
                </th>
                <th className="text-right py-2 px-3 font-medium text-slate-600 dark:text-slate-400">
                  Pending MRNs
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {data.rmpmStockIssues.breakdown.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="py-3 px-3">
                    <button
                      onClick={() => onSKUClick?.(item.sku)}
                      className="font-medium text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      {item.sku}
                    </button>
                  </td>
                  <td className="py-3 px-3 text-center">
                    {item.status === 'stockout' && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 dark:bg-red-950/50 text-red-700 dark:text-red-400">
                        <XCircle className="w-3 h-3" />
                        Stockout
                      </span>
                    )}
                    {item.status === 'lowStock' && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400">
                        <AlertTriangle className="w-3 h-3" />
                        Low
                      </span>
                    )}
                    {item.status === 'highStock' && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400">
                        High
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-right font-medium text-slate-900 dark:text-slate-100">
                    {item.daysOfStock}d
                  </td>
                  <td className="py-3 px-3 text-right text-slate-600 dark:text-slate-400">
                    {item.actualConsumption} / {item.forecast}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span
                      className={
                        item.orderTAT > item.normTAT
                          ? 'text-red-600 dark:text-red-400 font-medium'
                          : 'text-slate-600 dark:text-slate-400'
                      }
                    >
                      {item.orderTAT}d / {item.normTAT}d
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span
                      className={
                        item.pendingMRNs > 0
                          ? 'text-amber-600 dark:text-amber-400 font-medium'
                          : 'text-slate-600 dark:text-slate-400'
                      }
                    >
                      {item.pendingMRNs}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Expiry and Rejections Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Expiry */}
        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
            RM/PM Expiry by SKU
          </h3>
          <div className="space-y-3">
            {data.rmpmExpiry.breakdown.map((item, idx) => (
              <div
                key={idx}
                className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg"
              >
                <div className="flex justify-between mb-2">
                  <p className="font-medium text-slate-900 dark:text-slate-100">
                    {item.sku}
                  </p>
                  <span className="text-red-600 dark:text-red-400 font-semibold">
                    {item.expiredQty.toLocaleString()} kgs
                  </span>
                </div>
                <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
                  <span>Actual vs Forecast Consumption</span>
                  <span>
                    {item.actualConsumption} / {item.forecast}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Rejections */}
        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
            RM/PM Rejections
          </h3>

          <div className="mb-4">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
              By SKU
            </p>
            <div className="space-y-2">
              {data.rmpmRejections.skuBreakdown.slice(0, 3).map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between text-sm"
                >
                  <span className="text-slate-700 dark:text-slate-300">
                    {item.sku}
                  </span>
                  <span
                    className={
                      item.rejectionRate > data.rmpmRejections.target
                        ? 'text-red-600 dark:text-red-400 font-medium'
                        : 'text-slate-900 dark:text-slate-100'
                    }
                  >
                    {item.rejectionRate.toFixed(1)}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
              By Supplier
            </p>
            <div className="space-y-2">
              {data.rmpmRejections.supplierBreakdown.map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between text-sm"
                >
                  <span className="text-slate-700 dark:text-slate-300">
                    {item.supplier}
                  </span>
                  <span
                    className={
                      item.rejectionRate > data.rmpmRejections.target
                        ? 'text-red-600 dark:text-red-400 font-medium'
                        : 'text-slate-900 dark:text-slate-100'
                    }
                  >
                    {item.rejectionRate.toFixed(1)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stock Age at Plants */}
      <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
          FG Stock Age at Plants
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className="text-left py-2 px-3 font-medium text-slate-600 dark:text-slate-400">
                  SKU
                </th>
                <th className="text-right py-2 px-3 font-medium text-slate-600 dark:text-slate-400">
                  {'< 50% Shelf Life'}
                </th>
                <th className="text-right py-2 px-3 font-medium text-slate-600 dark:text-slate-400">
                  {'< 20% Shelf Life'}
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
              {data.stockAge.breakdown.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="py-3 px-3 font-medium text-slate-900 dark:text-slate-100">
                    {item.sku}
                  </td>
                  <td className="py-3 px-3 text-right text-amber-600 dark:text-amber-400 font-medium">
                    {item.lessThan50Percent}
                  </td>
                  <td className="py-3 px-3 text-right text-amber-700 dark:text-amber-500 font-medium">
                    {item.lessThan20Percent}
                  </td>
                  <td className="py-3 px-3 text-right text-red-600 dark:text-red-400 font-medium">
                    {item.expired}
                  </td>
                  <td className="py-3 px-3 text-right text-slate-700 dark:text-slate-300">
                    ₹{item.valueINR.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
