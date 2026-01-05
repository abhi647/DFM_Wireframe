import { Plant, CFA, Supplier } from '@/types'
import plantsData from './mock/plants.json'
import cfasData from './mock/cfas.json'
import suppliersData from './mock/suppliers.json'
import kpiMetricsData from './mock/kpi-metrics.json'
import userData from './mock/user.json'

export const mockUser = userData

export const mockPlants: Plant[] = plantsData as Plant[]
export const mockCFAs: CFA[] = cfasData as CFA[]
export const mockSuppliers: Supplier[] = suppliersData as Supplier[]
export const mockKPIMetrics = kpiMetricsData as any // Type as needed

export async function getMockData<T>(entity: string): Promise<T[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300))

  switch (entity) {
    case 'plants':
      return mockPlants as T[]
    case 'cfas':
      return mockCFAs as T[]
    case 'suppliers':
      return mockSuppliers as T[]
    default:
      return []
  }
}
