export type Range = "7D" | "30D" | "90D";

export const rangeDays: Record<Range, number> = { "7D": 7, "30D": 30, "90D": 90 };

export function revenueSeries(days: number) {
  return Array.from({ length: days }, (_, i) => {
    const trend = 900 + i * (1400 / days);
    const weekly = Math.sin((i / 7) * Math.PI * 2) * 140;
    const noise = ((i * 37 + days) % 13) * 18;
    return Math.round(trend + weekly + noise);
  });
}

export function summarize(series: number[]) {
  const revenue = series.reduce((sum, value) => sum + value, 0);
  const orders = Math.round(revenue / 42);
  const half = Math.floor(series.length / 2);
  const first = series.slice(0, half).reduce((a, b) => a + b, 0);
  const second = series.slice(half).reduce((a, b) => a + b, 0);
  const growth = first ? ((second - first) / first) * 100 : 0;
  return { revenue, orders, average: orders ? revenue / orders : 0, growth };
}

export function toPath(series: number[], width: number, height: number) {
  const max = Math.max(...series);
  const min = Math.min(...series);
  const span = max - min || 1;
  return series
    .map((value, index) => {
      const x = series.length === 1 ? 0 : (index / (series.length - 1)) * width;
      const y = height - ((value - min) / span) * (height - 16) - 8;
      return `${index === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

export type Slot = { time: string; booked: boolean };

export const bookingDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const times = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00"];

export function slotsFor(dayIndex: number): Slot[] {
  return times.map((time, index) => ({ time, booked: (dayIndex * 2 + index) % 4 === 0 }));
}

export function bookingReference(service: string, day: string, time: string) {
  return `BK-${service.slice(0, 2).toUpperCase()}${day.toUpperCase()}${time.replace(":", "")}`;
}
