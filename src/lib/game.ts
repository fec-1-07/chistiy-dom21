import type { Checkin, User } from "@prisma/client";

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function yesterdayISO(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function calcStreak(lastDate: string | null, currentStreak: number): number {
  const today = todayISO();
  const yesterday = yesterdayISO();
  if (!lastDate) return 1;
  if (lastDate === today) return currentStreak;
  if (lastDate === yesterday) return currentStreak + 1;
  return 1;
}

export function calcWellnessDelta(checkin: {
  sleep: string;
  stress: number;
  water: boolean;
  movement: boolean;
  homeAction: string;
}): number {
  let delta = 4;
  if (checkin.sleep === "ok") delta += 3;
  delta += Math.max(0, 6 - checkin.stress);
  if (checkin.water) delta += 2;
  if (checkin.movement) delta += 2;
  if (checkin.homeAction === "done") delta += 3;
  return delta;
}

export function scoreLabel(score: number): string {
  if (score >= 85) return "СИСТЕМА ЧИСТА";
  if (score >= 60) return "СТАБИЛЬНО";
  if (score >= 35) return "ПЕРЕСТРОЙКА";
  return "СТАРТ";
}

export function slugify(_name: string, suffix: string): string {
  return `cd21-${suffix.slice(0, 8)}`;
}

export type UserWithCheckins = User & { checkins: Checkin[] };
