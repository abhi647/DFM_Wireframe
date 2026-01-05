// @ts-nocheck
import type { SupplierPaymentStatusMetric } from '@/types'
import { Users, Download, AlertCircle, AlertTriangle, CheckCircle } from 'lucide-react'

interface SupplierPaymentAnalysisProps {
  data: SupplierPaymentStatusMetric['breakdown']
  onSupplierClick?: (supplierId: string) => void
  onExportCSV?: () => void
}

export function SupplierPaymentAnalysis({
  data,
  onSupplierClick,
  onExportCSV,
}: SupplierPaymentAnalysisProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'On Time':
        return <CheckCircle className="w-4 h-4 text-emerald-500" />
      case 'Warning':
        return <AlertTriangle className="w-4 h-4 text-amber-500" />
      case 'Critical':
        return <AlertCircle className="w-4 h-4 text-red-500" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'On Time':
        return 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20'
      case 'Warning':
        return 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20'
      case 'Critical':
        return 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/20'
      default:
        return 'text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800'
    }
  }

  // Sort by overdue amount descending
  const sortedData = [...data].sort((a, b) => b.overdueAmount - a.overdueAmount)

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 dark:bg-blue-950/50 rounded-lg">
            <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Supplier Payment Analysis
          </h2>
        </div>
        <button
          onClick={onExportCSV}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-950/40 transition-colors"
        >
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className="text-left py-3 px-4 font-medium text-slate-600 dark:text-slate-400">
                  Supplier
                </th>
                <th className="text-left py-3 px-4 font-medium text-slate-600 dark:text-slate-400">
                  Category
                </th>
                <th className="text-left py-3 px-4 font-medium text-slate-600 dark:text-slate-400">
                  Payment Terms
                </th>
                <th className="text-right py-3 px-4 font-medium text-slate-600 dark:text-slate-400">
                  Total Invoices
                </th>
                <th className="text-right py-3 px-4 font-medium text-slate-600 dark:text-slate-400">
                  Overdue Invoices
                </th>
                <th className="text-right py-3 px-4 font-medium text-slate-600 dark:text-slate-400">
                  Overdue Amount
                </th>
                <th className="text-right py-3 px-4 font-medium text-slate-600 dark:text-slate-400">
                  Avg Days Overdue
                </th>
                <th className="text-left py-3 px-4 font-medium text-slate-600 dark:text-slate-400">
                  Oldest Invoice
                </th>
                <th className="text-center py-3 px-4 font-medium text-slate-600 dark:text-slate-400">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {sortedData.map((supplier) => (
                <tr
                  key={supplier.supplierId}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <td className="py-3 px-4">
                    <button
                      onClick={() => onSupplierClick?.(supplier.supplierId)}
                      className="font-medium text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      {supplier.supplierName}
                    </button>
                  </td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                    {supplier.category}
                  </td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                    {supplier.paymentTerms}
                  </td>
                  <td className="py-3 px-4 text-right text-slate-900 dark:text-slate-100">
                    {supplier.totalInvoices}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span
                      className={`font-semibold ${
                        supplier.overdueInvoices > 0
                          ? 'text-red-600 dark:text-red-400'
                          : 'text-slate-500 dark:text-slate-500'
                      }`}
                    >
                      {supplier.overdueInvoices}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span
                      className={`font-semibold ${
                        supplier.overdueAmount > 0
                          ? 'text-red-600 dark:text-red-400'
                          : 'text-slate-500 dark:text-slate-500'
                      }`}
                    >
                      {supplier.overdueAmount > 0
                        ? `₹${(supplier.overdueAmount / 100000).toFixed(1)}L`
                        : '—'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span
                      className={`font-semibold ${
                        supplier.avgDaysOverdue > 0
                          ? supplier.avgDaysOverdue >= 15
                            ? 'text-red-600 dark:text-red-400'
                            : 'text-amber-600 dark:text-amber-400'
                          : 'text-slate-500 dark:text-slate-500'
                      }`}
                    >
                      {supplier.avgDaysOverdue > 0
                        ? `${supplier.avgDaysOverdue.toFixed(0)}d`
                        : '—'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-400 text-xs">
                    {new Date(supplier.oldestInvoiceDate).toLocaleDateString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-1">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                          supplier.status
                        )}`}
                      >
                        {getStatusIcon(supplier.status)}
                        {supplier.status}
                      </span>
                    </div>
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
