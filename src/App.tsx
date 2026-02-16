import { useState, useMemo } from "react";
import { useStations } from "./hooks/stations.hook";
import { MapView } from "./components/MapView";
import { StationsList } from "./components/StationsList";
import { CityFilter } from "./components/CityFilter";
import { getUniqueCities, filterStationsByCity } from "./utils";
import type { IStationDto } from "./models";

function App() {
  const { stations, isLoading, error, refetch } = useStations();
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedStation, setSelectedStation] = useState<IStationDto | null>(
    null,
  );

  const cities = useMemo(() => getUniqueCities(stations), [stations]);
  const filteredStations = useMemo(
    () => filterStationsByCity(stations, selectedCity),
    [stations, selectedCity],
  );

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="inline-block h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-emerald-600" />
          <p className="mt-4 text-slate-600">Loading stations...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-6 text-center">
          <p className="text-red-600 font-medium">Error loading stations</p>
          <p className="mt-2 text-slate-600 text-sm">{error}</p>
          <button
            type="button"
            onClick={refetch}
            className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6">
          <h1 className="text-xl font-bold text-slate-900">
            German Train Stations
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            PANTOhealth Frontend Assignment
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6">
        <div className="mb-4">
          <CityFilter
            cities={cities}
            selectedCity={selectedCity}
            onCityChange={(city) => {
              setSelectedCity(city);
              setSelectedStation(null);
            }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="h-[500px] bg-white rounded-lg shadow-sm overflow-hidden">
              <MapView
                stations={filteredStations}
                selectedStation={selectedStation}
              />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100">
              <h2 className="font-semibold text-slate-900">Stations</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {filteredStations.length} station
                {filteredStations.length !== 1 ? "s" : ""}
              </p>
            </div>
            <StationsList
              stations={filteredStations}
              selectedStationId={selectedStation?.id ?? null}
              onStationSelect={(station) => setSelectedStation(station)}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
