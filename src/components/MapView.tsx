import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import {
  MAP_CENTER,
  DEFAULT_ZOOM,
  TILE_LAYER,
  MARKER_ICON,
} from '../constants'
import { MapFlyTo } from './MapFlyTo'
import type { IMapViewProps } from '../models'
import 'leaflet/dist/leaflet.css'

L.Marker.prototype.options.icon = L.icon(MARKER_ICON)

export function MapView({ stations, selectedStation }: IMapViewProps) {
  return (
    <div className="h-full w-full rounded-lg overflow-hidden border border-slate-200 shadow-sm">
      <MapContainer
        center={MAP_CENTER}
        zoom={DEFAULT_ZOOM}
        className="h-full w-full"
        scrollWheelZoom={true}
      >
        <TileLayer attribution={TILE_LAYER.attribution} url={TILE_LAYER.url} />
        <MapFlyTo station={selectedStation} />
        {stations.map((station) => (
          <Marker key={station.id} position={[station.lat, station.lng]}>
            <Popup>
              <div className="font-medium">{station.name}</div>
              <div className="text-sm text-slate-600">{station.city}</div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
