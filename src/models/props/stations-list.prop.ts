import type { IStationDto } from '../dto/station.dto'

export interface IStationsListProps {
  stations: IStationDto[]
  selectedStationId: number | null
  onStationSelect: (station: IStationDto) => void
}
