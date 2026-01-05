// @ts-nocheck
import type { OverdueInvoicesMetric } from '@/types'
import { Building2, Factory, Warehouse } from 'lucide-react'

interface CompanyEntityBreakdownProps {
  data: OverdueInvoicesMetric['breakdown']
  onPlantClick?: (plantId: string) => void
  onCFAClick?: (cfaId: string) => void
  onSupplierClick?: (supplierId: string) => void
}

export function CompanyEntityBreakdown({
  data,
  onPlantClick,
  onCFAClick,
  onSupplierClick,
}: CompanyEntityBreakdownProps) {
  const getEntityIcon = (entityType: 'HO' | 'Plant' | 'CFA') => {
    switch (entityType) {
      case 'HO':
        return <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
      case 'Plant':
        return <Factory className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
      case 'CFA':
        return <Warehouse className="w-5 h-5 text-purple-600 dark:text-purple-400" />
    }
  }

  const handleEntityClick = (
    entityType: 'HO' | 'Plant' | 'CFA',
    entityId: string
  ) => {
    if (entityType === 'Plant') {
      onPlantClick?.(entityId)
    } else if (entityType === 'CFA') {
      onCFAClick?.(entityId)
    }
  }

  // Group by entity type
  const hoEntities = data.filter((e) => e.entityType === 'HO')
  const plantEntities = data.filter((e) => e.entityType === 'Plant')
  const cfaEntities = data.filter((e) => e.entityType === 'CFA')

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-100 dark:bg-blue-950/50 rounded-lg">
          <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        </div>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Payment Status by Company Entity
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Head Office */}
        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Head Office
            </h3>
          </div>

          {hoEntities.map((entity) => (
            <div key={entity.entityId} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-red-50 dark:bg-red-950/20 rounded-lg">
                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                    Overdue Invoices
                  </p>
                  <p className="text-2xl font-semibold text-red-700 dark:text-red-400">
                    {entity.count}
                  </p>
                </div>
                <div className="p-3 bg-red-50 dark:bg-red-950/20 rounded-lg">
                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                    Overdue Amount
                  </p>
                  <p className="text-2xl font-semibold text-red-700 dark:text-red-400">
                    ₹{(entity.amount / 10000000).toFixed(1)}Cr
                  </p>
                </div>
              </div>
              <div className="p-3 bg-amber-50 dark:bg-amber-950/20 rounded-lg">
                <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                  Avg Days Overdue
                </p>
                <p className="text-xl font-semibold text-amber-700 dark:text-amber-400">
                  {entity.avgDaysOverdue.toFixed(0)} days
                </p>
              </div>

              {/* Top Suppliers */}
              {entity.topSuppliers.length > 0 && (
                <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-2">
                    Top Overdue Suppliers
                  </p>
                  <div className="space-y-2">
                    {entity.topSuppliers.map((supplier) => (
                      <div
                        key={supplier.supplierId}
                        className="flex justify-between items-center text-sm"
                      >
                        <button
                          onClick={() => onSupplierClick?.(supplier.supplierId)}
                          className="text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 truncate"
                        >
                          {supplier.supplierName}
                        </button>
                        <span className="text-red-600 dark:text-red-400 font-medium ml-2">
                          ₹{(supplier.amount / 100000).toFixed(1)}L
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Plants */}
        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Factory className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Plants
            </h3>
          </div>

          <div className="space-y-4">
            {plantEntities.map((entity) => (
              <div
                key={entity.entityId}
                className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg"
              >
                <button
                  onClick={() =>
                    handleEntityClick(entity.entityType, entity.entityId)
                  }
                  className="text-base font-semibold text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 mb-3 block"
                >
                  {entity.entityName}
                </button>

                <div className="grid grid-cols-3 gap-2 mb-3">
                  <div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Invoices
                    </p>
                    <p className="text-lg font-semibold text-red-600 dark:text-red-400">
                      {entity.count}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Amount
                    </p>
                    <p className="text-lg font-semibold text-red-600 dark:text-red-400">
                      ₹{(entity.amount / 100000).toFixed(1)}L
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Avg Days
                    </p>
                    <p className="text-lg font-semibold text-amber-600 dark:text-amber-400">
                      {entity.avgDaysOverdue.toFixed(0)}
                    </p>
                  </div>
                </div>

                {/* Top Suppliers */}
                {entity.topSuppliers.length > 0 && (
                  <div className="space-y-1">
                    {entity.topSuppliers.slice(0, 2).map((supplier) => (
                      <button
                        key={supplier.supplierId}
                        onClick={() => onSupplierClick?.(supplier.supplierId)}
                        className="w-full flex justify-between text-xs p-2 bg-white dark:bg-slate-900 rounded hover:bg-slate-100 dark:hover:bg-slate-700"
                      >
                        <span className="text-slate-700 dark:text-slate-300 truncate">
                          {supplier.supplierName}
                        </span>
                        <span className="text-red-600 dark:text-red-400 font-medium ml-2">
                          ₹{(supplier.amount / 100000).toFixed(1)}L
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CFAs */}
        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Warehouse className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              CFAs
            </h3>
          </div>

          <div className="space-y-4">
            {cfaEntities.map((entity) => (
              <div
                key={entity.entityId}
                className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg"
              >
                <button
                  onClick={() =>
                    handleEntityClick(entity.entityType, entity.entityId)
                  }
                  className="text-base font-semibold text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 mb-3 block"
                >
                  {entity.entityName}
                </button>

                <div className="grid grid-cols-3 gap-2 mb-3">
                  <div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Invoices
                    </p>
                    <p className="text-lg font-semibold text-red-600 dark:text-red-400">
                      {entity.count}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Amount
                    </p>
                    <p className="text-lg font-semibold text-red-600 dark:text-red-400">
                      ₹{(entity.amount / 100000).toFixed(1)}L
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Avg Days
                    </p>
                    <p className="text-lg font-semibold text-amber-600 dark:text-amber-400">
                      {entity.avgDaysOverdue.toFixed(0)}
                    </p>
                  </div>
                </div>

                {/* Top Suppliers */}
                {entity.topSuppliers.length > 0 && (
                  <div className="space-y-1">
                    {entity.topSuppliers.slice(0, 2).map((supplier) => (
                      <button
                        key={supplier.supplierId}
                        onClick={() => onSupplierClick?.(supplier.supplierId)}
                        className="w-full flex justify-between text-xs p-2 bg-white dark:bg-slate-900 rounded hover:bg-slate-100 dark:hover:bg-slate-700"
                      >
                        <span className="text-slate-700 dark:text-slate-300 truncate">
                          {supplier.supplierName}
                        </span>
                        <span className="text-red-600 dark:text-red-400 font-medium ml-2">
                          ₹{(supplier.amount / 100000).toFixed(1)}L
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
