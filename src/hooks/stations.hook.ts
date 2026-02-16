import { useQuery } from '@tanstack/react-query'
import { fetchStations } from '../services'
import type { IStationsResultDto } from '../models'

const STATIONS_QUERY_KEY = ['stations'] as const

export function useStations(): IStationsResultDto {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: STATIONS_QUERY_KEY,
    queryFn: fetchStations,
  })

  return {
    stations: data ?? [],
    isLoading,
    error: error instanceof Error ? error.message : null,
    refetch: () => refetch(),
  }
}
