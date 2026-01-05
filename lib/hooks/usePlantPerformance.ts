'use client'

import { useQuery } from '@tanstack/react-query'
import { getPlantPerformanceData } from '@/lib/api/plant-performance'
import type { TimePeriod } from '@/types'

export function usePlantPerformance(period: TimePeriod) {
  return useQuery({
    queryKey: ['plant-performance', period],
    queryFn: () => getPlantPerformanceData(period),
    staleTime: 60 * 1000,
  })
}
