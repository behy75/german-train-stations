import type { ICityFilterProps } from '../models'

export function CityFilter({
  cities,
  selectedCity,
  onCityChange,
}: ICityFilterProps) {
  return (
    <div className="flex items-center gap-2">
      <label
        htmlFor="city-filter"
        className="text-sm font-medium text-slate-700 whitespace-nowrap"
      >
        Filter by city:
      </label>
      <select
        id="city-filter"
        value={selectedCity}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onCityChange(e.target.value)}
        className="flex-1 min-w-0 px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
      >
        <option value="">All cities</option>
        {cities.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>
    </div>
  )
}
