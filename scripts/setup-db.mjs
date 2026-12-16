// makes sure the sqlite db exists + has the seed data before build/dev
import { execSync } from "node:child_process";

process.env.DATABASE_URL ??= "file:./dev.db";
const run = (cmd) => execSync(cmd, { stdio: "inherit", env: process.env });

run("npx prisma db push --skip-generate");
run("npx prisma db seed");
