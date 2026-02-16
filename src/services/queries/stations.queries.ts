import type { IStationDto } from '../../models'
import { STATIONS_API_URL } from '../../constants'

export async function fetchStations(): Promise<IStationDto[]> {
  const response = await fetch(STATIONS_API_URL)

  if (!response.ok) {
    throw new Error(`Failed to fetch stations: ${response.statusText}`)
  }

  const data = await response.json()

  if (!Array.isArray(data)) {
    throw new Error('Invalid data format: expected array of stations')
  }

  return data as IStationDto[]
}
