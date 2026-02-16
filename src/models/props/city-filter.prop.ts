export interface ICityFilterProps {
  cities: string[]
  selectedCity: string
  onCityChange: (city: string) => void
}
