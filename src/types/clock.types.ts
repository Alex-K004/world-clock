export interface ClockData {
  id: string;
  city: string;
  timezone: number; // смещение в часах от UTC
}

export interface ClockProps {
  clock: ClockData;
  onRemove: (id: string) => void;
}