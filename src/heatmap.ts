import type { Stats } from "./data.js";

export type Level = "off" | "dim" | "mid" | "bright";

export type Cell = {
  x: number; // week column, 0 = oldest shown
  y: number; // weekday row, 0 = Sunday
  level: Level;
  count: number;
  date: string;
};

export function toCells(weeks: Stats["coloredWeeks"], limit = weeks.length): Cell[] {
  return weeks.slice(-limit).flatMap((week, x) =>
    week.days.map((day) => ({
      x,
      y: new Date(`${day.date}T00:00:00Z`).getUTCDay(),
      level: day.level as Level,
      count: day.count,
      date: day.date,
    })),
  );
}