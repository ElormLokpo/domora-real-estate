import "dotenv/config";
import { eq } from "drizzle-orm";
import { closeDb, getDb } from "../db";
import { users } from "../db/schema";
import { hashPassword, normalizePhone } from "../lib/utils";

const phone = normalizePhone(process.env.ADMIN_PHONE ?? "");
const password = process.env.ADMIN_PASSWORD;
const name = process.env.ADMIN_NAME?.trim() || "DOMORA Administrator";

if (!phone || !password || password.length < 8) {
  throw new Error("Set ADMIN_PHONE and ADMIN_PASSWORD (at least 8 characters) before running admin:create.");
}

try {
  const db = getDb();
  const passwordHash = await hashPassword(password);
  const existing = await db.query.users.findFirst({ where: eq(users.phone, phone) });

  if (existing) {
    await db.update(users)
      .set({ name, passwordHash, role: "admin", verifiedAt: new Date() })
      .where(eq(users.id, existing.id));
  } else {
    await db.insert(users).values({ name, phone, passwordHash, role: "admin", verifiedAt: new Date() });
  }

  console.info(`Administrator account provisioned for ${phone}.`);
} finally {
  await closeDb();
}
