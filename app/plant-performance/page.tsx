'use client'

import { DashboardShell } from '@/components/DashboardShell'
import { PlantPerformanceDashboard } from '@/components/plant-performance'
import { usePlantPerformance } from '@/lib/hooks/usePlantPerformance'
import { useMasterData } from '@/lib/hooks/useMasterData'
import { useState } from 'react'
import type { TimePeriod } from '@/types'

export default function PlantPerformancePage() {
  const [period, setPeriod] = useState<TimePeriod>('mtd')

  const { data: kpiData, isLoading: kpiLoading } = usePlantPerformance(period)
  const { data: masterData, isLoading: masterLoading } = useMasterData()

  const isLoading = kpiLoading || masterLoading

  if (isLoading) {
    return (
      <DashboardShell>
        <div className="p-6 max-w-7xl mx-auto">
          <div className="flex items-center justify-center h-64">
            <div className="text-slate-600 dark:text-slate-400">Loading plant performance data...</div>
          </div>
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

  const handlePeriodChange = (newPeriod: TimePeriod) => {
    setPeriod(newPeriod)
  }

  const handlePlantDrillDown = (plantId: string) => {
    console.log('Plant drill-down:', plantId)
  }

  const handleLineDrillDown = (lineId: string) => {
    console.log('Line drill-down:', lineId)
  }

  const handleSKUDrillDown = (skuId: string) => {
    console.log('SKU drill-down:', skuId)
  }

  const handleCFADrillDown = (cfaId: string) => {
    console.log('CFA drill-down:', cfaId)
  }

  const handleViewRootCause = (metric: string, breakdown: string) => {
    console.log('View root cause:', metric, breakdown)
  }

  const handleExportPDF = () => {
    console.log('Export PDF clicked')
  }

  return (
    <DashboardShell>
      <PlantPerformanceDashboard
        plants={masterData.plants}
        productionLines={masterData.productionLines}
        skus={masterData.skus}
        batches={[]}
        trucks={[]}
        kpiMetrics={kpiData}
        selectedPeriod={period}
        onPeriodChange={handlePeriodChange}
        onPlantDrillDown={handlePlantDrillDown}
        onLineDrillDown={handleLineDrillDown}
        onSKUDrillDown={handleSKUDrillDown}
        onExportPDF={handleExportPDF}
      />
    </DashboardShell>
  )
}
