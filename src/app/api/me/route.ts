import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getTodayAction } from "@/lib/challenge";
import { todayISO } from "@/lib/game";

export async function GET(req: NextRequest) {
  const deviceId = req.nextUrl.searchParams.get("deviceId");
  if (!deviceId) {
    return NextResponse.json({ error: "deviceId required" }, { status: 400 });
  }

  const user = await prisma.user.findUnique({
    where: { deviceId },
    include: {
      checkins: { orderBy: { date: "desc" }, take: 7 },
      pair: { include: { members: { select: { id: true, name: true, streak: true } } } },
      referrer: { select: { name: true, slug: true } },
      _count: { select: { referrals: true } },
    },
  });

  if (!user) {
    return NextResponse.json({ user: null });
  }

  const today = todayISO();
  const checkedInToday = user.checkins.some((c) => c.date === today);
  const todayChallenge = getTodayAction(user.challengeDay);

  return NextResponse.json({
    user,
    checkedInToday,
    todayChallenge,
    referralCount: user._count.referrals,
  });
}
