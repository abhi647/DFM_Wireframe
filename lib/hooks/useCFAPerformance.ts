'use client'

import { useQuery } from '@tanstack/react-query'
import { getCFAPerformanceData } from '@/lib/api/cfa-performance'
import type { TimePeriod } from '@/types'

export function useCFAPerformance(period: TimePeriod) {
  return useQuery({
    queryKey: ['cfa-performance', period],
    queryFn: () => getCFAPerformanceData(period),
    staleTime: 60 * 1000,
  })
}
