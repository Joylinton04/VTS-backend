import "dotenv/config";
import pg from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../app/generated/prisma";

const connectionString = `${process.env.DATABASE_URL}`;

// 1. Create the pg Pool
const pool = new pg.Pool({ connectionString });

// 2. Create the Adapter
const adapter = new PrismaPg(pool);

// 3. Pass the adapter to the Client
const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;