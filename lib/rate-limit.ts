import { prisma } from "@/lib/prisma";

type RateLimitOptions = {
  key: string;
  limit: number;
  windowMs: number;
};

export async function enforceRateLimit({ key, limit, windowMs }: RateLimitOptions) {
  const now = Date.now();
  const windowStart = new Date(Math.floor(now / windowMs) * windowMs);

  return prisma.$transaction(async (tx) => {
    const existing = await tx.rateLimitBucket.findUnique({ where: { key } });

    if (!existing || existing.windowStart.getTime() < windowStart.getTime()) {
      await tx.rateLimitBucket.upsert({
        where: { key },
        create: { key, count: 1, windowStart },
        update: { count: 1, windowStart },
      });
      return { ok: true as const, remaining: limit - 1 };
    }

    if (existing.count >= limit) {
      throw new Error("Rate limit exceeded. Please wait before trying again.");
    }

    const updated = await tx.rateLimitBucket.update({
      where: { key },
      data: { count: { increment: 1 } },
    });

    return { ok: true as const, remaining: Math.max(0, limit - updated.count) };
  });
}
