"use client";

import { useCallback, useEffect, useState } from "react";
import { getDeviceId, getUserId, setUserId } from "@/lib/device";

export type MeResponse = {
  user: {
    id: string;
    name: string;
    slug: string;
    streak: number;
    wellnessScore: number;
    challengeDay: number;
    leaderInterest: boolean;
    checkins: { date: string }[];
    pair: {
      code: string;
      streakDays: number;
      members: { name: string; streak: number }[];
    } | null;
    referrer: { name: string; slug: string } | null;
  } | null;
  checkedInToday: boolean;
  todayChallenge: { day: number; title: string; action: string; hint?: string };
  referralCount: number;
};

export function useUser() {
  const [data, setData] = useState<MeResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const deviceId = getDeviceId();
    if (!deviceId) {
      setLoading(false);
      return;
    }
    const res = await fetch(`/api/me?deviceId=${encodeURIComponent(deviceId)}`);
    const json = (await res.json()) as MeResponse;
    setData(json);
    if (json.user) setUserId(json.user.id);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { data, loading, refresh, deviceId: getDeviceId(), userId: getUserId() };
}

export async function registerUser(name: string, refSlug?: string) {
  const deviceId = getDeviceId();
  const res = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, deviceId, refSlug }),
  });
  const json = await res.json();
  if (json.user) setUserId(json.user.id);
  return json.user;
}
