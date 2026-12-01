import { prisma } from "./db";

/**
 * Credits == delivered, likeness-passed headshots. Every movement is recorded
 * in CreditLedger (append-only) and reflected on User.credits in one transaction.
 */

export async function grantCredits(
  userId: string,
  amount: number,
  reason: string,
  ref?: { type: string; id: string }
): Promise<number> {
  if (amount <= 0) return getBalance(userId);
  const [user] = await prisma.$transaction([
    prisma.user.update({
      where: { id: userId },
      data: { credits: { increment: amount } },
    }),
    prisma.creditLedger.create({
      data: { userId, delta: amount, reason, refType: ref?.type, refId: ref?.id },
    }),
  ]);
  return user.credits;
}

/**
 * Consume credits if available. Returns false (no-op) when the balance is
 * insufficient, so callers can guard generation.
 */
export async function consumeCredits(
  userId: string,
  amount: number,
  reason: string,
  ref?: { type: string; id: string }
): Promise<boolean> {
  if (amount <= 0) return true;
  try {
    await prisma.$transaction(async (tx) => {
      const user = await tx.user.findUnique({ where: { id: userId } });
      if (!user || user.credits < amount) {
        throw new Error("INSUFFICIENT_CREDITS");
      }
      await tx.user.update({
        where: { id: userId },
        data: { credits: { decrement: amount } },
      });
      await tx.creditLedger.create({
        data: { userId, delta: -amount, reason, refType: ref?.type, refId: ref?.id },
      });
    });
    return true;
  } catch {
    return false;
  }
}

export async function getBalance(userId: string): Promise<number> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { credits: true },
  });
  return user?.credits ?? 0;
}

/** Reverse the credits a user still holds from an order (refund accounting). */
export async function clawbackForRefund(userId: string, orderId: string, granted: number): Promise<void> {
  const balance = await getBalance(userId);
  const claw = Math.min(balance, granted);
  if (claw > 0) {
    await prisma.$transaction([
      prisma.user.update({ where: { id: userId }, data: { credits: { decrement: claw } } }),
      prisma.creditLedger.create({
        data: { userId, delta: -claw, reason: "refund:order", refType: "order", refId: orderId },
      }),
    ]);
  }
}
