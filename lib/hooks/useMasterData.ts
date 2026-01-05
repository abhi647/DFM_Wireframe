'use client'

import { useQuery } from '@tanstack/react-query'
import { getMasterData } from '@/lib/api/plant-performance'

export function useMasterData() {
  return useQuery({
    queryKey: ['master-data'],
    queryFn: getMasterData,
    staleTime: 5 * 60 * 1000, // 5 minutes - master data changes rarely
  })
}
