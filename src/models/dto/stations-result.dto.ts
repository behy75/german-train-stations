import type { IStationDto } from './station.dto'

export interface IStationsResultDto {
  stations: IStationDto[]
  isLoading: boolean
  error: string | null
  refetch: () => void
}
