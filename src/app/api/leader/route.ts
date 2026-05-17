import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const { deviceId } = await req.json();
  const user = await prisma.user.findUnique({ where: { deviceId } });
  if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await prisma.user.update({
    where: { id: user.id },
    data: { leaderInterest: true },
  });

  await prisma.leadEvent.create({
    data: { userId: user.id, type: "leader_interest" },
  });

  return NextResponse.json({ ok: true });
}
