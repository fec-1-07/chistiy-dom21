import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

function genCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

export async function POST(req: NextRequest) {
  const { deviceId, action, code } = z
    .object({
      deviceId: z.string(),
      action: z.enum(["create", "join"]),
      code: z.string().optional(),
    })
    .parse(await req.json());

  const user = await prisma.user.findUnique({ where: { deviceId } });
  if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (action === "create") {
    if (user.pairId) {
      const pair = await prisma.pair.findUnique({ where: { id: user.pairId } });
      return NextResponse.json({ pair, code: pair?.code });
    }
    const pairCode = genCode();
    const pair = await prisma.pair.create({
      data: { code: pairCode, userAId: user.id },
    });
    await prisma.user.update({
      where: { id: user.id },
      data: { pairId: pair.id },
    });
    return NextResponse.json({ pair, code: pairCode });
  }

  if (!code) return NextResponse.json({ error: "Code required" }, { status: 400 });

  const pair = await prisma.pair.findUnique({
    where: { code: code.toUpperCase() },
    include: { members: true },
  });
  if (!pair) return NextResponse.json({ error: "Invalid code" }, { status: 404 });
  if (pair.members.length >= 2) {
    return NextResponse.json({ error: "Pair is full" }, { status: 409 });
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { pairId: pair.id },
  });

  const updated = await prisma.pair.update({
    where: { id: pair.id },
    data: { userBId: user.id },
    include: { members: { select: { name: true, streak: true } } },
  });

  await prisma.leadEvent.create({
    data: { userId: user.id, type: "pair_joined", payload: pair.code },
  });

  return NextResponse.json({ pair: updated });
}
