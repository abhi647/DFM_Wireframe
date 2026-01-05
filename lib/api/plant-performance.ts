import type { TimePeriod, Plant, ProductionLine, SKU, CFA, Supplier } from '@/types'

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export async function getPlantPerformanceData(period: TimePeriod) {
  // Simulate API delay
  await delay(300)

  // Load appropriate JSON file based on period
  switch (period) {
    case 'today':
      return (await import('@/lib/data/mock/plant-performance/today.json')).default as any
    case 'mtd':
      return (await import('@/lib/data/mock/plant-performance/mtd.json')).default as any
    case 'last-7-days':
      return (await import('@/lib/data/mock/plant-performance/last7days.json')).default as any
    case 'last-30-days':
      return (await import('@/lib/data/mock/plant-performance/last30days.json')).default as any
    default:
      return (await import('@/lib/data/mock/plant-performance/mtd.json')).default as any
  }
}

interface MasterData {
  plants: Plant[]
  productionLines: ProductionLine[]
  skus: SKU[]
  cfas: CFA[]
  suppliers: Supplier[]
}

export async function getMasterData(): Promise<MasterData> {
  await delay(200)
  const data = (await import('@/lib/data/mock/plant-performance/master-data.json')).default
  return data as MasterData
}
