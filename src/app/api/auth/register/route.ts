import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/game";

const schema = z.object({
  name: z.string().min(2).max(40),
  deviceId: z.string().min(8),
  refSlug: z.string().optional(),
});

export async function POST(req: NextRequest) {
  const body = schema.parse(await req.json());

  const existing = await prisma.user.findUnique({
    where: { deviceId: body.deviceId },
  });
  if (existing) {
    return NextResponse.json({ user: existing });
  }

  let referrerId: string | undefined;
  if (body.refSlug) {
    const ref = await prisma.user.findUnique({ where: { slug: body.refSlug } });
    if (ref) referrerId = ref.id;
  }

  const suffix = body.deviceId.replace(/-/g, "").slice(0, 6);
  let slug = slugify(body.name, suffix);
  const taken = await prisma.user.findUnique({ where: { slug } });
  if (taken) slug = `${slug}-${Math.random().toString(36).slice(2, 5)}`;

  const user = await prisma.user.create({
    data: {
      name: body.name.trim(),
      deviceId: body.deviceId,
      slug,
      referrerId,
    },
  });

  await prisma.leadEvent.create({
    data: { userId: user.id, type: "registered", payload: body.refSlug ?? null },
  });

  return NextResponse.json({ user });
}
