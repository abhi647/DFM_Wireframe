import type { TimePeriod } from '@/types'

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export async function getCFAPerformanceData(period: TimePeriod) {
  await delay(300)

  switch (period) {
    case 'today':
      return (await import('@/lib/data/mock/cfa-performance/today.json')).default as any
    case 'mtd':
      return (await import('@/lib/data/mock/cfa-performance/mtd.json')).default as any
    case 'last-7-days':
      return (await import('@/lib/data/mock/cfa-performance/last7days.json')).default as any
    case 'last-30-days':
      return (await import('@/lib/data/mock/cfa-performance/last30days.json')).default as any
  }
}
