import { useEffect } from 'react'
import { useMap } from 'react-leaflet'
import type { IStationDto } from '../models'
import { ZOOM_ON_SELECT } from '../constants'

export function useMapFlyTo(station: IStationDto | null): void {
  const map = useMap()

  useEffect(() => {
    if (station) {
      map.flyTo([station.lat, station.lng], ZOOM_ON_SELECT, { duration: 0.5 })
    }
  }, [station, map])
}
