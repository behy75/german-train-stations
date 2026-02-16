import { useMapFlyTo } from "../hooks/useMapFlyTo.hook";
import type { IStationDto } from "../models";

interface MapFlyToProps {
  station: IStationDto | null;
}

export function MapFlyTo({ station }: MapFlyToProps) {
  useMapFlyTo(station);
  return null;
}
