import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import {
  calcStreak,
  calcWellnessDelta,
  todayISO,
  yesterdayISO,
} from "@/lib/game";

const schema = z.object({
  deviceId: z.string(),
  sleep: z.enum(["ok", "low"]),
  stress: z.number().int().min(1).max(5),
  water: z.boolean(),
  movement: z.boolean(),
  homeAction: z.enum(["done", "skip"]),
});

export async function POST(req: NextRequest) {
  const body = schema.parse(await req.json());
  const today = todayISO();

  const user = await prisma.user.findUnique({ where: { deviceId: body.deviceId } });
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const existing = await prisma.checkin.findUnique({
    where: { userId_date: { userId: user.id, date: today } },
  });
  if (existing) {
    return NextResponse.json({ error: "Already checked in today" }, { status: 409 });
  }

  await prisma.checkin.create({
    data: {
      userId: user.id,
      date: today,
      sleep: body.sleep,
      stress: body.stress,
      water: body.water,
      movement: body.movement,
      homeAction: body.homeAction,
    },
  });

  const delta = calcWellnessDelta(body);
  const newScore = Math.min(100, user.wellnessScore + delta);
  const newStreak = calcStreak(user.lastCheckinDate, user.streak);
  const advanceChallenge =
    !user.lastCheckinDate || user.lastCheckinDate === yesterdayISO();
  const newDay = advanceChallenge
    ? Math.min(21, user.challengeDay + 1)
    : user.challengeDay;

  const updated = await prisma.user.update({
    where: { id: user.id },
    data: {
      wellnessScore: newScore,
      streak: newStreak,
      lastCheckinDate: today,
      challengeDay: newDay,
    },
  });

  if (updated.pairId) {
    const pair = await prisma.pair.findUnique({
      where: { id: updated.pairId },
      include: { members: true },
    });
    if (pair && pair.members.length === 2) {
      const bothActive = pair.members.every((m) => m.lastCheckinDate === today);
      if (bothActive) {
        await prisma.pair.update({
          where: { id: pair.id },
          data: { streakDays: pair.streakDays + 1 },
        });
      }
    }
  }

  if (newStreak === 7 || newDay === 7) {
    await prisma.leadEvent.create({
      data: { userId: user.id, type: "day7_complete" },
    });
  }

  return NextResponse.json({
    user: updated,
    delta,
    milestone: newStreak === 7 ? "streak_7" : newDay === 7 ? "challenge_7" : null,
  });
}
