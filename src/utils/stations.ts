import type { IStationDto } from '../models'

export function getUniqueCities(stations: IStationDto[]): string[] {
  const citySet = new Set(stations.map((s) => s.city))
  return Array.from(citySet).sort()
}

export function filterStationsByCity(
  stations: IStationDto[],
  city: string
): IStationDto[] {
  if (!city) return stations
  return stations.filter((s) => s.city === city)
}
