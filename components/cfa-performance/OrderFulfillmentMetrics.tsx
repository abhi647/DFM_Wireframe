// @ts-nocheck
import type { KPIMetrics } from '@/types'
import { Package2, Info, CheckCircle, XCircle } from 'lucide-react'
import { KPICard } from '../plant-performance/KPICard'

interface OrderFulfillmentMetricsProps {
  data: KPIMetrics['orderFulfillment']
  onCFAClick?: (cfaId: string) => void
  onCustomerClick?: (customerId: string) => void
  onOrderClick?: (orderId: string) => void
  onViewRootCause?: (metric: string, breakdown: string) => void
}

export function OrderFulfillmentMetrics({
  data,
  onCFAClick,
  onCustomerClick,
  onOrderClick,
  onViewRootCause,
}: OrderFulfillmentMetricsProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-100 dark:bg-blue-950/50 rounded-lg">
          <Package2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        </div>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Order Fulfillment
        </h2>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KPICard
          title="OTIF%"
          value={data.otifPercentage.value}
          unit="%"
          target={data.otifPercentage.target}
          status={data.otifPercentage.status}
          trend={data.otifPercentage.trend}
          subtitle="Orders Within Norms"
        />
        <KPICard
          title="Carton Fill Rate"
          value={data.cartonFillRate.value}
          unit="%"
          target={data.cartonFillRate.target}
          status={data.cartonFillRate.status}
          trend={data.cartonFillRate.trend}
          subtitle="MTD"
        />
        <KPICard
          title="SKU Fill Rate"
          value={data.skuFillRate.value}
          unit="%"
          target={data.skuFillRate.target}
          status={data.skuFillRate.status}
          trend={data.skuFillRate.trend}
          subtitle="MTD"
        />
      </div>

      {/* OTIF Breakdown by CFA */}
      <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            OTIF Performance by CFA
          </h3>
          <button
            onClick={() => onViewRootCause?.('otif', 'all')}
            className="flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            <Info className="w-4 h-4" />
            View Root Causes
          </button>
        </div>

        <div className="space-y-6">
          {data.otifPercentage.breakdown.map((cfa) => (
            <div key={cfa.cfaId} className="space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <button
                    onClick={() => onCFAClick?.(cfa.cfaId)}
                    className="text-lg font-semibold text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {cfa.cfaName}
                  </button>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
                    {cfa.value.toFixed(1)}%
                  </p>
                </div>
              </div>

              {/* Customer Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {cfa.customers.map((customer) => (
                  <div
                    key={customer.customerId}
                    className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <button
                        onClick={() => onCustomerClick?.(customer.customerId)}
                        className="text-sm font-medium text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400"
                      >
                        {customer.customerName}
                      </button>
                      <span
                        className={`text-sm font-semibold ${
                          customer.value >= 95
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : customer.value >= 85
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}
                      >
                        {customer.value.toFixed(1)}%
                      </span>
                    </div>

                    {/* Sample Orders */}
                    {customer.orders.length > 0 && (
                      <div className="mb-3 space-y-1">
                        {customer.orders.map((order) => (
                          <button
                            key={order.orderId}
                            onClick={() => onOrderClick?.(order.orderId)}
                            className="w-full flex items-center justify-between text-xs p-2 bg-white dark:bg-slate-900 rounded hover:bg-slate-100 dark:hover:bg-slate-700"
                          >
                            <span className="text-slate-600 dark:text-slate-400">
                              {order.orderNumber}
                            </span>
                            {order.onTime ? (
                              <CheckCircle className="w-3 h-3 text-emerald-500" />
                            ) : (
                              <XCircle className="w-3 h-3 text-red-500" />
                            )}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Root Causes */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-600 dark:text-slate-400">
                          Stock unavailable
                        </span>
                        <span className="text-red-600 dark:text-red-400 font-medium">
                          -{customer.rootCauses.stockNotAvailable.toFixed(1)}%
                        </span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-600 dark:text-slate-400">
                          Warehouse delays
                        </span>
                        <span className="text-amber-600 dark:text-amber-400 font-medium">
                          -{customer.rootCauses.warehouseDelays.toFixed(1)}%
                        </span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-600 dark:text-slate-400">
                          Transit delays
                        </span>
                        <span className="text-amber-600 dark:text-amber-400 font-medium">
                          -{customer.rootCauses.transitDelays.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fill Rates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Carton Fill Rate */}
        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
            Carton Fill Rate by CFA
          </h3>
          <div className="space-y-4">
            {data.cartonFillRate.breakdown.map((cfa) => (
              <div key={cfa.cfaId}>
                <div className="flex justify-between mb-2">
                  <button
                    onClick={() => onCFAClick?.(cfa.cfaId)}
                    className="font-medium text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    {cfa.cfaName}
                  </button>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {cfa.value.toFixed(1)}%
                  </span>
                </div>
                <div className="space-y-1 pl-4">
                  {cfa.customers.map((customer) => (
                    <div key={customer.customerId} className="flex justify-between text-sm">
                      <span className="text-slate-600 dark:text-slate-400">
                        {customer.customerName}
                      </span>
                      <span className="text-slate-900 dark:text-slate-100">
                        {customer.value.toFixed(1)}%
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
            SKU Fill Rate by CFA
          </h3>
          <div className="space-y-4">
            {data.skuFillRate.breakdown.map((cfa) => (
              <div key={cfa.cfaId}>
                <div className="flex justify-between mb-2">
                  <button
                    onClick={() => onCFAClick?.(cfa.cfaId)}
                    className="font-medium text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    {cfa.cfaName}
                  </button>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {cfa.value.toFixed(1)}%
                  </span>
                </div>
                <div className="space-y-1 pl-4 max-h-32 overflow-y-auto">
                  {cfa.customerSkuBreakdown.slice(0, 4).map((item, idx) => (
                    <div key={idx} className="flex justify-between text-xs">
                      <span className="text-slate-600 dark:text-slate-400 truncate">
                        {item.customer} / {item.sku}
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
