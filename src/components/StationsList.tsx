import type { IStationsListProps } from '../models'

export function StationsList({
  stations,
  selectedStationId,
  onStationSelect,
}: IStationsListProps) {
  if (stations.length === 0) {
    return (
      <div className="p-4 text-center text-slate-500">
        No stations match the filter
      </div>
    )
  }

  return (
    <ul className="divide-y divide-slate-100 overflow-y-auto max-h-[400px]">
      {stations.map((station) => (
        <li key={station.id}>
          <button
            type="button"
            onClick={() => onStationSelect(station)}
            className={`w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors ${
              selectedStationId === station.id
                ? 'bg-emerald-50 border-l-4 border-emerald-500'
                : ''
            }`}
          >
            <div className="font-medium text-slate-900">{station.name}</div>
            <div className="text-sm text-slate-500">{station.city}</div>
          </button>
        </li>
      ))}
    </ul>
  )
}
