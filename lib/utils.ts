import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { ActivityDay, ActivityLevel } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Generate a 16-week mock contribution graph */
export function generateActivityData(): ActivityDay[] {
  const days: ActivityDay[] = [];
  const today = new Date();

  for (let i = 111; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);

    // Weekend bias toward 0; random spike probability
    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const rand = Math.random();

    let level: ActivityLevel = 0;
    let count = 0;

    if (!isWeekend) {
      if (rand < 0.15) { level = 0; count = 0; }
      else if (rand < 0.4) { level = 1; count = Math.floor(Math.random() * 3) + 1; }
      else if (rand < 0.65) { level = 2; count = Math.floor(Math.random() * 5) + 3; }
      else if (rand < 0.85) { level = 3; count = Math.floor(Math.random() * 5) + 6; }
      else { level = 4; count = Math.floor(Math.random() * 8) + 10; }
    } else {
      if (rand < 0.65) { level = 0; count = 0; }
      else if (rand < 0.85) { level = 1; count = Math.floor(Math.random() * 2) + 1; }
      else { level = 2; count = Math.floor(Math.random() * 3) + 2; }
    }

    days.push({
      date: date.toISOString().split("T")[0],
      level,
      count,
    });
  }

  return days;
}

/** Compute streak from today backwards */
export function computeStreak(days: ActivityDay[]): number {
  const sorted = [...days].sort((a, b) => b.date.localeCompare(a.date));
  let streak = 0;
  for (const day of sorted) {
    if (day.count > 0) streak++;
    else break;
  }
  return streak;
}
