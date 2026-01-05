// @ts-nocheck
import type { PaymentPerformanceProps, TimePeriod } from '@/types'
import { KPICard } from '../plant-performance/KPICard'
import { CompanyEntityBreakdown } from './CompanyEntityBreakdown'
import { SupplierPaymentAnalysis } from './SupplierPaymentAnalysis'
import { AgingAnalysis } from './AgingAnalysis'

/**
 * Payment Performance Dashboard
 *
 * McKinsey-style executive dashboard displaying supplier payment status and overdue obligations.
 * All drill-down details are visible upfront for rapid decision-making.
 *
 * Design Tokens Applied:
 * - Primary: blue (key actions, active states)
 * - Secondary: cyan (charts, highlights)
 * - Neutral: slate (backgrounds, text, borders)
 * - Typography: Inter (headings and body)
 */
export function PaymentPerformanceDashboard({
  kpiMetrics,
  selectedPeriod = 'mtd',
  onPeriodChange,
  onSupplierDrillDown,
  onPlantDrillDown,
  onCFADrillDown,
  onInvoiceDrillDown,
  onExportPDF,
  onExportSupplierCSV,
}: PaymentPerformanceProps) {
  const periods: Array<{ value: TimePeriod; label: string }> = [
    { value: 'today', label: 'Today' },
    { value: 'mtd', label: 'MTD' },
    { value: 'last7days', label: 'Last 7 Days' },
    { value: 'last30days', label: 'Last 30 Days' },
  ]

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Time Period Filter Bar */}
      <div className="sticky top-0 z-40 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-[1600px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
              Payment Performance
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard
              title="Overdue Invoices"
              value={kpiMetrics.overdueInvoices.value}
              unit=""
              status={kpiMetrics.overdueInvoices.status}
              trend={kpiMetrics.overdueInvoices.trend}
              subtitle="Bills Outstanding"
              large
            />
            <KPICard
              title="Overdue Amount"
              value={kpiMetrics.overdueAmount.value}
              unit="Cr"
              status={kpiMetrics.overdueAmount.status}
              trend={kpiMetrics.overdueAmount.trend}
              subtitle="INR"
              large
            />
            <KPICard
              title="Avg Days Overdue"
              value={kpiMetrics.avgDaysOverdue.value}
              unit="days"
              status={kpiMetrics.avgDaysOverdue.status}
              trend={kpiMetrics.avgDaysOverdue.trend}
              subtitle="Payment Delay"
              large
            />
            <KPICard
              title="Suppliers On Time"
              value={kpiMetrics.supplierPaymentStatus.value}
              unit="%"
              status={kpiMetrics.supplierPaymentStatus.status}
              trend={kpiMetrics.supplierPaymentStatus.trend}
              subtitle={`${kpiMetrics.supplierPaymentStatus.onTimeCount} of ${
                kpiMetrics.supplierPaymentStatus.onTimeCount +
                kpiMetrics.supplierPaymentStatus.lateCount
              } suppliers`}
              large
            />
          </div>
        </section>

        {/* Company Entity Breakdown */}
        <CompanyEntityBreakdown
          data={kpiMetrics.overdueInvoices.breakdown}
          onPlantClick={onPlantDrillDown}
          onCFAClick={onCFADrillDown}
          onSupplierClick={onSupplierDrillDown}
        />

        {/* Supplier Payment Analysis */}
        <SupplierPaymentAnalysis
          data={kpiMetrics.supplierPaymentStatus.breakdown}
          onSupplierClick={onSupplierDrillDown}
          onExportCSV={onExportSupplierCSV}
        />

        {/* Aging Analysis */}
        <AgingAnalysis data={kpiMetrics.agingAnalysis} />
      </div>
    </div>
  )
}
