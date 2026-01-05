// @ts-nocheck
import type { PlantPerformanceProps, TimePeriod } from '@/types'
import { KPICard } from './KPICard'
import { ProductionMetrics } from './ProductionMetrics'
import { DispatchMetrics } from './DispatchMetrics'
import { InventoryMetrics } from './InventoryMetrics'
import { LogisticsMetrics } from './LogisticsMetrics'
import { QualityMetrics } from './QualityMetrics'

/**
 * Plant Performance Dashboard
 *
 * McKinsey-style executive dashboard displaying 15+ KPIs across production,
 * dispatch, inventory, logistics, and quality. All drill-down details are
 * visible upfront for rapid decision-making.
 *
 * Design Tokens Applied:
 * - Primary: blue (key actions, active states)
 * - Secondary: cyan (charts, highlights)
 * - Neutral: slate (backgrounds, text, borders)
 * - Typography: Inter (headings and body)
 */
export function PlantPerformanceDashboard({
  kpiMetrics,
  selectedPeriod = 'mtd',
  onPeriodChange,
  onPlantDrillDown,
  onLineDrillDown,
  onSKUDrillDown,
  onCFADrillDown,
  onViewRootCause,
  onExportPDF,
}: PlantPerformanceProps) {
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
              Plant Performance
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
              title="Production"
              value={kpiMetrics.production!.plantWiseProduction.ftd}
              unit="cases"
              target={kpiMetrics.production!.plantWiseProduction.target}
              status={kpiMetrics.production!.plantWiseProduction.status}
              trend={kpiMetrics.production!.plantWiseProduction.trend}
              subtitle="FTD"
              large
            />
            <KPICard
              title="Dispatch"
              value={kpiMetrics.dispatch!.plantWiseDispatch.ftd}
              unit="cases"
              target={kpiMetrics.dispatch!.plantWiseDispatch.target}
              status={kpiMetrics.dispatch!.plantWiseDispatch.status}
              trend={kpiMetrics.dispatch!.plantWiseDispatch.trend}
              subtitle="FTD"
              large
            />
            <KPICard
              title="OTIF%"
              value={kpiMetrics.dispatch!.otifPercentage.value}
              unit="%"
              target={kpiMetrics.dispatch!.otifPercentage.target}
              status={kpiMetrics.dispatch!.otifPercentage.status}
              trend={kpiMetrics.dispatch!.otifPercentage.trend}
              subtitle="MTD"
              large
            />
            <KPICard
              title="Carton Fill Rate"
              value={kpiMetrics.dispatch!.cartonFillRate.value}
              unit="%"
              target={kpiMetrics.dispatch!.cartonFillRate.target}
              status={kpiMetrics.dispatch!.cartonFillRate.status}
              subtitle="MTD"
              large
            />
          </div>
        </section>

        {/* Production Metrics Section */}
        <ProductionMetrics
          data={kpiMetrics.production!}
          onPlantClick={onPlantDrillDown}
          onLineClick={onLineDrillDown}
        />

        {/* Dispatch & Fulfillment Section */}
        <DispatchMetrics
          data={kpiMetrics.dispatch!}
          onCFAClick={onCFADrillDown}
          onViewRootCause={onViewRootCause}
        />

        {/* Inventory & Raw Materials Section */}
        <InventoryMetrics
          data={kpiMetrics.inventory!}
          onSKUClick={onSKUDrillDown}
          onViewRootCause={onViewRootCause}
        />

        {/* Logistics Section */}
        <LogisticsMetrics
          data={kpiMetrics.logistics!}
          onCFAClick={onCFADrillDown}
        />

        {/* Quality Section */}
        <QualityMetrics
          data={kpiMetrics.quality!}
          onPlantClick={onPlantDrillDown}
          onSKUClick={onSKUDrillDown}
        />
      </div>
    </div>
  )
}
