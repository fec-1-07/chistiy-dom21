import { NextRequest, NextResponse } from "next/server";
import sharp from "sharp";
import { prisma } from "@/lib/prisma";
import { scoreLabel } from "@/lib/game";
import { refStartUrl } from "@/lib/app-url";

export async function GET(req: NextRequest) {
  const deviceId = req.nextUrl.searchParams.get("deviceId");
  if (!deviceId) {
    return NextResponse.json({ error: "deviceId required" }, { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { deviceId } });
  if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const refLink = refStartUrl(user.slug);
  const label = scoreLabel(user.wellnessScore);

  const svg = `
<svg width="1080" height="1080" xmlns="http://www.w3.org/2000/svg">
  <rect width="1080" height="1080" fill="#f4f0e8"/>
  <rect x="32" y="32" width="1016" height="1016" fill="none" stroke="#0a0a0a" stroke-width="16"/>
  <text x="80" y="120" font-family="Arial, sans-serif" font-size="36" font-weight="700" fill="#0a0a0a" letter-spacing="8">ЧИСТЫЙ ДОМ 21</text>
  <text x="80" y="420" font-family="Arial, sans-serif" font-size="200" font-weight="900" fill="#0a0a0a">${user.wellnessScore}</text>
  <text x="80" y="500" font-family="Arial, sans-serif" font-size="48" font-weight="700" fill="#0a0a0a">${label}</text>
  <text x="80" y="620" font-family="Arial, sans-serif" font-size="40" font-weight="700" fill="#0a0a0a">STREAK ${user.streak}</text>
  <text x="560" y="620" font-family="Arial, sans-serif" font-size="40" font-weight="700" fill="#0a0a0a">ДЕНЬ ${user.challengeDay}/21</text>
  <rect x="80" y="720" width="920" height="120" fill="#c8ff00" stroke="#0a0a0a" stroke-width="8"/>
  <text x="100" y="795" font-family="Arial, sans-serif" font-size="28" font-weight="700" fill="#0a0a0a">${refLink.replace(/&/g, "&amp;")}</text>
</svg>`;

  const png = await sharp(Buffer.from(svg)).png().toBuffer();

  return new NextResponse(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "no-store",
    },
  });
}
