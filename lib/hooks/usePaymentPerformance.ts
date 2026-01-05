'use client'

import { useQuery } from '@tanstack/react-query'
import { getPaymentPerformanceData } from '@/lib/api/payment-performance'
import type { TimePeriod } from '@/types'

export function usePaymentPerformance(period: TimePeriod) {
  return useQuery({
    queryKey: ['payment-performance', period],
    queryFn: () => getPaymentPerformanceData(period),
    staleTime: 60 * 1000,
  })
}
