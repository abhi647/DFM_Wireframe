'use client'

import { DashboardShell } from '@/components/DashboardShell'
import { PaymentPerformanceDashboard } from '@/components/payment-performance'
import { usePaymentPerformance } from '@/lib/hooks/usePaymentPerformance'
import { useMasterData } from '@/lib/hooks/useMasterData'
import { useState } from 'react'
import type { TimePeriod } from '@/types'

export default function PaymentPerformancePage() {
  const [period, setPeriod] = useState<TimePeriod>('mtd')

  const { data: kpiData, isLoading: kpiLoading } = usePaymentPerformance(period)
  const { data: masterData, isLoading: masterLoading } = useMasterData()

  const isLoading = kpiLoading || masterLoading

  if (isLoading) {
    return (
      <DashboardShell>
        <div className="p-6 max-w-7xl mx-auto">
          <div className="animate-pulse">Loading payment performance data...</div>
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
  const handleSupplierDrillDown = (supplierId: string) => console.log('Supplier drill-down:', supplierId)
  const handlePlantDrillDown = (plantId: string) => console.log('Plant drill-down:', plantId)
  const handleCFADrillDown = (cfaId: string) => console.log('CFA drill-down:', cfaId)
  const handleInvoiceDrillDown = (invoiceId: string) => console.log('Invoice drill-down:', invoiceId)
  const handleExportPDF = () => console.log('Export PDF clicked')
  const handleExportSupplierCSV = () => console.log('Export Supplier CSV clicked')

  return (
    <DashboardShell>
      <PaymentPerformanceDashboard
        suppliers={masterData.suppliers || []}
        invoices={[]}
        plants={masterData.plants}
        cfas={masterData.cfas}
        kpiMetrics={kpiData}
        selectedPeriod={period}
        onPeriodChange={handlePeriodChange}
        onSupplierDrillDown={handleSupplierDrillDown}
        onPlantDrillDown={handlePlantDrillDown}
        onCFADrillDown={handleCFADrillDown}
        onInvoiceDrillDown={handleInvoiceDrillDown}
        onExportPDF={handleExportPDF}
        onExportSupplierCSV={handleExportSupplierCSV}
      />
    </DashboardShell>
  )
}
