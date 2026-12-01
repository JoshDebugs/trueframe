/**
 * Seed a demo user so you can explore the dashboard immediately.
 * Run: npm run db:seed
 */
import { prisma } from "../src/lib/db";

async function main() {
  const email = "demo@trueframe.studio";
  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: { email, name: "Demo User", credits: 120 },
  });
  console.log(`Seeded demo user: ${user.email} (id=${user.id}) with ${user.credits} credits.`);
  console.log("Sign in with this email via the magic link (printed to console in demo mode).");
}

main()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
