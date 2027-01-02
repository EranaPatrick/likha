// usage: npm run make-admin -- someone@email.com
import { PrismaClient } from "@prisma/client";

process.env.DATABASE_URL ??= "file:./dev.db";
const email = (process.argv[2] ?? "").trim().toLowerCase();
if (!email) {
  console.log("usage: npm run make-admin -- <email>");
  process.exit(1);
}

const db = new PrismaClient();
try {
  await db.user.update({ where: { email }, data: { isAdmin: true } });
  console.log(`${email} is an admin now`);
} catch {
  console.log(`no user with email ${email}, sign up first`);
  process.exitCode = 1;
} finally {
  await db.$disconnect();
}
