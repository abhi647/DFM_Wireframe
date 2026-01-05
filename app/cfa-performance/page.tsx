'use client'

import { DashboardShell } from '@/components/DashboardShell'
import { CFAPerformanceDashboard } from '@/components/cfa-performance'
import { useCFAPerformance } from '@/lib/hooks/useCFAPerformance'
import { useMasterData } from '@/lib/hooks/useMasterData'
import { useState } from 'react'
import type { TimePeriod } from '@/types'

export default function CFAPerformancePage() {
  const [period, setPeriod] = useState<TimePeriod>('mtd')

  const { data: kpiData, isLoading: kpiLoading } = useCFAPerformance(period)
  const { data: masterData, isLoading: masterLoading } = useMasterData()

  const isLoading = kpiLoading || masterLoading

  if (isLoading) {
    return (
      <DashboardShell>
        <div className="p-6 max-w-7xl mx-auto">
          <div className="animate-pulse">Loading CFA performance data...</div>
        </div>
      </DashboardShell>
    )
  }

  if (!kpiData || !masterData) {
    return (
      <DashboardShell>
        <div className="p-6 max-w-7xl mx-auto">
          <div className="text-red-600 dark:text-red-400">Failed to load data</div>
        </div>
      </DashboardShell>
    )
  }

  // Event handlers (all console.log)
  const handlePeriodChange = (newPeriod: TimePeriod) => setPeriod(newPeriod)
  const handleCFADrillDown = (cfaId: string) => console.log('CFA drill-down:', cfaId)
  const handleCustomerDrillDown = (customerId: string) => console.log('Customer drill-down:', customerId)
  const handleOrderDrillDown = (orderId: string) => console.log('Order drill-down:', orderId)
  const handleSKUDrillDown = (skuId: string) => console.log('SKU drill-down:', skuId)
  const handleViewRootCause = (metric: string, breakdown: string) =>
    console.log('View root cause:', metric, breakdown)
  const handleExportPDF = () => console.log('Export PDF clicked')

  return (
    <DashboardShell>
      <CFAPerformanceDashboard
        cfas={masterData.cfas}
        orders={[]}
        skus={masterData.skus}
        batches={[]}
        kpiMetrics={kpiData}
        selectedPeriod={period}
        onPeriodChange={handlePeriodChange}
        onCFADrillDown={handleCFADrillDown}
        onOrderDrillDown={handleOrderDrillDown}
        onCustomerDrillDown={handleCustomerDrillDown}
        onSKUDrillDown={handleSKUDrillDown}
        onViewRootCause={handleViewRootCause}
        onExportPDF={handleExportPDF}
      />
    </DashboardShell>
  )
}
