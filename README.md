# German Train Stations

Map view of train stations in Germany. Data from GitHub Gist, filter by city, click a station to zoom.

PANTOhealth frontend assignment.

## Run

```bash
npm install
npm run dev
```

http://localhost:5173

```bash
npm run build    # production
npm run preview  # preview build
npm run test     # vitest
```

## Stack

React 19, TypeScript, Vite, Leaflet, Tailwind v4, TanStack Query, Vitest.

## Structure

```
src/
├── services/
│   └── queries/
│       ├── stations.queries.ts
│       └── stations.queries.test.ts
├── constants/
│   ├── api.ts
│   ├── map.ts
│   └── leaflet.ts
├── models/
│   ├── dto/           # IStationDto, IStationsResultDto
│   └── props/         # component props
├── utils/
│   └── stations.ts    # getUniqueCities, filterStationsByCity
├── hooks/
│   └── stations.hook.ts   # useStations (useQuery)
├── components/
│   ├── MapView.tsx
│   ├── StationsList.tsx
│   └── CityFilter.tsx
├── App.tsx
├── main.tsx
└── index.css
```

Data: https://gist.githubusercontent.com/neysidev/bbd40032f0f4e167a1e6a8b3e99a490c/raw

## Deploy

Vercel or Netlify. Build: `npm run build`, output: `dist`.

---

[behy75](https://github.com/behy75)
