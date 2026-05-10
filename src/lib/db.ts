// Prisma client singleton. In dev we cache on globalThis to avoid exhausting
// the database connection pool during HMR.
import { PrismaClient } from "@prisma/client";

declare global {

  var prisma: PrismaClient | undefined;
}

export const prisma =
  global.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") global.prisma = prisma;
