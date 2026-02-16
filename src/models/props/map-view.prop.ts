import type { IStationDto } from '../dto/station.dto'

export interface IMapViewProps {
  stations: IStationDto[]
  selectedStation: IStationDto | null
}
