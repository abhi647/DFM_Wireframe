// @ts-nocheck
import type { CFAPerformanceProps, TimePeriod } from '@/types'
import { KPICard } from '../plant-performance/KPICard'
import { OrderFulfillmentMetrics } from './OrderFulfillmentMetrics'
import { StockManagementMetrics } from './StockManagementMetrics'

/**
 * CFA Performance Dashboard
 *
 * McKinsey-style executive dashboard displaying 5+ KPIs across order fulfillment
 * and stock management. All drill-down details are visible upfront for rapid decision-making.
 *
 * Design Tokens Applied:
 * - Primary: blue (key actions, active states)
 * - Secondary: cyan (charts, highlights)
 * - Neutral: slate (backgrounds, text, borders)
 * - Typography: Inter (headings and body)
 */
export function CFAPerformanceDashboard({
  kpiMetrics,
  selectedPeriod = 'mtd',
  onPeriodChange,
  onCFADrillDown,
  onCustomerDrillDown,
  onOrderDrillDown,
  onSKUDrillDown,
  onViewRootCause,
  onExportPDF,
}: CFAPerformanceProps) {
  const periods: Array<{ value: TimePeriod; label: string }> = [
    { value: 'today', label: 'Today' },
    { value: 'mtd', label: 'MTD' },
    { value: 'last-7-days', label: 'Last 7 Days' },
    { value: 'last-30-days', label: 'Last 30 Days' },
  ]

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Time Period Filter Bar */}
      <div className="sticky top-0 z-40 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-[1600px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
              CFA Performance
            </h1>

            <div className="flex items-center gap-2">
              {periods.map((period) => (
                <button
                  key={period.value}
                  onClick={() => onPeriodChange?.(period.value)}
                  className={`
                    px-4 py-2 text-sm font-medium rounded-lg transition-all
                    ${
                      selectedPeriod === period.value
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }
                  `}
                >
                  {period.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 py-8 space-y-8">
        {/* Hero KPIs - Top Priority Metrics */}
        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <KPICard
              title="OTIF%"
              value={kpiMetrics.orderFulfillment.otifPercentage.value}
              unit="%"
              target={kpiMetrics.orderFulfillment.otifPercentage.target}
              status={kpiMetrics.orderFulfillment.otifPercentage.status}
              trend={kpiMetrics.orderFulfillment.otifPercentage.trend}
              subtitle="MTD"
              large
            />
            <KPICard
              title="Carton Fill Rate"
              value={kpiMetrics.orderFulfillment.cartonFillRate.value}
              unit="%"
              target={kpiMetrics.orderFulfillment.cartonFillRate.target}
              status={kpiMetrics.orderFulfillment.cartonFillRate.status}
              trend={kpiMetrics.orderFulfillment.cartonFillRate.trend}
              subtitle="MTD"
              large
            />
            <KPICard
              title="SKU Fill Rate"
              value={kpiMetrics.orderFulfillment.skuFillRate.value}
              unit="%"
              target={kpiMetrics.orderFulfillment.skuFillRate.target}
              status={kpiMetrics.orderFulfillment.skuFillRate.status}
              trend={kpiMetrics.orderFulfillment.skuFillRate.trend}
              subtitle="MTD"
              large
            />
            <KPICard
              title="Stock Coverage"
              value={kpiMetrics.stockManagement.stockCoverage.value}
              unit="%"
              target={kpiMetrics.stockManagement.stockCoverage.target}
              status={kpiMetrics.stockManagement.stockCoverage.status}
              trend={kpiMetrics.stockManagement.stockCoverage.trend}
              subtitle="vs Norms"
              large
            />
            <KPICard
              title="BBND"
              value={kpiMetrics.stockManagement.bbnd.value}
              unit="cases"
              status={kpiMetrics.stockManagement.bbnd.status}
              trend={kpiMetrics.stockManagement.bbnd.trend}
              subtitle={`₹${(kpiMetrics.stockManagement.bbnd.valueINR / 100000).toFixed(1)}L`}
              large
            />
          </div>
        </section>

        {/* Order Fulfillment Section */}
        <OrderFulfillmentMetrics
          data={kpiMetrics.orderFulfillment}
          onCFAClick={onCFADrillDown}
          onCustomerClick={onCustomerDrillDown}
          onOrderClick={onOrderDrillDown}
          onViewRootCause={onViewRootCause}
        />

        {/* Stock Management Section */}
        <StockManagementMetrics
          data={kpiMetrics.stockManagement}
          onCFAClick={onCFADrillDown}
          onSKUClick={onSKUDrillDown}
        />
      </div>
    </div>
  )
}
